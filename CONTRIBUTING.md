# Contributing

Thanks for helping make `deliver-epic` better. Issues and pull requests are welcome.

## Reporting a problem

Open a [bug report](https://github.com/marwan151202/product-delivery-loops/issues/new?template=bug_report.yml). The most useful reports include:

- the phase the run was in (1 to 9) and what it did instead of what you expected;
- your Claude Code version (`claude --version`) and your `mattpocock-skills` version;
- your issue tracker (local markdown, GitHub, GitLab) and your git host;
- the relevant part of `report.md`, with anything private removed.

## Proposing a change

Open a [feature request](https://github.com/marwan151202/product-delivery-loops/issues/new?template=feature_request.yml) first for anything larger than a fix, so the approach can be agreed before you spend time on it. Check [docs/design-decisions.md](docs/design-decisions.md): a change that reverses one of those decisions needs a strong reason.

## How the plugin is laid out

- `plugins/deliver-epic/skills/deliver-epic/SKILL.md`: the orchestrator. Setup, the phase table, vocabulary and the rules for the whole run.
- `phases/`: one file per phase, each ending in a checkable **Done when** line.
- `review-loop.md` and `briefs/`: the implementer and reviewer subagents and the loop between them.
- `done-report-template.md`: the shape of the final report.
- `plugins/deliver-epic/evals/`: the eval suite. Each case has a `prompt.md`, `graders/`, and a `fixture.sh` that builds the test repo it runs in.
- `scripts/`: the link and version checks that CI runs.
- `.github/workflows/`: `validate.yml` on every push and pull request, `evals.yml` by hand and on release tags, `release.yml` to tag and release each new version from `main`.

## Rules for changes

- **Orchestration only.** Matt Pocock's skills are read from the user's installed copy at run time. Do not copy their text into this plugin; point to them and state only how this run differs.
- **Keep files short and checkable.** Each instruction should be something an agent can follow without guessing. Prefer a concrete command or a **Done when** condition over advice.
- **Safety rules do not move.** Never merge, never force-push, never push to the default branch, never skip hooks, never deploy.
- **Validate before you open a pull request:**

  ```
  claude plugin validate . --strict
  claude plugin validate plugins/deliver-epic --strict
  node scripts/check-links.mjs
  node scripts/check-version.mjs
  ```

- **Run the evals for a change to the skill.** They run Claude, so they cost usage. The fixtures are bash scripts, which `--scaffold` runs on your machine. The cases use the Bash tool, which evals run only inside a sandbox: that means macOS, or Linux with `bubblewrap` and `socat` installed. On Windows, use WSL or start the Evals workflow on GitHub.

  ```
  claude plugin eval plugins/deliver-epic --scaffold --allow-tools "Bash(git *)" --runs 1
  ```

  A behaviour you change or add deserves a case: a test repo in `fixture.sh`, the command in `prompt.md`, and graders that check the reply (`llm`, `regex`) and the commands run (`tool_used`).
- **Bump the version** in `plugins/deliver-epic/.claude-plugin/plugin.json` and in the **Versions** line of `SKILL.md` for any change users should receive, and add an entry to [CHANGELOG.md](CHANGELOG.md). Installed copies only update when the version changes. `scripts/check-version.mjs` fails when the three disagree. Once the change is on `main`, the Release workflow tags the version and publishes its changelog section.
- **When `mattpocock-skills` changes,** run the evals against the new version, then update the tested version in the **Versions** line of `SKILL.md`, in Setup's major-version check, and in the README's prerequisites.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
