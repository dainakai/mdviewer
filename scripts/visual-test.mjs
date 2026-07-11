import { spawn } from 'node:child_process';
import { mkdir, rm, stat } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const root = path.resolve(import.meta.dirname, '..');
const outputDir = path.join(root, 'tmp', 'visual-test');
const fixture = path.join(root, 'docs', 'examples', 'visual-test.md');
const electron = path.join(root, 'node_modules', '.bin', process.platform === 'win32' ? 'electron.cmd' : 'electron');

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });

const command = process.platform === 'linux' && !process.env.DISPLAY ? 'xvfb-run' : electron;
const args = command === 'xvfb-run' ? ['-a', electron, '.', fixture] : ['.', fixture];
const child = spawn(command, args, {
  cwd: root,
  env: { ...process.env, MDVIEWER_VISUAL_TEST_DIR: outputDir },
  stdio: 'inherit'
});

const exitCode = await new Promise((resolve, reject) => {
  child.once('error', reject);
  child.once('exit', (code) => resolve(code ?? 1));
});

if (exitCode !== 0) process.exit(exitCode);
await Promise.all(['light.png', 'dark.png', 'print-a4.pdf'].map((name) => stat(path.join(outputDir, name))));
console.log(`Visual test artifacts: ${path.relative(root, outputDir)}`);
