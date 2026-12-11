# DECISIONS

Append only. Newest last. Format: ID, Status, Context, Decision, Rejected, Supersedes, Reopen if.

## D-2026-12-11-library-complete: factory manuals are already in
- **Status:** accepted, 2026-12-11 (Dan)
- **Context:** Dan treats the offline workshop library as complete and whole. The factory manuals are already added.
- **Decision:** Anything that adds manuals or replaces pages is a rare backup for a later find. Do not present Add manuals as a normal step. Keep that path quiet and labeled as just-in-case.
- **Rejected:** treating Add manuals as a primary workflow.
- **Supersedes:** none
- **Reopen if:** a factory book is found missing from the library.

## D-2026-12-11-merge-when-green: agents merge their own green PRs
- **Status:** accepted, 2026-12-11 (Dan)
- **Context:** Asking Dan to merge slows the loop and leaves CI failures for him to notice.
- **Decision:** When this agent opens a PR, merge it once required checks pass and the PR is mergeable. Fix CI failures this change caused, then merge. If review approval or a real blocker is still needed, say so; otherwise merge yourself.
- **Rejected:** asking Dan to click merge when CI is already green.
- **Supersedes:** none
- **Reopen if:** branch protection requires a human approval this agent cannot satisfy.

## D-2026-12-11-branch-mode-integration: long-lived integration branch
- **Status:** accepted, 2026-12-11 (Dan)
- **Context:** Several agents work this repo. Short-lived PRs conflict after each merge.
- **Decision:** Branch mode is integration. Integration branch `feat/st185-celica-repair-manual`, base `main`. Agents commit on that branch; one batched PR into main; merge with a merge commit; never delete the integration branch; refresh it from main after each batch.
- **Rejected:** short-lived mode for this repo.
- **Supersedes:** none
- **Reopen if:** Dan wants one PR per change again.
