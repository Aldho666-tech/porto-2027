#!/usr/bin/env bash
# Setup sekali jalan: install Bun (kalau belum ada) lalu install dependency proyek.
# Cara pakai (di Terminal, dari folder "Porto Aldho 2027"):
#   bash setup.sh
set -e

cd "$(dirname "$0")"

if ! command -v bun >/dev/null 2>&1; then
  echo "→ Bun belum terpasang, menginstall Bun..."
  curl -fsSL https://bun.sh/install | bash
  export BUN_INSTALL="$HOME/.bun"
  export PATH="$BUN_INSTALL/bin:$PATH"
fi

echo "→ Bun versi: $(bun --version)"
echo "→ Menginstall dependency proyek..."
bun install

echo ""
echo "✅ Selesai! Jalankan website dengan:"
echo "   bun run dev"
