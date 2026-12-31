# Security Policy

## Scope

This repository hosts the static website for **MAISON RAFY** deployed on GitHub Pages. It contains no server-side runtime, database, or authentication layer.

## Reporting a Vulnerability

If you discover a security concern (such as an unsafe external link, potential DOM XSS vector, or unintended exposure of sensitive files), please do **not** open a public issue with exploit details.

Instead, report it privately via email:

- **Studio:** `maisonrafy@gmail.com`
- **Website Maintainer:** `feelsoof123@gmail.com`

Please include:
1. A concise description of the issue and the affected file/URL.
2. Steps to reproduce.
3. Suggested remediation (if known).

## Security Practices in This Repository

- Zero third-party JavaScript dependencies or build-time packages.
- User-configurable text rendered dynamically from `assets/js/site-config.js` is HTML-escaped prior to DOM insertion.
- External links opened in new tabs enforce `rel="noopener noreferrer"`.
- Requested URL paths displayed on `404.html` are written exclusively via `textContent`.
