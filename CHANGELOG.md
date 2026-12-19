# Changelog

Track notable changes under Unreleased until a release is verified and published. Use semantic versioning for future releases.

## Unreleased

### Added
- Release engineering documentation and readiness checklist.
- Repository contribution standards, issue templates, ownership metadata and standalone license.
- Automated API regression tests, CI workflow and dynamic CI badge.
- Baseline HTTP response protections, API cache-control regression checks and privacy guidance.


### Fixed
- CORS: same-origin browser requests are matched against the request host and accepted on any deployment domain; `CORS_ORIGINS` remains an explicit cross-origin allowlist. Disallowed origins receive no permissive CORS headers and their state-changing requests are rejected with `403 {"error":"Cross-origin request rejected."}` instead of HTTP 500. Added regression tests for disallowed, same-origin and allowlisted origins.
- Mobile layout: constrained the app container, main content, and dashboard grid items with `min-width: 0`, eliminating horizontal overflow at 360/390/768 px. Added a CSS regression test.


### Known limitations
- Production deployment, access control, data isolation and external service behavior have not been comprehensively verified.
- Existing dependency audit findings remain unresolved; do not treat this baseline as production-stable.

## Existing manifest version: 1.0.0

Video caption and short clip workflows. This is the current package version recorded during the 2026-12-09 repository audit, not a reconstruction of past release dates or confirmation of a published GitHub release. Historical tags and release records still require verification.
