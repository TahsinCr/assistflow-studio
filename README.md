# AssistFlowStudio (`assistflow-studio`)

Unified local engineering, testing, and benchmarking studio for the AssistFlow ecosystem (**AssistVoxFlow** voice runtime, and upcoming **AssistAgentFlow** LLM/MCP/agent runtime and **AssistCore** benchmarks).

## Structure

- `server/` — TypeScript + Node.js HTTP/WebSocket runtime host and worker bridge
- `web/` — React + Vite engineering studio UI
- `benchmarks/` — Configurable hardware/model benchmark suite (`run_benchmark.py`), reports, and audio fixtures
- `studio.sh` — Local launcher for Linux/macOS (auto-detects a sibling `../local-voice-runtime` checkout or installed `assistvoxflow`)

## Quick Start

```sh
./studio.sh
```

Or manually:

```sh
npm run install:all
npm run build
npm start
```

Open `http://127.0.0.1:8765`.

### Configuration

- `ASSISTVOXFLOW_ROOT` — Optional path to a local `AssistVoxFlow` (`local-voice-runtime`) checkout (auto-detected if located at `../local-voice-runtime`)
- `ASSISTVOXFLOW_NODE_ADDON` — Optional path to `assistvoxflow_node.node`
- `ASSISTFLOW_MODELS_DIR` — Override model directory (defaults to `$ASSISTVOXFLOW_ROOT/data/models`)
- `HOST` / `PORT` — Server bind host and port (default `127.0.0.1:8765`)
