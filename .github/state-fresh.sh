#!/usr/bin/env bash
# Trunk STATE freshness gate (block; no label skips it).
# Template: skills/git-checker/hooks/. Decision D-2026-12-12-state-fresh-gate: a PR into the trunk that
# changes code must also rewrite the trunk STATE.md (goal, next step, Latest_ADR, Updated line), so the
# trunk's live state moves with every merge. The PR's last commit archives the branch STATE-<slug>.md
# and refreshes STATE.md from it (pr-closeout step 6).
# Usage: state-fresh.sh <base-ref> <head-ref> [<state folder>]
#   state folder: a relative path (default the repo root, or env WORKSTATION_STATE_DIR) for a shared repo
#   whose state lives in a subfolder (D-2026-12-02-state-subfolder).
# Code = changed files outside docs (*.md, docs/, archives/, .state-check-mode, .cursor/rules/, VERIFIED.lock).
# Override with env WORKSTATION_STATE_CODE (one extended regex), else .state-check-paths (one ERE per
# line), the same file state-check.sh reads. Read-only: never edits, commits or pushes.
set -u
base=${1:-origin/main}
head=${2:-HEAD}
dir=${3:-${WORKSTATION_STATE_DIR:-}}
dir=$(printf '%s' "$dir" | tr '\\' '/' | sed -e 's#^\./##' -e 's#/*$##')
case "/$dir/" in
  //*/ | */../* | /[A-Za-z]:*) echo "state-fresh: state folder must be a relative path inside the repo: $dir" >&2; exit 2 ;;
esac
if ! files=$(git diff --name-only "$base...$head" 2>/dev/null); then
  echo "state-fresh: cannot diff $base...$head (fetch the base with fetch-depth: 0)" >&2
  exit 2
fi
top=$(git rev-parse --show-toplevel)
if [ -n "${WORKSTATION_STATE_CODE:-}" ]; then
  code=$(printf '%s\n' "$files" | grep -E "$WORKSTATION_STATE_CODE" || true)
elif [ -f "$top/.state-check-paths" ]; then
  code=$(printf '%s\n' "$files" | grep -Ef "$top/.state-check-paths" || true)
else
  code=$(printf '%s\n' "$files" | grep -Ev '(\.md$|^docs/|(^|/)archives/|^\.state-check-mode$|^\.cursor/rules/|(^|/)VERIFIED\.lock$)' | grep -v '^$' || true)
fi
state=${dir:+$dir/}STATE.md
if [ -z "$code" ]; then
  echo "state-fresh: OK (no code changed)"
  exit 0
fi
if printf '%s\n' "$files" | grep -qxF "$state"; then
  echo "state-fresh: OK ($state rewritten)"
  exit 0
fi
echo "state-fresh: this PR changes code but does not rewrite $state, so the trunk's live state would go stale."
echo "Code changed:"
printf '%s\n' "$code" | head -n 10 | sed 's/^/  /'
echo "Fix: in the PR's last commit, archive the branch state file and rewrite $state from it"
echo "  (goal, Next Single Step, Latest_ADR, Updated line; pr-closeout step 6), then push."
echo "The no-state-change label is no way round this: this check does not read it, and the close-out check ignores it on a PR that changes code."
exit 1
