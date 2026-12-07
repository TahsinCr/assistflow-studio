#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT"

HOST="${HOST:-127.0.0.1}"
PORT="${PORT:-8765}"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --host)
      HOST="$2"
      shift 2
      ;;
    --port)
      PORT="$2"
      shift 2
      ;;
    -h|--help)
      echo "Usage: ./studio.sh [--host 127.0.0.1] [--port 8765]"
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      exit 1
      ;;
  esac
done

SIBLING_VOXFLOW="$(cd "$ROOT/.." && pwd)/local-voice-runtime"
if [[ -z "${ASSISTVOXFLOW_ROOT:-}" && -d "$SIBLING_VOXFLOW/bindings/node" ]]; then
  export ASSISTVOXFLOW_ROOT="$SIBLING_VOXFLOW"
fi

if [[ -n "${ASSISTVOXFLOW_ROOT:-}" && ! -f "$ASSISTVOXFLOW_ROOT/build/bindings/node/assistvoxflow_node.node" && ! -f "$ASSISTVOXFLOW_ROOT/build/assistvoxflow_node.node" ]]; then
  echo "[studio] Building sibling AssistVoxFlow native library & Node.js N-API addon..."
  make -C "$ASSISTVOXFLOW_ROOT" build
fi

if [[ ! -d "$ROOT/web/node_modules" ]]; then
  echo "[studio] Installing Web UI dependencies..."
  npm --prefix "$ROOT/web" ci
fi

if [[ ! -f "$ROOT/web/dist/index.html" ]]; then
  echo "[studio] Building Web UI..."
  npm --prefix "$ROOT/web" run build
fi

if [[ ! -d "$ROOT/server/node_modules" ]]; then
  echo "[studio] Installing Node.js server dependencies..."
  npm --prefix "$ROOT/server" ci
fi

echo "[studio] Building TypeScript server..."
npm --prefix "$ROOT/server" run build >/dev/null

echo "[studio] Starting AssistFlowStudio at http://${HOST}:${PORT}"
exec env -u VK_LOADER_DRIVERS_DISABLE HOST="$HOST" PORT="$PORT" node "$ROOT/server/dist/index.js"
