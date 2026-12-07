#!/usr/bin/env node
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

let host = process.env.HOST || '127.0.0.1';
let port = process.env.PORT || '8765';

const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === '--host' && i + 1 < args.length) {
    host = args[++i];
  } else if (arg === '--port' && i + 1 < args.length) {
    port = args[++i];
  } else if (arg === '-h' || arg === '--help') {
    console.log('Usage: studio [--host 127.0.0.1] [--port 8765]');
    process.exit(0);
  } else {
    console.error(`Unknown option: ${arg}`);
    process.exit(1);
  }
}

const env = { ...process.env };
delete env.VK_LOADER_DRIVERS_DISABLE;
env.HOST = host;
env.PORT = port;

if (!env.ASSISTVOXFLOW_ROOT) {
  for (const name of ['assistvoxflow', 'local-voice-runtime']) {
    const candidate = path.resolve(ROOT, '..', name);
    if (fs.existsSync(path.join(candidate, 'bindings', 'node'))) {
      env.ASSISTVOXFLOW_ROOT = candidate;
      break;
    }
  }
}

function runNpm(npmArgs, quiet = false) {
  const isWin = process.platform === 'win32';
  const npmCmd = isWin ? 'npm.cmd' : 'npm';
  const res = spawnSync(npmCmd, npmArgs, {
    cwd: ROOT,
    env,
    stdio: quiet ? ['ignore', 'ignore', 'inherit'] : 'inherit',
    shell: isWin,
  });
  if (res.status !== 0) {
    process.exit(res.status ?? 1);
  }
}

if (!fs.existsSync(path.join(ROOT, 'web', 'node_modules'))) {
  console.log('[studio] Installing Web UI dependencies...');
  runNpm(['--prefix', path.join(ROOT, 'web'), 'ci']);
}

if (!fs.existsSync(path.join(ROOT, 'web', 'dist', 'index.html'))) {
  console.log('[studio] Building Web UI...');
  runNpm(['--prefix', path.join(ROOT, 'web'), 'run', 'build']);
}

if (!fs.existsSync(path.join(ROOT, 'server', 'node_modules'))) {
  console.log('[studio] Installing Node.js server dependencies...');
  runNpm(['--prefix', path.join(ROOT, 'server'), 'ci']);
}

console.log('[studio] Building TypeScript server...');
runNpm(['--prefix', path.join(ROOT, 'server'), 'run', 'build'], true);

console.log(`[studio] Starting AssistFlowStudio at http://${host}:${port}`);
const child = spawn(process.execPath, [path.join(ROOT, 'server', 'dist', 'index.js')], {
  cwd: ROOT,
  env,
  stdio: 'inherit',
});

for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => {
    if (child.exitCode === null) child.kill(sig);
  });
}

child.on('exit', (code, signal) => {
  if (signal) process.exit(1);
  process.exit(code ?? 0);
});
