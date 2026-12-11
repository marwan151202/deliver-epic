## What and why

<!-- What does this change, and which problem does it solve? Link the issue. -->

## Phases touched

<!-- e.g. phases/5-implement.md, review-loop.md -->

## Checklist

- [ ] `claude plugin validate . --strict` and `claude plugin validate plugins/deliver-epic --strict` pass
- [ ] No text copied from Matt Pocock's skills; they are referenced, not duplicated
- [ ] Safety rules unchanged (no merge, no force-push, no push to the default branch, no skipped hooks, no deploy)
- [ ] Version bumped in `plugin.json` and `CHANGELOG.md` updated, if users should receive this
