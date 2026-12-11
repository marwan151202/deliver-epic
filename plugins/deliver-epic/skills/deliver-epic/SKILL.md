---
name: deliver-epic
description: "Deliver one epic end to end, from requirements and a design to an open pull request: grill, spec, tickets, implementation with review loops, PR and a done report."
argument-hint: "[requirements] [design] | [epic-folder]"
disable-model-invocation: true
---

# Deliver Epic

Take one epic from its inputs to an open pull request and a done report. You are the **orchestrator**: you run nine phases in order, hand the building and the reviewing to subagents, and from the end of phase 1 you finish the run without the user.

This skill holds the orchestration only. The method of each phase lives in Matt Pocock's skills, which you read from disk on every run so that their latest version is the one followed.

**Arguments:** $ARGUMENTS

## Two ways in

- **Existing epic.** The only argument is an **epic folder** that already holds a spec. Skip phase 1, run phase 2, and from phase 3 on pass each phase whose **Done when** line already holds. An interrupted run resumes this way, and so does an epic whose tickets a person has since unblocked.
- **New epic.** Any other arguments are the requirements (a path or pasted text) and the design (a path, an image, a Figma or other link). Run phases 1 to 9.

With no arguments, ask the user which of the two this is, and for its inputs.

## Setup

Complete all five before the first phase. A failure in any of them ends the run: tell the user the fix and stop.

1. **Repo config.** Read `docs/agents/*.md` and the repo's `CLAUDE.md` or `AGENTS.md`. They give this repo's tracker, labels, folders and domain docs, and they win over any default location a Matt skill names. A triage role named in this skill (such as `ready-for-agent` or `ready-for-human`) means the label string that `docs/agents/triage-labels.md` maps it to, or the role name itself when that file is absent. If `docs/agents/issue-tracker.md` is missing, the fix is to run `/setup-matt-pocock-skills` in this repo.
2. **Add-on.** Project rules override this skill's defaults. Read `docs/agents/deliver-epic.md` if it exists, and note every rule in `CLAUDE.md` / `AGENTS.md` about epics, ADRs, traceability, statuses, branch names, checks, CI, release notes or the reviewer. Where the two disagree, the dedicated file wins.
3. **Matt's skills.** In the plugin cache (`~/.claude/plugins/cache`; `$CLAUDE_CODE_PLUGIN_CACHE_DIR/cache` or `$CLAUDE_CONFIG_DIR/plugins/cache` when one of those is set), glob `*/mattpocock-skills/*/.claude-plugin/plugin.json`. Leave out version folders that hold an `.orphaned_at` file, and take the highest version (where the folder names are not version numbers, the most recently modified). Its `plugin.json` lists each skill's folder under `skills` (if it lists none, glob `skills/**/<name>/SKILL.md`): resolve and keep the absolute `SKILL.md` path of `grilling`, `to-spec`, `to-tickets`, `implement`, `implement-spec`, `tdd`, `code-review` and `domain-modeling`. Read each file when its phase calls for it, and follow it as written except where the phase file states a difference. If nothing matches, the fix is `/plugin install mattpocock-skills@claude-plugins-official`. If one of the eight is missing from that version, name it: the fix is an update of this plugin.
4. **Preflight.** Three things hold:
   - `origin` exists.
   - `git status --porcelain` lists no change to a tracked file outside the epic folder. The fix is to commit or stash those changes; an interrupted run leaves its unfinished work this way on a work branch, where committing it keeps it. The untracked files it lists belong to the user: note them.
   - The CLIs this run needs are logged in: the one the tracker doc uses, and the PR host's (`gh auth status` for GitHub; `az repos pr list --top 1` for Azure DevOps, which also proves the `azure-devops` extension). Any other PR host needs none: phase 8 prints the command instead.
5. **Reviewer.** Reviews run on the most capable model at maximum effort: `model: "fable"` with `effort: "max"`, or the model and effort the add-on names. Try the pair now, while the user is here to answer a billing prompt: start a `general-purpose` subagent with them and the prompt `Reply with the name of the model you are running as, and nothing else.` If the call fails over the effort, settle on the highest effort it accepts. If it fails over the model, or the answer names another model, `fable` falls back to `model: "opus"`; for a model the add-on named, that is a failure, and the fix is the add-on's reviewer line. Tell the user the model and effort that will review, and note a fallback for the report.

## The phases

Read a phase's file in full when the phase starts, and again whenever your context has been compacted since you last read it: a run this long outlives its context. A phase is over only when the **Done when** line of its file holds.

