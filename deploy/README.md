# Deploy: Forgejo -> AWS Amplify

Full architecture, design rationale, incident record, and lessons:
[DEPLOYMENT.md](DEPLOYMENT.md). This file is the operations runbook.

CI/CD for `axiler-new-website-v2`: merging a PR into `main` on the self-hosted
Forgejo instance builds the static export and deploys it to AWS Amplify.
There is no AWS credential anywhere in Forgejo - the runner exchanges a
Forgejo OIDC token for short-lived AWS credentials via OpenBao.

## Architecture

```
merge to main
  -> .forgejo/workflows/deploy-amplify.yaml
       Forgejo OIDC JWT --audience=openbao
         -> OpenBao auth/jwt/login (role axiler-web-deploy)
         -> AWS creds + read kv/ci/axiler-web
       resolve Lambda Function URL -> NEXT_PUBLIC_BOOKING_API_BASE
       npm ci && npm run build        (output: "export" -> out/, Graph scheduler UI)
       zip out/ contents -> site.zip
       build services/booking-api -> aws lambda update-function-code/configuration
       aws s3 cp site.zip s3://axiler-amplify-deploy-prod/site.zip
       aws amplify start-deployment --app-id <AMPLIFY_APP_ID> --branch-name main \
         --source-url s3://axiler-amplify-deploy-prod/site.zip --source-url-type ZIP
       poll amplify get-job until SUCCEED
```

- Region: `us-west-2`. Bucket: `axiler-amplify-deploy-prod` (versioned, private,
  TLS-only, SSE-S3, 7-day lifecycle). App: `axiler-website` (created as
  "Deploy without Git" - Amplify cannot connect to Forgejo).
- Why not `amplify start-job RELEASE`: it only works for repo-connected apps.
- Why static export: Amplify manual/API deploys do not support SSR. Graph
  booking runs on Lambda Function URL `axiler-web-booking-api` (see
  `terraform/booking_api.tf`). The OpenBao JWT policy must allow
  `kv/data/ci/axiler-web` read - see `openbao/setup.md` step 2.

## PR CI and merge gates

Pull requests targeting `main` run `.forgejo/workflows/ci.yml`:

| Job | Gate |
| --- | --- |
| `code-checks` | lint, static `next build`, license policy, booking-api typecheck/build |
| `source-security` | OpenGrep ERROR, Gitleaks (PR range), exceptions expiry |
| `trivy-source` | fs + config HIGH/CRITICAL |
| `meta-checks` | actionlint (`.yml` + `.yaml`), source SBOM |
| `security-gate` | aggregator (set as required status on `main`) |

Merges to `main` still deploy via `deploy-amplify.yaml`, which runs `pre-deploy-security` before the Amplify upload. Weekly maintenance: `scheduled.yml`.

## One-time setup (order matters)

1. **Terraform** (creates bucket, IAM user/role, Amplify app + branch + domain
   association, and the booking Lambda shell):

   ```sh
   cd deploy/terraform
   AWS_PROFILE=axi-main tofu init
   AWS_PROFILE=axi-main tofu apply -var="repo_owner=<OWNER>"
   ```

   Note the outputs: `amplify_app_id`, `deploy_role_arn`,
   `jwt_role_sub_binding`, `booking_api_function_name`, `booking_api_url`.
   If the bucket name is taken (it is globally unique), pick another, update
   the workflow, and re-apply. After apply, re-run (or extend) the OpenBao
   `axiler-web-deploy` policy so CI can read `kv/data/ci/axiler-web`.
   Keep the local `terraform.tfstate` safe (gitignored); never apply against
   an empty state in this account.

2. **OpenBao**: DONE on 2026-11-11. The AWS secrets engine is an external
   plugin in OpenBao (not built in); it was installed on the server as
   `openbao-plugin-secrets-aws` v0.3.3, sha256-pinned, with mount
   `aws-axiler-web-deploy` (base user `openbao-axiler-web`, 15m leases), role
   `axiler-web-deploy`, policy (AWS creds **and** `kv/data/ci/axiler-web`),
   and JWT role bound to `repository=Axiler/axiler-new-website-v2` +
   `ref=refs/heads/main`. See `openbao/setup.md` for the recipe and
   `~/openbao/docs/deployment.md` section 14 for the server-side change
   record. A live test confirmed the minted creds assume the deploy role and
   are denied everything else. Base access keys for the mount were generated
   via `aws iam create-access-key --user-name openbao-axiler-web` and live
   only inside OpenBao. Booking Graph/Turnstile values live at
   `kv/ci/axiler-web` (step 4 in `openbao/setup.md`).

