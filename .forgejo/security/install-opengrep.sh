#!/usr/bin/env bash
# Download and verify a pinned OpenGrep binary (checksum fail-closed).
set -euo pipefail

VERSION="${OPENGREP_VERSION:?OPENGREP_VERSION required}"
DEST="${1:-/usr/local/bin/opengrep}"
arch="$(uname -m)"
case "${arch}" in
  x86_64|amd64)
    asset="opengrep_manylinux_x86"
    sum="${OPENGREP_SHA256_AMD64:?OPENGREP_SHA256_AMD64 required}"
    ;;
  aarch64|arm64)
    asset="opengrep_manylinux_aarch64"
    sum="${OPENGREP_SHA256_ARM64:?OPENGREP_SHA256_ARM64 required}"
    ;;
  *)
    echo "Unsupported arch for OpenGrep: ${arch}" >&2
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

tmp="$(mktemp)"
fetch_asset "${asset}" "${tmp}" "https://github.com/opengrep/opengrep/releases/download/v${VERSION}/${asset}"
echo "${sum}  ${tmp}" | sha256sum -c -
install -m 0755 "${tmp}" "${DEST}"
rm -f "${tmp}"
"${DEST}" --version
