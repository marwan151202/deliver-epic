# Contributing

Thanks for helping make `deliver-epic` better. Issues and pull requests are welcome.

## Reporting a problem

Open a [bug report](https://github.com/Marwannnnnntarek/deliver-epic/issues/new?template=bug_report.yml). The most useful reports include:

- the phase the run was in (1 to 9) and what it did instead of what you expected;
- your Claude Code version (`claude --version`) and your `mattpocock-skills` version;
- your issue tracker (local markdown, GitHub, GitLab) and your git host;
- the relevant part of `report.md`, with anything private removed.

## Proposing a change

Open a [feature request](https://github.com/Marwannnnnntarek/deliver-epic/issues/new?template=feature_request.yml) first for anything larger than a fix, so the approach can be agreed before you spend time on it. Check [docs/design-decisions.md](docs/design-decisions.md): a change that reverses one of those decisions needs a strong reason.

## How the plugin is laid out

- `plugins/deliver-epic/skills/deliver-epic/SKILL.md`: the orchestrator. Setup, the phase table, vocabulary and the rules for the whole run.
- `phases/`: one file per phase, each ending in a checkable **Done when** line.
- `review-loop.md` and `briefs/`: the implementer and reviewer subagents and the loop between them.
- `done-report-template.md`: the shape of the final report.

## Rules for changes

- **Orchestration only.** Matt Pocock's skills are read from the user's installed copy at run time. Do not copy their text into this plugin; point to them and state only how this run differs.
- **Keep files short and checkable.** Each instruction should be something an agent can follow without guessing. Prefer a concrete command or a **Done when** condition over advice.
- **Safety rules do not move.** Never merge, never force-push, never push to the default branch, never skip hooks, never deploy.
- **Validate before you open a pull request:**

  ```
  claude plugin validate . --strict
  claude plugin validate plugins/deliver-epic --strict
  ```

- **Bump the version** in `plugins/deliver-epic/.claude-plugin/plugin.json` for any change users should receive, and add an entry to [CHANGELOG.md](CHANGELOG.md). Installed copies only update when the version changes.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