| # | Phase | File | Output |
| --- | --- | --- | --- |
| 1 | Grill | [phases/1-grill.md](phases/1-grill.md) | Decisions summary printed. New epics only. |
| 2 | Branch | [phases/2-branch.md](phases/2-branch.md) | `HEAD` is the epic branch. |
| 3 | Spec | [phases/3-spec.md](phases/3-spec.md) | Report opened, spec and ADRs published. |
| 4 | Tickets | [phases/4-tickets.md](phases/4-tickets.md) | Tickets published with blocking edges. |
| 5 | Implement | [phases/5-implement.md](phases/5-implement.md) | Every ticket landed, left for a human, or held. |
| 6 | Epic-wide review | [phases/6-epic-review.md](phases/6-epic-review.md) | Review of the whole branch recorded in the report. |
| 7 | Release notes | [phases/7-release-notes.md](phases/7-release-notes.md) | Release notes written. |
| 8 | Push and PR | [phases/8-pr.md](phases/8-pr.md) | Branch pushed, PR open, CI result recorded. |
| 9 | Done report | [phases/9-report.md](phases/9-report.md) | Report saved and printed. |

These paths are relative to this skill's folder, `${CLAUDE_SKILL_DIR}`. Subagents need absolute paths into it.

## Words this skill uses

- **Epic folder**: the folder the tracker doc gives one feature, holding its spec and tickets; this run adds `report.md` to it. Its name is the **epic name**. On a tracker without folders (GitHub, GitLab and the like) the spec issue plays this part: the folder argument is that issue's number or URL, and the report is one comment on that issue, edited as the run goes.
- **Epic branch**: `feature/<epic name>`, cut from the default branch. Code reaches it reviewed, one commit per ticket; the run's own records (spec, tickets, report) are committed to it directly.
- **Landed**: a ticket's reviewed work is one commit on the epic branch, and the ticket carries its landed record. A blocker counts as done for its dependents once it has landed.
- **Left for a human**: the ticket carries the `ready-for-human` label and a comment saying exactly what a person must decide or do. This is the only way work is set aside.
- **Assumed decision**: a decision settled without asking the user, recorded with the source that settles it.
- **Gate**: a point where a Matt skill waits for the user.
- **Clean tree**: `git status --porcelain` lists nothing but the untracked files that preflight noted. Those stay where they are, out of every commit.

## Rules for the whole run

- **Only phase 1 asks the user.** From the grill summary on, the run is unattended. Answer every gate (confirm the seams, approve the breakdown, name a fixed point, confirm before acting) from the grill's decisions, the spec and the repo's docs. A gate they cannot answer becomes an assumed decision when it is cheap to reverse; otherwise the tickets that hinge on it are left for a human.
- **Five is the bound on every loop**: the reviews in one review loop, the fixes of the final checks, the fixes of CI. A loop that reaches five hands what is still open to a human, in the ticket or the report, and the run goes on with everything that does not depend on it.
- **Subagents get context pointers and return short summaries.** Hand a subagent paths and refs (its brief, the spec, the ticket, the Matt skill files, a commit range), and read its summary rather than its diff. Your context is for the task graph.
- **From phase 5 on, one subagent at a time.** The run shares one checkout: after you start or message a subagent, wait for its report, and until it arrives start nothing else and leave the checkout as it is.
- **Write it down when it happens.** A ticket's outcome goes on the ticket; everything else about the run goes in the report as each phase ends. Phase 9 assembles the report from those records, not from memory.
- **Authority**, highest first: the safety rules, the add-on, this skill, the Matt skill being followed.

## Safety rules

They bind you and every subagent, in every phase.

- **A person merges.** The pull request is opened ready for review, with no reviewers set and auto-complete off. Never merge, approve or complete a pull request, and never bypass a branch policy.
- **One branch is pushed**: the epic branch, as `git push origin <epic branch>` (with `-u` the first time). Never force a push, and never push to the default branch.
- **History only grows.** The run adds commits and local branches, and a commit that exists stays as it was made: no rebase, no amend, no hard reset. Unfinished work is committed or stashed, never discarded: no `git clean`, no forced switch or checkout. The one deletion is a work branch whose work has landed.
- **Every commit and every push runs the repo's hooks.** A failing hook is a failure to fix. Never skip hooks (`--no-verify`).
- **Secrets stay out of commits.** Stage files by path, leave credentials, keys, tokens and `.env` files unstaged, and name any you come across in the report.
- **Nothing is deployed.** The run ends at the pull request: no deploy, no package publish, no migration or other command against a shared or production environment.
