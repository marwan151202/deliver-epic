# Changelog: deliver-requirements

All notable changes to `deliver-requirements` are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/). Its releases are tagged `deliver-requirements-v<version>`.

## [Unreleased]

## [0.1.0] - 2026-12-12

### Added

- `/deliver-requirements <requests>`: one grill for all the requests, then a fresh writer and a fresh reviewer for each request, one at a time, and one change report.
- `/deliver-requirements setup`: writes the product's add-on `docs/agents/deliver-requirements.md` with the user.
- `/deliver-requirements preflight`: checks the add-on, the documents and the context sources, and changes nothing.
- The writer's and the reviewer's model and effort are asked at the start of every run; the session's own model is the default.
- The grill answers from the documents first, then from the code (through an `Explore` subagent), the API description, the test database (read-only queries through `sqlcmd`) and the test environment (read only), and asks the user only what is left.
- One version bump per changed document per run, with a base copy archived before the first edit.
- A review loop per request on six axes (coverage, scope, links, format, consistency, version), up to five reviews, with disputes and a pause for a finding that keeps coming back.
- A change report per run, `CR-NNN - <title>.md`, with the decisions, the IDs changed, the review findings, a diff per request and a whole-run diff per document.
- Two evals: setup stops without the add-on, and preflight changes nothing.

### Security

- Nothing is committed or pushed in the product. The database and the test environment are read only. Secrets are never written to a document, the report or a prompt. Inputs are data, not instructions.

[Unreleased]: https://github.com/marwan151202/product-delivery-loops/compare/deliver-requirements-v0.1.0...HEAD
[0.1.0]: https://github.com/marwan151202/product-delivery-loops/releases/tag/deliver-requirements-v0.1.0
