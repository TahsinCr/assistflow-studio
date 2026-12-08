[![CI][ci-shield]][ci-url]
[![Node.js 20.19+ | 22.12+][node-shield]][node-url]
[![Platforms][platform-shield]][repository]
[![GPL-3.0-only][license-shield]][license]
[![Sponsor][sponsor-shield]][sponsor-url]

**English** | [Türkçe][readme-tr]

# AssistFlowStudio

[Repository][repository] · [Changelog][changelog] · [Benchmarks][benchmarks] · [AssistVoxFlow][assistvoxflow] · [Contributing][contributing] · [Security][security] · [GPL-3.0 License][license]

**Cross-platform local engineering, live voice debugging, and hardware benchmarking studio for the AssistFlow ecosystem.**

Clone and run locally on **Linux**, **macOS**, and **Windows** to test real-time STT, TTS, Silero VAD, GTCRN noise suppression, WebRTC AEC3/AGC2, full-duplex voice pipelines, and reproducible hardware benchmarks in a browser workspace.

> **Origin & Scope:** **AssistFlowStudio** (`assistflow-studio`) was extracted from [**AssistVoxFlow**][assistvoxflow] (originally `tools/workbench` and `benchmarks/`) into a standalone studio repository for the broader **AssistFlow** ecosystem. It is distributed as a clone-and-run repository rather than a published package.

[Highlights][highlights] · [AssistFlow Ecosystem][ecosystem] · [Quick Start][quickstart] · [Configuration][config] · [Benchmarks][benchmarks-sec] · [Architecture][architecture] · [License][license-sec]

---

## Highlights

### Live Voice & Full-Duplex Testing Lab

Exercise local **Whisper** and bilingual Turkish/English **Balbal** STT, **Supertonic 3** streaming TTS, **Silero VAD**, **GTCRN** denoising, and **WebRTC AEC3/AGC2** directly against native C++/Node-API audio devices or browser WebAudio streams, with real-time barge-in telemetry, CPU/RSS/GPU monitoring, and worker isolation.

### Reproducible Hardware & Model Benchmarks

Includes the full AssistFlow hardware/model benchmark suite ([`benchmarks/run_benchmark.py`](benchmarks/run_benchmark.py)), reference 16 kHz EN/TR audio fixtures, and historical hardware reports ([`benchmarks/reports/`](benchmarks/reports)). Run directly from the Studio Web UI or via Python CLI with WER/CER scoring, latency percentiles, RTF, TTFA, and peak RSS comparison.

### Cross-Platform Clone & Run (Linux · macOS · Windows)

Unified Node.js launcher ([`scripts/studio.mjs`](scripts/studio.mjs)) paired with native entry wrappers (`./studio.sh`, `studio.ps1`, `studio.cmd`) that automatically detect sibling `../assistvoxflow` / `../local-voice-runtime` checkouts, OS-specific native shared libraries (`.so`, `.dylib`, `.dll`), Node-API addons, and Python `.venv` paths.

### Built for the Modular AssistFlow Ecosystem

Structured as an independent workspace under the **AssistFlow** umbrella so upcoming agent, MCP, RAG, and core runtime tools (**AssistCore** and future AssistFlow engines) plug into the same studio without bloating runtime libraries.

---

## The AssistFlow Ecosystem

| Component | Role | Status |
| --- | --- | --- |
| [**AssistFlowStudio**][repository] | Local Web UI, HTTP/WS worker bridge, duplex voice/agent lab & hardware benchmark suite (`assistflow-studio`) | Active (this repo) |
| [**AssistVoxFlow**][assistvoxflow] | Core C99/C++17 local voice runtime (STT, TTS, VAD, AEC3, GTCRN) with Python & Node.js SDKs | Active |
| **AssistAgentFlow** | Local-first AI agent runtime for tool calling, MCP integration, RAG/memory, and multi-step orchestration | Planned |
| **AssistCore** | Shared low-level multi-engine runtime core powering local LLM, voice, and agent workloads | Planned |

---

## Quick Start (Clone & Run)

**Prerequisites:**
- **Node.js `20.19+` or `22.12+`** (and `npm`)
- **Python `3.10+`** with `numpy` (only needed to run CLI/UI benchmarks)
- [**AssistVoxFlow**][assistvoxflow] cloned alongside this repo as `../assistvoxflow` (or `../local-voice-runtime`), or installed as the `assistvoxflow` Node.js/Python package

### 1. Clone the repository

```bash
git clone https://github.com/TahsinCr/assistflow-studio.git
cd assistflow-studio
```

### 2. Launch AssistFlowStudio

#### Linux & macOS

```bash
./studio.sh
# or via npm:
npm run studio
```

#### Windows (PowerShell or Command Prompt)

```powershell
# PowerShell:
.\studio.ps1

# Command Prompt (cmd.exe):
studio.cmd

# Or via npm:
npm run studio
```

On first launch, the launcher automatically installs dependencies (`web` + `server`), compiles the Vite Web UI and TypeScript server, and opens the Studio server at `http://127.0.0.1:8765`.

