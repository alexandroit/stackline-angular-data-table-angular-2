# Stackline Angular Data Table - Angular 2 StackBlitz

Clean Angular `2.4.10` consumer app for `@stackline/angular-data-table-component@2.0.0`.

This is an end-of-life compatibility playground, not a supported production
starter. Its exact Angular 2 dependency graph is retained so the public
StackBlitz example remains reproducible.

This repository exists for StackBlitz and keeps the examples easy to inspect:

- one route per example
- one folder per example under `src/app/examples`
- real Angular templates
- package installed from npm
- SystemJS runtime matching Angular 2 applications

## Run

```bash
npm ci --ignore-scripts
npm start
```

The local server supports direct example URLs such as `/basic`, `/sorting`, and `/headless-html`.

## StackBlitz

https://stackblitz.com/github/alexandroit/stackline-angular-data-table-angular-2?file=src%2Fapp%2Fexamples%2Fbasic%2Fbasic.component.ts&initialpath=%2Fbasic&startScript=start

## Examples

The app includes sorting, row selection, server pagination, large-data pagination, filtering, grouping, pinning, sizing, templates, image cells, accessibility/keyboard behavior, and headless custom HTML.

## Security

Angular 2 has known advisories that require a framework-major migration. CI
builds the exact snapshot and rejects every audit finding except the documented
advisories with no compatible fix. See [SECURITY.md](SECURITY.md).
