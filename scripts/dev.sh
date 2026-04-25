#!/usr/bin/env bash
set -e
export PATH="$HOME/.nvm/versions/node/v22.22.1/bin:$PATH"
cd "$(dirname "$0")/.."
exec npm run dev
