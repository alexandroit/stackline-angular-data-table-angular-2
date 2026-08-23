import { spawnSync } from 'node:child_process';

const acceptedAdvisories = new Set([
  'https://github.com/advisories/GHSA-58c5-g7wp-6w37',
  'https://github.com/advisories/GHSA-48r7-hpm6-gfxm',
  'https://github.com/advisories/GHSA-39pv-4j6c-2g6v',
  'https://github.com/advisories/GHSA-p3vc-36g9-x9gr',
  'https://github.com/advisories/GHSA-q6f4-qqrg-jv6x',
  'https://github.com/advisories/GHSA-jhpw-976m-542j',
  'https://github.com/advisories/GHSA-jrmj-c5cx-3cw6',
  'https://github.com/advisories/GHSA-v4hv-rgfq-gp49',
  'https://github.com/advisories/GHSA-58w9-8g37-x9v5',
  'https://github.com/advisories/GHSA-f3m7-gqxr-g87x',
  'https://github.com/advisories/GHSA-jj27-h5hq-8x99',
  'https://github.com/advisories/GHSA-c75v-2vq8-878f',
  'https://github.com/advisories/GHSA-prjf-86w9-mfqv',
  'https://github.com/advisories/GHSA-692r-grfm-v8x7',
  'https://github.com/advisories/GHSA-rgjc-h3x7-9mwg'
]);
const legacyPackages = new Set([
  '@angular/common',
  '@angular/compiler',
  '@angular/core',
  '@angular/forms',
  '@angular/platform-browser',
  '@angular/platform-browser-dynamic',
  '@stackline/angular-data-table-component'
]);

const audit = spawnSync(
  process.platform === 'win32' ? 'npm.cmd' : 'npm',
  ['audit', '--json'],
  { encoding: 'utf8' }
);

if (audit.error) throw audit.error;

let report;

try {
  report = JSON.parse(audit.stdout);
} catch {
  throw new Error(`npm audit did not return JSON: ${audit.stderr || audit.stdout}`);
}

if (report.error) {
  throw new Error(`npm audit failed: ${report.error.summary || report.error.code}`);
}

const vulnerabilities = report.vulnerabilities || {};
const approved = new Set();

function isAcceptedAdvisory(via) {
  return (
    typeof via === 'object' &&
    via !== null &&
    legacyPackages.has(via.name) &&
    acceptedAdvisories.has(via.url)
  );
}

let changed = true;

while (changed) {
  changed = false;

  for (const [name, finding] of Object.entries(vulnerabilities)) {
    if (approved.has(name) || !legacyPackages.has(name)) continue;

    const via = Array.isArray(finding.via) ? finding.via : [];
    const onlyAcceptedPaths =
      via.length > 0 &&
      via.every((item) =>
        typeof item === 'string' ? approved.has(item) : isAcceptedAdvisory(item)
      );
    const majorOnlyFix =
      typeof finding.fixAvailable === 'object' &&
      finding.fixAvailable !== null &&
      finding.fixAvailable.isSemVerMajor === true;

    if (
      finding.isDirect === true &&
      finding.severity === 'high' &&
      majorOnlyFix &&
      onlyAcceptedPaths
    ) {
      approved.add(name);
      changed = true;
    }
  }
}

const unexpected = Object.keys(vulnerabilities).filter((name) => !approved.has(name));

if (unexpected.length > 0) {
  throw new Error(
    `Unexpected dependency findings: ${unexpected.join(', ')}. ` +
      'The Angular 2 policy accepts only documented major-upgrade advisories.'
  );
}

if (approved.size !== legacyPackages.size) {
  throw new Error(
    `Expected ${legacyPackages.size} documented legacy findings, found ${approved.size}. ` +
      'Review the dependency graph and update this policy.'
  );
}

console.log(
  'Accepted only the seven documented Angular 2 compatibility findings; ' +
    'all require a framework or package major upgrade.'
);
