#!/usr/bin/env bash
# Branch state gate (always blocks; no mode, no label escape). Template: skills/git-checker/hooks/.
# Live state lives in the repo: each branch commits its STATE-<slug>.md, and pr-closeout archives the
# state file as the PR's last commit (state_manager.py archive-branch runs
# `git mv STATE-<slug>.md archives/STATE-<slug>-<YYYYMMDD>.md`). This gate fails when the tree being
# checked (a PR merge ref, or a commit) still has any top-level STATE-*.md outside archives/.
# Usage: state-files-gate.sh [<tree-ish> [<state folder>]]   (default HEAD and the repo root). A repo whose
# state lives in a subfolder (D-2026-12-02-state-subfolder) passes it, or sets WORKSTATION_STATE_DIR.
# Read-only: never edits, commits or pushes.
set -u
tree=${1:-HEAD}
dir=${2:-${WORKSTATION_STATE_DIR:-}}
dir=$(printf '%s' "$dir" | tr '\\' '/' | sed -e 's#^\./##' -e 's#/*$##')
case "/$dir/" in
  //*/ | */../* | /[A-Za-z]:*) echo "state-files-gate: state folder must be a relative path inside the repo: $dir" >&2; exit 2 ;;
esac
if ! git rev-parse --verify --quiet "$tree^{tree}" >/dev/null; then
  echo "state-files-gate: cannot read $tree" >&2
  exit 2
fi
where=${dir:-the repo root}
if [ -n "$dir" ]; then
  if ! names=$(git ls-tree --name-only "$tree:$dir" 2>/dev/null); then
    echo "state-files-gate: OK ($dir is not in $tree yet)"
    exit 0
  fi
else
  names=$(git ls-tree --name-only "$tree")
fi
left=$(printf '%s\n' "$names" | grep -E '^STATE-.+\.md$' || true)
if [ -n "$left" ]; then
  echo "state-files-gate: a branch state file would land on the trunk (in $where):"
  printf '%s\n' "$left" | sed 's/^/  /'
  echo "Fix: on the PR branch, archive the state file as the last commit:"
  echo "  python <workstation>/scripts/state/state_manager.py archive-branch"
  echo "  git commit -m \"Archive the state file\" && git push"
  exit 1
fi
echo "state-files-gate: OK (no branch STATE-*.md in $where)"
exit 0
