<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes, APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Navigation

- PR CI / security gates: `.forgejo/workflows/ci.yml` (required context `security-gate`)
- CD (Amplify + booking Lambda): `.forgejo/workflows/deploy-amplify.yaml`
- Scheduled security: `.forgejo/workflows/scheduled.yml`
- Ops runbook: `deploy/README.md`
- Architecture + incidents: `deploy/DEPLOYMENT.md`
- Secrets recipe: `deploy/openbao/setup.md` (KV path `kv/ci/axiler-web`)
- OpenBao tooling (host): `~/openbao` (user config `~/.config/openbao/secrets.yml`)
- Local env shape: `.env.example` (`.env` is gitignored; do not invent keys)
- Amplify notes (planning dir): `~/Pipeline/axiler-website-amplify-deployment.md`
