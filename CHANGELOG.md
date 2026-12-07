# Changelog

All notable changes to **AssistFlowStudio** (`assistflow-studio`) are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-12-07

### Added
- Extracted **AssistFlowStudio** into its own standalone repository under the **AssistFlow** umbrella from [**AssistVoxFlow**](https://github.com/TahsinCr/assistvoxflow) (`tools/workbench`, `tools/workbench.sh`, and `benchmarks/`).
- Migrated the configurable hardware and model benchmark suite (`benchmarks/run_benchmark.py`), saved hardware reports (`benchmarks/reports/`), and 16 kHz EN/TR reference audio fixtures (`benchmarks/data/`).
- Cross-platform Node.js launcher (`scripts/studio.mjs`) with native entrypoints for Linux/macOS (`studio.sh`) and Windows (`studio.ps1`, `studio.cmd`).
- Cross-platform runtime path resolution supporting Linux (`.so`), macOS (`.dylib`), and Windows (`.dll`, `Release`/`Debug` CMake/Node-API directories, `.venv/Scripts/python.exe`) as well as sibling `assistvoxflow` or `local-voice-runtime` checkouts.
- Bilingual documentation (`README.md`, `README-TR.md`), `CONTRIBUTING.md`, `SECURITY.md`, `COPYRIGHT`, `NOTICE`, `.editorconfig`, `.gitattributes`, and GitHub Actions CI matrix across Ubuntu, macOS, and Windows.
- Licensed under `GPL-3.0-only`, matching AssistVoxFlow (`LICENSE`).

### Changed
- Rebranded Workbench server/client internals, logs, and configuration defaults (`data/studio.config.json`) to **AssistFlowStudio**.
- Updated `telemetry.ts` so `worker_pid` reports cleanly on macOS and Windows where Linux `/proc` is absent.
