# OpenBao one-time configuration for the deploy pipeline.
#
# STATUS (2026-11-11): all steps below are DONE and verified on the production
# OpenBao server (see ~/openbao/docs/deployment.md section 14 for the full
# change record, including the external plugin installation that step 0
# required). This file is the reproducible recipe; keep it in sync with the
# server if anything is rebuilt.
#
# Run with the `bao` (or vault-compatible) CLI against your OpenBao instance,
# as a token with permissions to manage mounts, auth roles, and policies.
# Replace <ACCOUNT_ID> and <OWNER> (Forgejo owner of the repo).

# ---------------------------------------------------------------------------
# 0. Prerequisite: the AWS secrets engine is an EXTERNAL plugin in OpenBao
#    (not built in). Installed on the server 2026-11-11 as
#    ghcr.io/openbao/openbao-plugin-secrets-aws v0.3.3 via declarative
#    plugin config in bao.hcl + plugin dir volume (see ~/openbao docs).
# ---------------------------------------------------------------------------

# ---------------------------------------------------------------------------
# 1. AWS secrets engine mount: mints short-lived creds via STS AssumeRole
# ---------------------------------------------------------------------------
bao secrets enable -path=aws-axiler-web-deploy aws

# Base creds: the openbao-axiler-web IAM user created by tofu. Create the
# access keys first (aws iam create-access-key --user-name openbao-axiler-web)
# and paste them here. They are stored ONLY inside OpenBao, never in Forgejo.
bao write aws-axiler-web-deploy/config/root \
  access_key="<ACCESS_KEY>" \
  secret_key="<SECRET_KEY>" \
  region=us-west-2 \
  role_arn="arn:aws:iam::<ACCOUNT_ID>:role/axiler-web-deploy"

# CI window is a build + upload + deploy: 15 minutes default, hard cap 1 hour.
bao write aws-axiler-web-deploy/config/lease lease=15m lease_max=1h

bao write aws-axiler-web-deploy/roles/axiler-web-deploy \
  credential_type=assumed_role \
  role_arns="arn:aws:iam::<ACCOUNT_ID>:role/axiler-web-deploy"

# ---------------------------------------------------------------------------
# 2. Policy: the JWT role may read AWS creds and the booking KV secret
# ---------------------------------------------------------------------------
# Re-apply whenever this snippet changes (CI now also reads kv/data/ci/axiler-web):
bao policy write axiler-web-deploy - <<'EOF'
path "aws-axiler-web-deploy/creds/axiler-web-deploy" {
  capabilities = ["read"]
}

path "kv/data/ci/axiler-web" {
  capabilities = ["read"]
}

path "kv/metadata/ci/axiler-web" {
  capabilities = ["read"]
}
EOF

# ---------------------------------------------------------------------------
# 3. JWT auth role: bound to this repo's main-branch workflows only.
#    STATUS (2026-11-11): uses bound_claims on repository+ref (not bound_subject).
#    Forgejo `sub` may use a numeric repository id; repository/ref claims are stable.
# ---------------------------------------------------------------------------
bao write auth/jwt/role/axiler-web-deploy \
  token_policies="axiler-web-deploy" \
  bound_audiences="openbao" \
  bound_subject="" \
  bound_claims_type=string \
  bound_claims='{"repository":"Axiler/axiler-new-website-v2","ref":"refs/heads/main"}' \
  user_claim="sub" \
  token_ttl=15m \
  token_max_ttl=1h

# ---------------------------------------------------------------------------
# 4. Microsoft Graph + Turnstile secrets for the custom booking backend
#    STATUS (2026-11-11): DONE and consumed by production CI.
#    kv-v2 mount `kv/` enabled; secret at `kv/ci/axiler-web`.
#    Forgejo deploy workflow (role axiler-web-deploy) reads this path to:
#      - bake NEXT_PUBLIC_turnstile_site_key + NEXT_PUBLIC_BOOKING_PROVIDER=graph
#        into the static Amplify export (MS_* never go into the zip)
#      - set MS_* + turnstile_secret_key on Lambda axiler-web-booking-api
#    To rotate: bao kv put (same keys) then re-run the deploy workflow (or only
#    the Lambda update-function-configuration step).
# ---------------------------------------------------------------------------
bao secrets enable -path=kv kv-v2
bao kv put -mount=kv ci/axiler-web \
  MS_TENANT_ID="<MS_TENANT_ID>" \
  MS_CLIENT_ID="<MS_CLIENT_ID>" \
  MS_CLIENT_SECRET="<MS_CLIENT_SECRET>" \
  MS_DEMO_SERVICE_ID="<MS_DEMO_SERVICE_ID>" \
  MS_PARTNER_SERVICE_ID="<MS_PARTNER_SERVICE_ID>" \
  NEXT_PUBLIC_turnstile_site_key="<NEXT_PUBLIC_turnstile_site_key>" \
  turnstile_secret_key="<turnstile_secret_key>"
# Verify key names only: bao kv get -mount=kv -format=json ci/axiler-web | jq '.data.data | keys'

# After extending the policy in step 2, confirm the JWT role can read KV:
#   bao token capabilities kv/data/ci/axiler-web
# (as a token minted for role axiler-web-deploy)
