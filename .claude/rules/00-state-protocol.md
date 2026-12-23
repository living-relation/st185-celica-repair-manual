# State protocol (always on)

Live state lives in this repo (decision 2026-11-22): `STATE.md` (trunk, the coordinator's), `STATE-<slug>.md`
(one per branch, committed on that branch), `BACKLOG.md` and `archives/` at the repo root. The memory store
keeps notes only (preferences, machine facts, gotchas), never status. Run **state-closeout** at 80% context,
on a pivot, a blocker, a milestone and a PR.

## The seven tags

| Tag | Means | Goes to |
|---|---|---|
| `[DONE]` | finished and committed | dropped; git history is the record |
| `[NEXT]` | the one next action | stays in STATE under Next Single Step |
| `[TASK]` | later work on this branch | `TASK.md` (git-ignored) |
| `[ADR]` | why a choice was made | appended to `DECISIONS.md` |
| `[RULE]` | how files must be made, named, ordered or checked | `.claude/rules/<domain>.md`, then `rules_sync.py` |
| `[SOT]` | raw values: numbers, IDs, sizes, tolerances | the data file or SPEC, only after the owner's yes |
| `[BKLG]` | out of scope now | appended to `BACKLOG.md` at the repo root with the date |

Only `[NEXT]` may stay in a STATE file. STATE is 30 lines at most and is overwritten, never appended. Each line stays under 300 characters, Next Single Step holds at most 2 entries, and Latest_ADR at most 3 ids. Open or waiting items go to BACKLOG.md or the owner's question list, never under Next Single Step (D-2026-12-22-state-lint-short; `state_lint.py` warns, `--strict` fails).
A PR's last commit archives its state file (`state_manager.py archive-branch`:
`git mv STATE-<slug>.md archives/STATE-<slug>-<YYYYMMDD>.md`) and rewrites the trunk `STATE.md` from it,
so the trunk's state moves with every merge. No `HANDOFF` or `handoffs/` files.

Enforcer: `state_lint.py` (run by state-closeout and by the git pre-commit hook from the workstation git hook pack (`hooks/git/`)),
the `state-files-gate` CI check (fails a PR that leaves a top-level `STATE-*.md`) and the `state-fresh` CI check
(fails a code PR into the trunk that leaves `STATE.md` unchanged).
The `pr-closeout` CI check (`pr-closeout-check.py`) fails a PR with no `State:` line, without its own archived branch state file, or with a trunk `STATE.md` that breaks these format rules; after a merge the agent deletes the branch and quotes the check's `close-out:` line in its report (D-2026-12-22-closeout-check). The `no-state-change` label waives only the archived branch state file, only on a PR that changes no code and no state file, and never when it was put on after the merge; never add it to turn a check green (D-2026-12-22-closeout-label-limits).
