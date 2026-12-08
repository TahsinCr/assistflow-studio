import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** Root directory of AssistFlowStudio (`assistflow-lab`). */
export const STUDIO_ROOT = path.resolve(__dirname, '../..');

/**
 * Resolves the AssistVoxFlow runtime root from an explicit argument,
 * environment overrides, or a sibling `local-voice-runtime` checkout.
 */
export function resolveVoxflowRoot(explicitRoot?: string): string {
  const candidates = [
    explicitRoot,
    process.env.ASSISTVOXFLOW_ROOT,
    process.env.AVF_VOXFLOW_ROOT,
    process.env.AVF_WORKBENCH_ROOT,
    path.resolve(STUDIO_ROOT, '../assistvoxflow'),
    path.resolve(STUDIO_ROOT, '../local-voice-runtime'),
  ].filter((v): v is string => Boolean(v && v.trim()));

  for (const candidate of candidates) {
    const resolved = path.resolve(candidate);
    if (
      fs.existsSync(path.join(resolved, 'bindings', 'node', 'src', 'index.mjs')) ||
      fs.existsSync(path.join(resolved, 'manifests', 'models.catalog.json'))
    ) {
      return resolved;
    }
  }
  return STUDIO_ROOT;
}

/**
 * Dynamically imports the AssistVoxFlow Node.js SDK, preferring a local source
 * checkout when present and falling back to the installed `assistvoxflow` package.
 */
export async function loadAssistVoxFlow(voxflowRoot: string): Promise<any> {
  if (!process.env.ASSISTVOXFLOW_NODE_ADDON) {
    const addonCandidates = [
      path.join(voxflowRoot, 'build', 'bindings', 'node', 'Release', 'assistvoxflow_node.node'),
      path.join(voxflowRoot, 'build', 'Release', 'assistvoxflow_node.node'),
      path.join(voxflowRoot, 'build', 'bindings', 'node', 'assistvoxflow_node.node'),
      path.join(voxflowRoot, 'build', 'assistvoxflow_node.node'),
      path.join(STUDIO_ROOT, 'native', 'assistvoxflow_node.node'),
    ];
    for (const candidate of addonCandidates) {
      if (fs.existsSync(candidate)) {
        process.env.ASSISTVOXFLOW_NODE_ADDON = candidate;
        break;
      }
    }
  }

  const localEntry = path.join(voxflowRoot, 'bindings', 'node', 'src', 'index.mjs');
  if (fs.existsSync(localEntry)) {
    return import(pathToFileURL(localEntry).href);
  }
  const pkgName: string = 'assistvoxflow';
  return import(pkgName);
}

export function resolveSharedLibPath(voxflowRoot: string): string | null {
  const filename =
    process.platform === 'win32'
      ? 'assistvoxflow.dll'
      : process.platform === 'darwin'
        ? 'libassistvoxflow.dylib'
        : 'libassistvoxflow.so';
  const candidates = [
    path.join(voxflowRoot, 'build', filename),
    path.join(voxflowRoot, 'build', 'Release', filename),
    path.join(voxflowRoot, 'build', 'Debug', filename),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

export function resolvePythonBin(studioRoot: string, voxflowRoot: string): string {
  const rel = process.platform === 'win32' ? ['Scripts', 'python.exe'] : ['bin', 'python'];
  const studioVenv = path.join(studioRoot, '.venv', ...rel);
  if (fs.existsSync(studioVenv)) return studioVenv;
  const voxflowVenv = path.join(voxflowRoot, '.venv', ...rel);
  if (fs.existsSync(voxflowVenv)) return voxflowVenv;
  return process.platform === 'win32' ? 'python' : 'python3';
}

export function resolveStudioPaths(explicitVoxflowRoot?: string) {
  const voxflowRoot = resolveVoxflowRoot(explicitVoxflowRoot);
  return {
    studioRoot: STUDIO_ROOT,
    voxflowRoot,
    webDistDir: path.join(STUDIO_ROOT, 'web', 'dist'),
    configPath: path.resolve(process.env.ASSISTFLOW_STUDIO_CONFIG || path.join(STUDIO_ROOT, 'data', 'studio.config.json')),
    legacyConfigPath: path.join(voxflowRoot, 'data', 'workbench.config.json'),
    modelsDir: path.resolve(process.env.ASSISTFLOW_MODELS_DIR || path.join(voxflowRoot, 'data', 'models')),
    reportsDir: path.resolve(process.env.ASSISTFLOW_REPORTS_DIR || path.join(STUDIO_ROOT, 'benchmarks', 'reports')),
    benchScript: path.resolve(process.env.ASSISTFLOW_BENCH_SCRIPT || path.join(STUDIO_ROOT, 'benchmarks', 'run_benchmark.py')),
    catalogPath: path.resolve(process.env.ASSISTFLOW_CATALOG_PATH || path.join(voxflowRoot, 'manifests', 'models.catalog.json')),
  };
}
