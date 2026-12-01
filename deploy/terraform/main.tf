# One-time AWS setup for the Forgejo -> Amplify pipeline.
# Region is pinned to us-west-2 (decision Q4). Apply with:
#   cd deploy/terraform && tofu init && tofu apply

terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    archive = {
      source  = "hashicorp/archive"
      version = "~> 2.0"
    }
  }
}

provider "aws" {
  region = "us-west-2"
}

variable "repo_owner" {
  description = "Forgejo owner (user or org) that owns the website repo; used in the OpenBao JWT role binding."
  type        = string
}

# ---------------------------------------------------------------------------
# Artifact bucket (Q2 = option B, Q3 baseline)
# ---------------------------------------------------------------------------

resource "aws_s3_bucket" "artifacts" {
  bucket = "axiler-amplify-deploy-prod"
}

# ACLs must stay ENABLED: Amplify's service copy requires them for manual
# deploys. BucketOwnerPreferred enables ACLs while BlockPublicAccess keeps
# the bucket private.
resource "aws_s3_bucket_ownership_controls" "artifacts" {
  bucket = aws_s3_bucket.artifacts.id
  rule {
    object_ownership = "BucketOwnerPreferred"
  }
}

resource "aws_s3_bucket_public_access_block" "artifacts" {
  bucket                  = aws_s3_bucket.artifacts.id
  block_public_acls       = true
  ignore_public_acls      = true
  block_public_policy     = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_server_side_encryption_configuration" "artifacts" {
  bucket = aws_s3_bucket.artifacts.id
  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

resource "aws_s3_bucket_versioning" "artifacts" {
  bucket = aws_s3_bucket.artifacts.id
  versioning_configuration {
    status = "Enabled"
  }
}

resource "aws_s3_bucket_lifecycle_configuration" "artifacts" {
  bucket = aws_s3_bucket.artifacts.id
  rule {
    id     = "expire-artifacts"
    status = "Enabled"
    filter {}
    expiration { days = 7 }
    noncurrent_version_expiration { noncurrent_days = 7 }
  }
}

resource "aws_s3_bucket_policy" "artifacts" {
  bucket = aws_s3_bucket.artifacts.id
  policy = data.aws_iam_policy_document.artifacts_tls_only.json
}

data "aws_iam_policy_document" "artifacts_tls_only" {
  statement {
    sid     = "DenyInsecureTransport"
    effect  = "Deny"
    actions = ["s3:*"]
    resources = [
      aws_s3_bucket.artifacts.arn,
      "${aws_s3_bucket.artifacts.arn}/*",
    ]
    principals {
      type        = "*"
      identifiers = ["*"]
    }
    condition {
      test     = "Bool"
      variable = "aws:SecureTransport"
      values   = ["false"]
    }
  }
}

# ---------------------------------------------------------------------------
# Deploy role: what the CI job is allowed to do (Q1/Q4: assumed via OpenBao)
# ---------------------------------------------------------------------------

resource "aws_iam_role" "deploy" {
  name = "axiler-web-deploy"
  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = { AWS = aws_iam_user.openbao.arn }
      Action    = "sts:AssumeRole"
    }]
  })
}

resource "aws_iam_role_policy" "deploy" {
  name = "axiler-web-deploy"
  role = aws_iam_role.deploy.id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "AmplifyDeploy"
        Effect = "Allow"
        Action = [
          "amplify:CreateDeployment",
          "amplify:StartDeployment",
          "amplify:GetJob",
          "amplify:ListJobs",
        ]
        Resource = [
          aws_amplify_app.website.arn,
          "${aws_amplify_app.website.arn}/branches/main/*",
        ]
      },
      {
        Sid      = "PushArtifact"
        Effect   = "Allow"
        Action   = ["s3:PutObject"]
        Resource = ["${aws_s3_bucket.artifacts.arn}/site.zip"]
      },
      {
        Sid    = "ReadArtifactForAmplify"
        Effect = "Allow"
        # Amplify's service principal performs these when copying a manual-deploy
        # zip out of the bucket (GetObjectAcl is required because the bucket
        # keeps ACLs enabled for manual deploys).
        Action   = ["s3:GetObject", "s3:GetObjectAcl", "s3:PutObjectAcl"]
        Resource = ["${aws_s3_bucket.artifacts.arn}/site.zip"]
      },
    ]
  })
}

# Base identity for the OpenBao AWS secrets engine. It can do exactly one
# thing: assume the deploy role. Its static keys live ONLY inside the OpenBao
# mount config (server-side), never in Forgejo, never in this repo.
resource "aws_iam_user" "openbao" {
  name = "openbao-axiler-web"
}

resource "aws_iam_user_policy" "openbao" {
  name = "openbao-axiler-web"
  user = aws_iam_user.openbao.name
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Sid      = "AssumeDeployRoleOnly"
      Effect   = "Allow"
      Action   = ["sts:AssumeRole"]
      Resource = [aws_iam_role.deploy.arn]
    }]
  })
}

# ---------------------------------------------------------------------------
# Amplify app: manual-deploy app, no Git provider (Q7 = option a)
# ---------------------------------------------------------------------------

resource "aws_amplify_app" "website" {
  name = "axiler-website"
  # No repository argument: this is a "Deploy without Git" app. amplify.yml
  # in the repo root is ignored for manual deploys and kept only as a record
  # of the old connected-repo build.
}

resource "aws_amplify_branch" "main" {
  app_id      = aws_amplify_app.website.id
  branch_name = "main"
}

# Custom domain cutover (Q8 = option b, Q10: zone for axiler.com is already in
# Route 53 in this account, so ACM validation and the ALIAS records are
# created automatically). Flip DNS only when ready to retire GitHub Pages.
resource "aws_amplify_domain_association" "axiler" {
  app_id                = aws_amplify_app.website.id
  domain_name           = "axiler.com"
  wait_for_verification = false
  depends_on            = [aws_amplify_branch.main]
  sub_domain {
    branch_name = "main"
    prefix      = ""
  }
  sub_domain {
    branch_name = "main"
    prefix      = "www"
  }
}

output "amplify_app_id" {
  description = "Set as the AMPLIFY_APP_ID Forgejo repo variable."
  value       = aws_amplify_app.website.id
}

output "openbao_base_user" {
  description = "Create access keys for this user once, then configure the OpenBao mount (see ../openbao/setup.md)."
  value       = aws_iam_user.openbao.name
}

output "deploy_role_arn" {
  value = aws_iam_role.deploy.arn
}

output "jwt_role_sub_binding" {
  description = "The exact sub claim for the OpenBao JWT role binding."
  value       = "repo:${var.repo_owner}/axiler-new-website-v2:ref:refs/heads/main"
}
