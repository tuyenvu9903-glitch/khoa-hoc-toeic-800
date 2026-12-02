# Sourced by the hooks. Vitest 5 needs Node >= 22.12 (CI uses 22), but the
# machine's default node may be older: switch to Node 22 through nvm when needed.
# Sets NODE_OK=1 when a usable Node is on PATH; each caller decides what to do otherwise.
major=$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null || echo 0)
if [ "$major" -lt 22 ] && [ -s "${NVM_DIR:-$HOME/.nvm}/nvm.sh" ]; then
  . "${NVM_DIR:-$HOME/.nvm}/nvm.sh" --no-use
  nvm use --silent 22 >/dev/null 2>&1
fi
major=$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null || echo 0)
NODE_OK=0
if [ "$major" -ge 22 ]; then NODE_OK=1; else
  echo "Harness: cần Node >= 22 (đang là $(node -v 2>/dev/null || echo 'không có')). Cài: nvm install 22" >&2
fi