Custom bind address and port:

```bash
./studio.sh --host 0.0.0.0 --port 9000
```

```powershell
.\studio.ps1 --host 127.0.0.1 --port 9000
```

---

## Configuration

Studio auto-detects a sibling `../assistvoxflow` (or `../local-voice-runtime`) checkout by default. Override any path via environment variables:

| Variable | Description | Default |
| --- | --- | --- |
| `ASSISTVOXFLOW_ROOT` | Path to a local `AssistVoxFlow` checkout | Auto-detected (`../assistvoxflow` or `../local-voice-runtime`) |
| `ASSISTVOXFLOW_NODE_ADDON` | Explicit path to `assistvoxflow_node.node` | Auto-detected under `$ASSISTVOXFLOW_ROOT/build` |
| `ASSISTVOXFLOW_LIB` | Explicit path to native shared library (`.so` / `.dylib` / `.dll`) | Auto-detected under `$ASSISTVOXFLOW_ROOT/build` |
| `ASSISTFLOW_MODELS_DIR` | Directory containing downloaded GGUF/GGML voice models | `$ASSISTVOXFLOW_ROOT/data/models` |
| `ASSISTFLOW_REPORTS_DIR` | Directory for saving and loading benchmark reports | `./benchmarks/reports` |
| `ASSISTFLOW_BENCH_AUDIO_DIR` | Directory for benchmark reference audio clips | `./benchmarks/data` |
| `ASSISTFLOW_STUDIO_CONFIG` | Path to persisted Studio settings JSON | `./data/studio.config.json` |
| `HOST` / `PORT` | HTTP/WebSocket bind host and port | `127.0.0.1` / `8765` |

---

## Benchmarks

Run the standalone benchmark suite directly from this repository (or trigger it from the **Benchmark** tab inside the Web UI):

```bash
# Linux / macOS
python3 benchmarks/run_benchmark.py --suite tts,stt --runs 3 --warmup 1

# Windows
python benchmarks/run_benchmark.py --suite tts,stt --runs 3 --warmup 1
```

Results and historical reports are saved under [`benchmarks/reports/`](benchmarks/reports). See the [Benchmark Suite Guide][benchmarks] for corpus evaluation, WER/CER metrics, and report comparison flags.

---

## Architecture & Development

```text
assistflow-studio/
├── server/               # TypeScript + Express + ws runtime host, worker bridge & telemetry
│   └── test/             # Node.js duplex & cancellation lifecycle integration tests
├── web/                  # React 19 + Vite + Lucide engineering Studio UI
├── benchmarks/           # Hardware/model benchmark suite, reference audio & saved reports
├── scripts/studio.mjs    # Cross-platform Node.js launcher (Linux, macOS, Windows)
├── studio.sh             # Linux / macOS entry wrapper
├── studio.ps1            # Windows PowerShell entry wrapper
└── studio.cmd            # Windows Command Prompt entry wrapper
```

Manual build and verification commands:

```bash
npm run install:all
npm run build
npm test
```

---

## License

Licensed under the **GNU General Public License v3.0 only (`GPL-3.0-only`)** — matching [AssistVoxFlow][assistvoxflow] and the **AssistFlow** ecosystem. See [`LICENSE`](LICENSE), [`COPYRIGHT`](COPYRIGHT), and [`NOTICE`](NOTICE) for complete terms and attributions.

[ci-shield]: https://img.shields.io/github/actions/workflow/status/TahsinCr/assistflow-studio/ci.yml?branch=main&event=push&label=CI&style=for-the-badge&logo=github&logoColor=white
[ci-url]: https://github.com/TahsinCr/assistflow-studio/actions/workflows/ci.yml
[node-shield]: https://img.shields.io/badge/Node.js-20.19%2B%20%7C%2022.12%2B-339933.svg?style=for-the-badge&logo=nodedotjs&logoColor=white
[node-url]: https://nodejs.org/
[platform-shield]: https://img.shields.io/badge/Platform-Linux%20%7C%20macOS%20%7C%20Windows-555555.svg?style=for-the-badge
[license-shield]: https://img.shields.io/badge/license-GPL--3.0--only-blue.svg?style=for-the-badge
[sponsor-shield]: https://img.shields.io/badge/Sponsor-EA4AAA?style=for-the-badge&logo=githubsponsors&logoColor=white
[sponsor-url]: https://github.com/sponsors/TahsinCr
[repository]: https://github.com/TahsinCr/assistflow-studio
[readme-tr]: README-TR.md
[changelog]: CHANGELOG.md
[benchmarks]: benchmarks/README.md
[assistvoxflow]: https://github.com/TahsinCr/assistvoxflow
[contributing]: CONTRIBUTING.md
[security]: SECURITY.md
[license]: LICENSE
[highlights]: #highlights
[ecosystem]: #the-assistflow-ecosystem
[quickstart]: #quick-start-clone--run
[config]: #configuration
[benchmarks-sec]: #benchmarks
[architecture]: #architecture--development
[license-sec]: #license
