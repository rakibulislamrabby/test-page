# Deployment & CI/CD: axiler-new-website-v2 on AWS Amplify

Full record of how the Axiler website is deployed from self-hosted Forgejo to
AWS Amplify: the design, the components, the pipeline, and everything that
broke on the way to production (2026-11-11).

Companion documents: [README.md](README.md) (operations runbook),
[openbao/setup.md](openbao/setup.md) (OpenBao recipe),
[terraform/main.tf](terraform/main.tf) and
[terraform/booking_api.tf](terraform/booking_api.tf) (AWS resources).

---

## 1. Why it looks the way it looks

### 1.1 Constraints discovered early

- **Amplify has no Forgejo/Gitea connector.** Native repo providers are
  GitHub, GitLab, Bitbucket, CodeCommit only. Since Amplify cannot clone from
  Forgejo, `start-job --job-type RELEASE` (build on Amplify's side) is not
  available. The only path is **manual deploy**: CI builds artifacts and hands
  Amplify a zip (API: `create-deployment`/`start-deployment`).
- **Amplify manual deploys do not support SSR.** The repo was originally a
  server build (`amplify.yml` shipped `.next` from a GitHub-connected app).
  Static export (`output: "export"`) is required.
- **The site had API routes** (`src/app/api/booking/[kind]/*` as
  `route.server.ts`, a Microsoft Graph booking backend). Route handlers cannot
  ship in a static export. The codebase already had a fallback: without MS
  Graph env vars at build time, `NEXT_PUBLIC_BOOKING_PROVIDER` becomes
  `embed` and the booking page renders an Outlook iframe instead of the
  custom scheduler. Decision evolved: static export still drops `server.ts`
  from `pageExtensions`, and Graph booking now runs on Lambda Function URL
  `axiler-web-booking-api` (`deploy/terraform/booking_api.tf`). CI sets
  `NEXT_PUBLIC_BOOKING_PROVIDER=graph` and `NEXT_PUBLIC_BOOKING_API_BASE`
  without baking MS secrets into the static site.

### 1.2 Design decisions (decided with the team, 2026-11-11)

| Decision | Choice | Rationale |
| --- | --- | --- |
| AWS auth for CI | OpenBao-mediated short-lived creds | No static AWS keys in Forgejo; matches existing org pattern (Forgejo OIDC -> OpenBao JWT -> creds). Direct OIDC to AWS was the fallback. |
| Secret store | OpenBao (central), Forgejo Actions var `OPENBAO_ADDR` (non-secret URL) | One auditable source of truth; everything in the HMAC'd audit log. |
| Bucket name | `axiler-amplify-deploy-prod` (chosen from options) | Readable; globally unique (verified free at apply time). |
| Region | `us-west-2` | Team standard. |
| Deploy verification | Poll `get-job` to terminal state, fail CI on failure | "Upload accepted" is not "site deployed". |
| Rollback | S3 versioning; re-deploy previous zip version | Cheap, scriptable, documented in README. |
| Amplify app | New "Deploy without Git" app `axiler-website` | Old connected apps carry webhook/release surprises. |
| DNS | Route 53 (zone already in-account; ACM validation + ALIAS automatic) | Zero-touch certificate lifecycle. |
| Trigger | `push` to `main` + Forgejo branch protection | Merge = push. |

### 1.3 Hardening baseline (all implemented)

Private bucket (Block Public Access on), TLS-only bucket policy, SSE-S3
default encryption (SSE-KMS was rejected - cross-service key policy problems
with Amplify's service copy), 7-day lifecycle expiry on artifacts, versioning
on, ACLs **enabled** (`BucketOwnerPreferred` - required by Amplify manual
deploys, compatible with blocked public access), deploy role scoped to
`amplify:CreateDeployment/StartDeployment/GetJob` + a handful of S3 actions on
one object key + Lambda update/get on `axiler-web-booking-api` (including
`GetFunctionConfiguration` for `aws lambda wait`), OpenBao JWT role bound to
`repository=Axiler/axiler-new-website-v2` + `ref=refs/heads/main` with KV read
on `kv/data/ci/axiler-web`, 15-minute credential leases.

---

## 2. Architecture

```
Forgejo (git.axiler.net)
  merge PR -> main (branch protection: PR-only)
    |
    v
 .forgejo/workflows/deploy-amplify.yaml
    1. checkout, setup-node 22
    2. Forgejo OIDC JWT (aud=openbao)
         -> POST {OPENBAO_ADDR}/v1/auth/jwt/login        (role axiler-web-deploy)
         -> GET  {OPENBAO_ADDR}/v1/aws-axiler-web-deploy/creds/axiler-web-deploy
         -> GET  {OPENBAO_ADDR}/v1/kv/data/ci/axiler-web  (Turnstile site key + MS_*)
         -> resolve Lambda Function URL -> NEXT_PUBLIC_BOOKING_API_BASE
    3. npm ci && npm run build        -> next.config.ts output:"export" -> out/
       (NEXT_PUBLIC_BOOKING_PROVIDER=graph; API calls hit Lambda)
    4. zip -r site.zip out/           (contents of out/, NOT the folder)
    5. build services/booking-api; lambda update-function-code + configuration
    6. aws s3 cp site.zip s3://axiler-amplify-deploy-prod/site.zip
    7. aws amplify start-deployment --app-id d1r8uqk3zo68b0 --branch-name main
         --source-url s3://axiler-amplify-deploy-prod/site.zip --source-url-type ZIP
    8. poll aws amplify get-job until SUCCEED / FAILED -> fail closed

AWS (account 515966494699 "Axiler Ltd.", us-west-2)
  S3  axiler-amplify-deploy-prod   artifacts, versioned, lifecycle 7d
  IAM openbao-axiler-web           base user, sts:AssumeRole only
  IAM axiler-web-deploy            role: amplify deploy + S3 + booking Lambda update
  Lambda axiler-web-booking-api    Graph booking Function URL (nodejs22.x arm64)
  Amplify d1r8uqk3zo68b0 "axiler-website"
    branch main, manual-deploy app (no Git provider)
    domain axiler.com (+ www) - AMPLIFY_MANAGED cert, Route 53 ALIAS/CNAME

OpenBao (openbao.axiler.net, VM 202)
  external plugin openbao-plugin-secrets-aws v0.3.3 (sha256-pinned)
  mount aws-axiler-web-deploy  (assumed_role, lease 15m/1h)
  jwt role axiler-web-deploy   (bound to this repo's refs/heads/main)
  kv/ci/axiler-web             MS Graph + Turnstile (policy must allow read)
  audit: file device logs every request (HMAC'd)
```

Content flow: CloudFront (managed by Amplify) -> static files from the app's
storage. SSR is not in the picture; Graph booking HTTP is served by the
Lambda Function URL.

---

## 3. Component details

### 3.1 Repository changes

- `next.config.ts`: `output: "export"` outside `next dev`; `pageExtensions`
  drops `server.ts` in production builds; `NEXT_PUBLIC_BOOKING_PROVIDER` can
  be set by CI (`graph`) without MS secrets in the static bundle.
- `.forgejo/workflows/deploy-amplify.yaml`: the pipeline above.
  `enable-openid-connect: true` at workflow level; OIDC env vars are
  auto-injected into the step environment; token exchange mirrors the proven
  pattern from `athena-api-security-backend`.
- `services/booking-api/`: esbuild bundle of shared `src/lib/booking/*`
  handlers into Lambda `index.mjs` (CORS + Function URL adapter).
- `amplify.yml`: now unused (manual deploys skip the build spec). Kept in the
  repo as a record of the old connected-repo build.
- `deploy/`: terraform, OpenBao recipe, README runbook, this document.

### 3.2 AWS resources (`deploy/terraform/main.tf`, `booking_api.tf`)

Applied with OpenTofu (`AWS_PROFILE=axi-main`, account `515966494699`).
Notable pieces:

- The artifact bucket carries both the TLS-only deny policy and
  `BucketOwnerPreferred` ownership (ACLs enabled for Amplify's service copy).
- The `openbao-axiler-web` IAM user's static keys are the **only long-lived
  credentials in the system**; they live exclusively inside the OpenBao mount
  config and can only `sts:AssumeRole` the deploy role.
- Amplify app intentionally has **no `repository` argument** (manual app).
- Domain association: apex + www on branch `main`; `depends_on` the branch
  (see learnings L3).
- `axiler-web-booking-api`: Node.js 22 arm64 Lambda, Function URL auth
  `NONE`, resource policy needs both `lambda:InvokeFunctionUrl` and
  `lambda:InvokeFunction`. CORS is handled in the handler (not Function URL
  `cors{}`) to avoid duplicate ACAO headers. Terraform creates a placeholder
  zip; CI owns code + env (`lifecycle.ignore_changes` on those fields).

### 3.3 OpenBao configuration (`deploy/openbao/setup.md`)

Done on the production server 2026-11-11. OpenBao's fork has **no built-in AWS
secrets engine** - the official external plugin
`ghcr.io/openbao/openbao-plugin-secrets-aws` v0.3.3 was installed via
declarative plugin config (OCI auto-download, sha256-pinned). Server-side
change record: `~/openbao/docs/deployment.md` section 14. Policy
`axiler-web-deploy` reads AWS creds **and** `kv/data/ci/axiler-web` (Graph +
Turnstile).

---

## 4. The pipeline run, step by step

1. A PR merged to `main` pushes a commit (branch protection guarantees
   merge-only flow).
2. Forgejo Actions runs the workflow on the `docker` runner.
3. OIDC -> OpenBao -> AWS creds + KV; any failure exits non-zero (`set -euo
   pipefail`, empty-token checks, `::add-mask::`). The JWT policy must allow
   `kv/data/ci/axiler-web` (and metadata) read.
4. Resolve the Function URL; set `NEXT_PUBLIC_BOOKING_PROVIDER=graph`,
   `NEXT_PUBLIC_BOOKING_API_BASE`, and `NEXT_PUBLIC_turnstile_site_key`.
   MS Graph secrets never enter the static export.
5. `npm ci && npm run build` (static `out/`). Zip the *contents* of `out/`
   (zipping the folder itself yields "Access Denied" after deploy).
6. Build `services/booking-api`, `aws lambda update-function-code`, then
   `update-function-configuration` with MS_* + `turnstile_secret_key` from
   OpenBao; wait with `aws lambda wait function-updated`.
7. Upload `site.zip` to S3; `start-deployment`; poll `get-job` every 10 s
   up to ~7 min and **fail the run** on `FAILED`/`CANCELLED`/timeout.

Rollback (static site only): `deploy/README.md` - list object versions, fetch
the previous `site.zip`, `start-deployment` it again. Lambda rolls forward on
the next successful CI run (or re-run the booking-api deploy steps manually).

---

## 5. Challenges, bugs, and how they were solved

In the order encountered. Every one left a mark in code, docs, or config.

### L1 - The site secretly had API routes (design-phase near-miss)

Early analysis grepped `src` for `server\.ts|route\.ts` and reported "no
dynamic server usage" - but the booking routes are named `route.server.ts`,
and that first grep silently matched nothing. A directory listing during
implementation caught them. Static export cannot build route handlers, so the
design would have died at first build.

**Solution:** keep static export (no `route.server.ts` in prod), ship Outlook
embed as the no-API fallback, then host Graph booking on Lambda Function URL
(section 1.1). **Lesson:** verify "no dynamic usage" claims by enumerating
the app directory (`find src/app -name "*route*"`), not by content grep;
Next's `pageExtensions` makes filename conventions project-specific.

### L2 - OpenBao has no AWS secrets engine (blocker)

The confirmed design assumed OpenBao's `aws` secrets engine. It does not exist
in OpenBao 2.7.2 (9 builtin secret engines; AWS is external per the plugin
support policy). First attempt failed: `plugin not found in the catalog: aws`.

**Solution:** installed the official OCI-distributed external plugin
(`openbao-plugin-secrets-aws` v0.3.3) using OpenBao 2.5+ declarative plugin
config: `plugin_directory` on a new host mount
(`/srv/data/openbao/plugins:/openbao/plugins`), `plugin_auto_download` +
`plugin_auto_register`, and a `plugin "secret" "aws"` stanza. The sha256 was
computed independently from the ghcr.io OCI layer **before** pinning, so the
server's auto-download validates against a hash we controls, not one copied
from docs. Server change documented in `~/openbao/docs` (security.md verbatim
configs, deployment.md section 14). **Lesson:** verify plugin availability
against the actual server's catalog before committing to an architecture.

### L3 - Domain association race: branch must exist first

First `tofu apply` failed: `BadRequestException: A subdomain cannot point to a
non-existent branch` - the association was created in the same apply as the
branch, and the branch wasn't ready.

**Solution:** `depends_on = [aws_amplify_branch.main]` on the association;
re-applied. Seemed harmless. It was not (see L6). **Lesson:** done is not
verified - a "successful" apply only means the API accepted the request.

### L4 - The workflow's job-status query was wrong

`aws amplify get-job` returns `{"job": {"summary": {...}}}`; the workflow
polled `--query 'jobSummary.status'` (correct for `start-deployment`'s
output, wrong here). The deploy actually SUCCEEDED while the poll loop saw
`None` forever and would have timed the CI run out as a failure.

**Solution:** corrected to `job.summary.status`. Caught because a manual run
of the exact workflow steps showed `SUCCEED` while the loop kept printing
`None`. **Lesson:** integration-test the polling loop against a real job, not
just `bash -n`.

### L5 - Amplify needs S3 ACL permissions to copy the artifact

`start-deployment` failed twice in sequence: first `s3:GetObjectAcl`, then
`s3:PutObjectAcl` - Amplify's service principal performs these when copying a
manual-deploy zip out of an **ACL-enabled** bucket. Neither was in the deploy
role (they are absent from most examples because most buckets have ACLs
disabled - which manual deploys forbid).

**Solution:** role extended with `s3:GetObject`, `s3:GetObjectAcl`,
`s3:PutObjectAcl` on the single artifact key. Also learned: after a role
policy update, a freshly-assumed session can still see the old policy for a
few seconds - verify with a direct `aws s3api get-object-acl` before retrying,
or just wait ~20 s. **Lesson:** error messages name the *next* missing
permission one at a time; iterate deliberately instead of granting `s3:*`.

### L6 - The real outage: a ghost held the domain (root cause analysis)

After fixing L3-L5, the site was deployed and healthy on the default URL, but
axiler.com went dark and the association reported
`FAILED: "One or more of the CNAMEs you provided are already associated with a
different resource."`

What was actually happening (established piece by piece):

1. The failed association's Route53 records alias to a CloudFront
   distribution that never provisioned. An alias to a non-existent target
   makes Route53 answer NODATA authoritatively - **the domain stops
   resolving worldwide**, not just at the edge.
2. The conflicting distribution was invisible: `cloudfront
   list-distributions` in the account showed zero - because Amplify's
   distributions live in AWS-managed accounts, and because the true owner was
   elsewhere.
3. CloudTrail (us-east-1 - global services log there) only showed record
   changes, never previous values; the user supplied the last known state:
   apex alias -> `d1v5r0f83e4aty.cloudfront.net`.
4. That distribution answered TLS for SNI `axiler.com` with a valid
   `*.axiler.com` cert and served the site - the previous production CDN.
   Neither the main account nor the "Axiler Test Account" owned it.
5. Scanning `aws amplify list-apps` across regions found it: a **legacy
   GitHub-connected Amplify app `d2a59cjbs3zwmv` in us-east-1** (branch
   `v2-final`) held the `axiler.com` + `www` + `*.axiler.com` association.

**Solution sequence:** roll DNS back to the old distribution (instant
restore), lower the zone SOA minimum from 86400 to 300 (resolvers had
negative-cached the outage for up to a day), delete the domain association on
the legacy app, then recreate the new association - it provisioned cleanly on
the next attempt and flipped DNS automatically.

**Lessons:**
- Failed Amplify domain associations leave broken alias chains; a replacement
  association can keep failing because a **previous** attempt (or a forgotten
  app in another region) still holds the CloudFront name. `list-apps` must be
  scanned in **every region**, not just the target one.
- Route53 has no record history; AWS Config doesn't cover record sets. Know
  the previous value of a record before replacing it, or keep changes in
  Terraform from the start.
- Negative DNS caching turns a 10-minute mistake into a multi-hour outage;
  keep SOA minimums short (300 s) on production zones.
- The old app's wildcard (`*.axiler.com`) died with its association. At the
  DNS level nothing depended on it, but distribution-side wildcards are
  invisible dependencies - enumerate them before deleting.

### L7 - SSH/sudo scripting traps (small but sharp)

A remote-setup script defined `SUDO="echo $PW | sudo -S"` and used it
unquoted; word splitting turned the pipe into arguments, so `echo` printed
the password and the privileged command never ran - every "successful" step
was a no-op, caught only because verification greps found nothing changed.
Separately, OpenBao 2.7.2's `bao operator unseal` refuses non-tty stdin over
`ssh ... docker exec` ("file descriptor 0 is not a terminal") even with the
key as an argument.

**Solution:** `echo "$PW" | sudo -S -v` once to cache credentials, then plain
`sudo` everywhere (heredocs keep working); unseal via the HTTP API
(`PUT /v1/sys/unseal`) instead of the CLI. **Lesson:** verify side effects,
not command exit codes; the OpenBao docs' own "verify with `bao policy read`"
rule exists because silent no-ops are the default failure mode of piped
automation.

### L8 - Minor self-inflicted test bugs

`curl --resolve` was twice given a hostname instead of an IP, producing
`http=000` that looked like an outage. Digging at `www` with `+short A`
returned the CNAME, not an address.

**Lesson:** in incident debugging, distrust your own probes first - reproduce
with a second independent method before touching production.

### L9 - Booking Lambda Function URL + deploy wait IAM

Function URL `authorization_type = NONE` still needs both
`lambda:InvokeFunctionUrl` and `lambda:InvokeFunction` on the resource
policy, or browsers get HTTP 403 with a permissions message. Separately,
`aws lambda wait function-updated` needs `lambda:GetFunctionConfiguration`
on the deploy role (UpdateFunctionCode alone is not enough). First Graph CI
run failed on the waiter; fixed in deploy policy and re-run succeeded.

**Lesson:** when adding a managed wait/poll helper, grant the exact read API
the waiter calls, not only the mutating API the step documents.

### L10 - Empty OpenTofu state recreates live resources

After switching git branches, a missing/empty local `terraform.tfstate`
caused `tofu apply` to try creating a second Amplify app and reclaim
`axiler.com`. The rogue app was deleted; state was restored from the known
good serial and booking resources were re-imported.

**Lesson:** treat OpenTofu state as operator data (gitignored). Never apply
against a blank state in an account that already has the stack; import or
restore state first.

---

## 6. Current state (2026-11-11)

- `https://axiler.com` and `https://www.axiler.com`: 200, valid TLS, serving
  the static Amplify deployment.
- Default URL `https://main.d1r8uqk3zo68b0.amplifyapp.com` also live.
- Graph booking on `/book-a-call/`: custom scheduler UI talks to Lambda
  Function URL `axiler-web-booking-api` (OpenBao `kv/ci/axiler-web` for
  secrets). CI run that first landed Graph + Lambda end-to-end: Forgejo
  Actions run `220`.
- Terraform: Amplify app `d1r8uqk3zo68b0`, booking Lambda + Function URL,
  deploy role Lambda permissions including `GetFunctionConfiguration`.
  Keep local OpenTofu state intact across branch switches (state is gitignored;
  do not re-apply against an empty state).
- OpenBao: plugin + mount + JWT role + KV policy verified; minted creds
  assume the deploy role; `iam:ListUsers` denied by design.
- Legacy app `d2a59cjbs3zwmv` (us-east-1) still exists, now without any
  domain. Delete with
  `aws amplify delete-app --app-id d2a59cjbs3zwmv --region us-east-1` when the
  new stack has baked in.

## 7. Known limitations / future work

- **Booking rate limits / cooldown** are in-memory per Lambda instance
  (fine for current traffic; shared store if concurrency grows).
- **Cross-origin booking cookies** (`SameSite=None`) depend on browser
  cookie rules for the Function URL host; IP cooldown still applies.
- **1.1.1.1-class resolvers** may serve stale negatives from the earlier
  DNS outage window for up to a day (cached under the old SOA minimum).
- **Plugin supply chain**: `plugin_auto_download = true` lets the OpenBao
  server reach ghcr.io at startup; the sha256 pin prevents substitution. A
  local registry mirror is the documented hardening step if desired.
