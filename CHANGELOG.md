# Changelog

All notable changes to `deliver-epic` are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.1.1] - 2026-12-11

### Changed

- The GitHub owner is now `marwan151202`. Install with `/plugin marketplace add marwan151202/deliver-epic`; the old owner name redirects, but update any saved commands.

## [0.1.0] - 2026-12-11

First public release.

### Added

- `/deliver-epic <requirements> <design>`: one command from requirements and a design to an open pull request, in nine phases: grill, branch, spec, tickets, implement, epic-wide review, release notes, push and PR, done report.
- `/deliver-epic <epic folder>`: continue an epic that already has a spec, or resume an interrupted run.
- Grilling that answers what it can from the inputs, codebase, ADRs and glossary, asks only the rest, and continues without a "go" step.
- One ticket at a time in blocking order, each built test-first by a fresh subagent.
- An independent review loop per ticket and for the whole epic, on the most capable model at maximum effort, fixing every finding until clean (five rounds at most).
- Stuck tickets labelled `ready-for-human` with their reason; their dependents wait and independent tickets continue.
- Pull requests on GitHub (`gh`) and Azure DevOps (`az`), opened ready for review and never merged; CI watched and failures fixed under review.
- `report.md` in the epic folder: PR and CI, tickets landed and left, review findings, assumed decisions, ADRs and final checks.
- Project add-on `docs/agents/deliver-epic.md` for folders, statuses, check commands, release notes, CI wait and reviewer model.
- Matt Pocock's skills read from the newest installed `mattpocock-skills` at run time, declared as a plugin dependency.
- Design decisions, contributing guide, issue forms, pull request template, plugin icon and CI validation.

[Unreleased]: https://github.com/marwan151202/deliver-epic/compare/v0.1.1...HEAD
[0.1.1]: https://github.com/marwan151202/deliver-epic/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/marwan151202/deliver-epic/releases/tag/v0.1.0
