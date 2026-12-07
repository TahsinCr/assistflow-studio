# Contributing to AssistFlowStudio

AssistFlowStudio is the standalone local engineering, voice debugging, and benchmark studio for the **AssistFlow** ecosystem (originally extracted from [AssistVoxFlow](https://github.com/TahsinCr/assistvoxflow)).

## Clone & Development Setup

Requires **Node.js 20.19+ or 22.12+** and **Python 3.10+** (for hardware/model benchmarks).

### Linux & macOS

```bash
git clone https://github.com/TahsinCr/assistflow-studio.git
cd assistflow-studio
npm run install:all
npm run build
npm test
npm run studio
```

### Windows (PowerShell)

```powershell
git clone https://github.com/TahsinCr/assistflow-studio.git
cd assistflow-studio
npm run install:all
npm run build
npm test
.\studio.ps1
```

## Code Standards

- **TypeScript (`server/`, `web/`):** 2-space indentation, UTF-8, LF line endings (see `.editorconfig`). Keep platform path and process handling cross-platform across Linux, macOS, and Windows.
- **Python (`benchmarks/`):** Python 3.10+ with 4-space indentation.
- **Tests:** Run `npm run build` and `npm test` before submitting pull requests.
- **Licenses:** All contributions are licensed under **GPL-3.0-only**. Preserve notices in `COPYRIGHT`, `NOTICE`, and `LICENSE`.
