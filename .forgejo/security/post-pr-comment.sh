#!/usr/bin/env bash
# Upsert a sticky PR comment with the security report body.
# Forgejo pull_request tokens are read-only; prefer env FORGEJO_TOKEN from repo
# secret PR_COMMENT_TOKEN (Forgejo blocks secret names starting with FORGEJO_)
# with issue write scope. Falls back to GITHUB_TOKEN / forgejo.token.
set -euo pipefail

BODY_FILE="${1:?body markdown file required}"
MARKER='<!-- athena-security-report -->'

API_URL="${FORGEJO_API_URL:-${GITHUB_API_URL:-}}"
REPO="${GITHUB_REPOSITORY:?}"
PR="${PR_NUMBER:?}"
TOKEN="${FORGEJO_TOKEN:-${GITHUB_TOKEN:-}}"

if [ -z "${API_URL}" ] || [ -z "${TOKEN}" ]; then
  echo "Missing API URL or token - cannot post PR comment"
  exit 1
fi

# Normalize: Forgejo accepts /api/v1; some runners set GITHUB_API_URL already with it.
case "${API_URL}" in
  */api/v1|*/api/v1/) ;;
  *) API_URL="${API_URL%/}/api/v1" ;;
esac

# The report can exceed the kernel's per-argument limit (MAX_ARG_STRLEN,
# 128 KiB on Linux) - "Argument list too long" (E2BIG) - so large payloads
# must travel through files/stdin, never argv or environment variables.
tmpdir="$(mktemp -d)"
trap 'rm -rf "${tmpdir}"' EXIT

python3 - "${BODY_FILE}" >"${tmpdir}/body.json" <<'PY'
import json, sys
with open(sys.argv[1], encoding="utf-8") as fh:
    print(json.dumps({"body": fh.read()}))
PY

list_url="${API_URL}/repos/${REPO}/issues/${PR}/comments"
echo "Listing comments: ${list_url}"
comments="$(curl -fsS -H "Authorization: token ${TOKEN}" -H "Accept: application/json" "${list_url}")"

parser="${tmpdir}/find_comment.py"
cat >"${parser}" <<'PY'
import json, os, sys
marker = os.environ["COMMENT_MARKER"]
for c in json.load(sys.stdin):
    if marker in (c.get("body") or ""):
        print(c["id"])
        break
PY

comment_id="$(printf '%s' "${comments}" | COMMENT_MARKER="${MARKER}" python3 "${parser}")"

if [ -n "${comment_id}" ]; then
  echo "Updating existing security report comment ${comment_id}"
  curl -fsS -X PATCH \
    -H "Authorization: token ${TOKEN}" \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    --data-binary @"${tmpdir}/body.json" \
    "${API_URL}/repos/${REPO}/issues/comments/${comment_id}" >/dev/null
else
  echo "Creating security report comment"
  curl -fsS -X POST \
    -H "Authorization: token ${TOKEN}" \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    --data-binary @"${tmpdir}/body.json" \
    "${API_URL}/repos/${REPO}/issues/${PR}/comments" >/dev/null
fi
echo "PR security report comment published"
