/**
 * HealthWay Frontend Test Runner
 * Bundles src/tests/*.test.ts with esbuild (injecting browser mocks before ESM import hoisting)
 * and executes them using Node's built-in node:test runner.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const testsDir = path.join(rootDir, 'src', 'tests');
const injectFile = path.join(testsDir, 'helpers', 'browserMocks.ts');

async function main() {
  if (!fs.existsSync(testsDir)) {
    console.error(`[Frontend Tests] Missing tests directory: ${testsDir}`);
    process.exit(1);
  }

  const testFiles = fs
    .readdirSync(testsDir)
    .filter((file) => file.endsWith('.test.ts'))
    .sort()
    .map((file) => path.join(testsDir, file));

  if (testFiles.length === 0) {
    console.error('[Frontend Tests] No *.test.ts files found in src/tests.');
    process.exit(1);
  }

  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'healthway-fe-tests-'));

  try {
    const outFiles = [];

    for (const testFile of testFiles) {
      const baseName = path.basename(testFile, '.ts');
      const outFile = path.join(tempDir, `${baseName}.mjs`);

      await esbuild.build({
        entryPoints: [testFile],
        outfile: outFile,
        bundle: true,
        platform: 'node',
        format: 'esm',
        target: 'node22',
        external: ['node:*'],
        inject: [injectFile],
        sourcemap: 'inline',
        logLevel: 'silent',
      });

      outFiles.push(outFile);
    }

    const result = spawnSync(process.execPath, ['--test', ...outFiles], {
      cwd: rootDir,
      stdio: 'inherit',
      env: {
        ...process.env,
        NODE_ENV: 'test',
      },
    });

    if (result.error) {
      console.error('[Frontend Tests] Failed to launch node --test:', result.error);
      process.exit(1);
    }

    process.exit(result.status ?? 1);
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error('[Frontend Tests] Unexpected runner error:', err);
  process.exit(1);
});
