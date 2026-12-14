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

Only `[NEXT]` may stay in a STATE file. STATE is 30 lines at most and is overwritten, never appended.
A PR's last commit archives its state file (`state_manager.py archive-branch`:
`git mv STATE-<slug>.md archives/STATE-<slug>-<YYYYMMDD>.md`) and rewrites the trunk `STATE.md` from it,
so the trunk's state moves with every merge. No `HANDOFF` or `handoffs/` files.

Enforcer: `state_lint.py` (run by state-closeout and by the git pre-commit hook from the workstation git hook pack (`hooks/git/`)),
the `state-files-gate` CI check (fails a PR that leaves a top-level `STATE-*.md`) and the `state-fresh` CI check
(fails a code PR into the trunk that leaves `STATE.md` unchanged; label `no-state-change` to skip).
