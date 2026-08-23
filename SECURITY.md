# Security Policy

## Compatibility status

This repository intentionally demonstrates
`@stackline/angular-data-table-component@2.0.0` on Angular 2.4.10. Angular 2
is end of life, so this playground is not suitable for production use and must
not expose its local server to an untrusted network.

The dependency lock is retained for reproducibility. CI compiles the app and
runs an exact advisory gate. It accepts only the currently documented Angular 2
and wrapper advisories whose available remediation changes the framework or
package major. A new advisory, a critical finding, or a compatible remediation
causes the gate to fail.

A dismissed GitHub dependency alert records tolerable risk for this historical
target; it does not claim that the affected package was fixed.

## Reporting a vulnerability

Report suspected vulnerabilities privately through
[GitHub Security Advisories](https://github.com/alexandroit/stackline-angular-data-table-angular-2/security/advisories/new).
Do not disclose exploit details in a public issue.
