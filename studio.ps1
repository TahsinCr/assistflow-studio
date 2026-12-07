$ErrorActionPreference = "Stop"
& node (Join-Path $PSScriptRoot "scripts/studio.mjs") @args
exit $LASTEXITCODE
