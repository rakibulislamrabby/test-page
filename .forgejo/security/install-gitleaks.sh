#!/usr/bin/env bash
# Download and verify a pinned Gitleaks binary (checksum fail-closed).
set -euo pipefail

VERSION="${GITLEAKS_VERSION:?GITLEAKS_VERSION required}"
DEST="${1:-/usr/local/bin/gitleaks}"
arch="$(uname -m)"
case "${arch}" in
  x86_64|amd64)
    asset="gitleaks_${VERSION}_linux_x64.tar.gz"
    sum="${GITLEAKS_SHA256_AMD64:?GITLEAKS_SHA256_AMD64 required}"
    ;;
  aarch64|arm64)
    asset="gitleaks_${VERSION}_linux_arm64.tar.gz"
    sum="${GITLEAKS_SHA256_ARM64:?GITLEAKS_SHA256_ARM64 required}"
    ;;
  *)
    echo "Unsupported arch for Gitleaks: ${arch}" >&2
    exit 1
    ;;
esac

# Try the LAN tool mirror first (pinned checksum enforced below either way),
# fall back to the upstream release with a wide retry window.
MIRROR="${TOOL_MIRROR:-http://192.168.125.107:8099}"
fetch_asset() {
  if curl -fsSL --connect-timeout 3 --max-time 120 -o "$2" "${MIRROR}/$1" 2>/dev/null; then
    echo "fetched $1 from local mirror"
    return 0
  fi
  curl -fsSL --retry 10 --retry-delay 30 --retry-all-errors -o "$2" "$3"
}

tmpdir="$(mktemp -d)"
trap 'rm -rf "${tmpdir}"' EXIT
fetch_asset "${asset}" "${tmpdir}/${asset}" "https://github.com/zricethezav/gitleaks/releases/download/v${VERSION}/${asset}"
echo "${sum}  ${tmpdir}/${asset}" | sha256sum -c -
tar xzf "${tmpdir}/${asset}" -C "${tmpdir}" gitleaks
install -m 0755 "${tmpdir}/gitleaks" "${DEST}"
"${DEST}" version
