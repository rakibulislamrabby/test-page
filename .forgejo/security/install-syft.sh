#!/usr/bin/env bash
# Download and verify a pinned Syft binary (checksum fail-closed).
set -euo pipefail

VERSION="${SYFT_VERSION:?SYFT_VERSION required}"
DEST="${1:-/usr/local/bin/syft}"
arch="$(uname -m)"
case "${arch}" in
  x86_64|amd64)
    asset="syft_${VERSION}_linux_amd64.tar.gz"
    sum="${SYFT_SHA256_AMD64:?SYFT_SHA256_AMD64 required}"
    ;;
  aarch64|arm64)
    asset="syft_${VERSION}_linux_arm64.tar.gz"
    sum="${SYFT_SHA256_ARM64:?SYFT_SHA256_ARM64 required}"
    ;;
  *)
    echo "Unsupported arch for Syft: ${arch}" >&2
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
fetch_asset "${asset}" "${tmpdir}/${asset}" "https://github.com/anchore/syft/releases/download/v${VERSION}/${asset}"
echo "${sum}  ${tmpdir}/${asset}" | sha256sum -c -
tar xzf "${tmpdir}/${asset}" -C "${tmpdir}" syft
install -m 0755 "${tmpdir}/syft" "${DEST}"
"${DEST}" version
