import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';

const repositoryRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..'
);

function readJson(file) {
  return JSON.parse(readFileSync(file, 'utf8'));
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const manifest = readJson(path.join(repositoryRoot, 'package.json'));
const lock = readJson(path.join(repositoryRoot, 'package-lock.json'));
const lockRoot = lock.packages?.[''];

assert(manifest.private === true, 'The StackBlitz app must stay private');
assert(lock.lockfileVersion === 3, 'The app must use npm lockfile v3');
assert(lockRoot?.name === manifest.name, 'Manifest and lock names differ');
assert(isDeepStrictEqual(lockRoot.dependencies || {}, manifest.dependencies || {}),
  'Manifest dependencies differ from the lockfile');

for (const [name, version] of Object.entries(manifest.dependencies || {})) {
  if (name.startsWith('@angular/')) {
    assert(/^2\./.test(version), `${name} must stay on Angular 2, found ${version}`);
  }
}

assert(manifest.dependencies?.['@stackline/angular-data-table-component'] === '2.0.0',
  'The playground must retain @stackline/angular-data-table-component@2.0.0');
assert(manifest.scripts?.start && manifest.scripts?.build,
  'The playground must expose start and build commands');

for (const relative of [
  'index.html',
  'systemjs.config.js',
  'src/app/main.ts',
  'src/app/app.module.ts',
  'src/app/app.component.ts'
]) {
  assert(existsSync(path.join(repositoryRoot, relative)), `Missing ${relative}`);
}

process.stdout.write('Validated the reproducible Angular 2 StackBlitz contract.\n');