3. **Forgejo repo settings**:
   - Variable `AMPLIFY_APP_ID` = output from step 1 (`d1r8uqk3zo68b0`).
   - Variable `OPENBAO_ADDR` = your OpenBao URL (org-wide Actions variable,
     same as athena / branch-governance - do not put this in secrets).
   - Branch protection on `main`: PR-only merges.

4. **Test**: push a trivial change to `main` (or re-run the workflow) and
   check the job ends `SUCCEED`. Verify `https://main.<app-id>.amplifyapp.com`
   and that `/book-a-call/` shows the Graph scheduler (not the Outlook
   iframe). Smoke the API:
   `curl -H 'Origin: https://axiler.com' "$(tofu output -raw booking_api_url | sed 's:/*$::')/api/booking/demo/config/"`.

5. **DNS cutover** (done for `axiler.com` / `www`; Route 53 zone already in
   this account): confirm `dig axiler.com` still points at Amplify after
   changes.

## Rollback

```sh
aws s3api list-object-versions --bucket axiler-amplify-deploy-prod --prefix site.zip
aws s3api get-object --bucket axiler-amplify-deploy-prod --key site.zip \
  --version-id <previous-version-id> previous.zip
aws amplify start-deployment --app-id <AMPLIFY_APP_ID> --branch-name main \
  --source-url s3://axiler-amplify-deploy-prod/previous.zip --source-url-type ZIP
```

## Troubleshooting

- `OpenBao auth failed` / `jwt/login` HTTP 400 - check `enable-openid-connect`
  on the runner, `bound_audiences=openbao`, and that the role's
  `bound_claims.repository` / `bound_claims.ref` match the OIDC claims printed
  by the workflow (Forgejo `sub` may use a numeric repo id; do not bind on
  `sub` alone).
- OpenBao KV read 403 in CI - re-apply the `axiler-web-deploy` policy in
  `openbao/setup.md` step 2 (must include `kv/data/ci/axiler-web`).
- `AccessDenied` on `lambda:GetFunctionConfiguration` during
  `aws lambda wait` - deploy role policy in `booking_api.tf` must allow that
  action (in addition to UpdateFunctionCode/Configuration).
- Booking Function URL returns 403 about InvokeFunctionUrl/InvokeFunction -
  both resource-based permissions in `booking_api.tf` are required for auth
  type `NONE`.
- Production still shows Outlook embed - static build lacked
  `NEXT_PUBLIC_BOOKING_PROVIDER=graph` / Function URL; check the "Load booking
  public build env" workflow step and hard-refresh the browser.
- `AccessDenied` on S3 copy from Amplify - bucket ACLs must be enabled
  (`BucketOwnerPreferred`); Block Public Access stays on.
- `Access Denied` after deploy - the zip must contain the *contents* of `out/`,
  not the folder itself.
- Deploy fails with "not authorized to perform: s3:GetObjectAcl/PutObjectAcl" -
  the deploy role needs those on the artifact zip; Amplify's service calls them
  when copying from an ACL-enabled bucket (already in `main.tf`).
- Domain association stuck `FAILED` with "CNAMEs already associated with a
  different resource" - another CloudFront distribution holds the domain (for
  us it was a legacy Amplify app in **us-east-1**; check all regions with
  `aws amplify list-apps --region <r>`). Delete that association, wait for the
  name to release, then recreate. A failed association's Route53 records alias
  to a non-existent distribution and the zone NODATAs - the site goes dark.
- After any DNS/NODATA incident, resolvers negative-cache for the SOA minimum.
  This zone's minimum was lowered to 300s on 2026-11-11; some resolvers may
  still serve stale negatives from before that change for up to a day.
