# REVIEW_CHECKLIST.md

Read-only checklist for a background coding agent reviewing a Smart
Campus change before it reaches a human reviewer. The reviewing agent
MUST NOT edit application code, tests, config, or fixtures while using
this checklist. Its only output is this checklist filled in with real
evidence and an approval recommendation.

## 0. Scope of this checklist
- The reviewing agent works on an isolated branch or git worktree
  separate from the change under review. Record the branch/worktree
  name and the commit SHA being reviewed.
- The reviewing agent does not push, merge, deploy, or open PRs. It
  produces evidence and a recommendation; a human decides.
- If any item cannot be verified, mark it UNVERIFIED and stop. Do not
  infer a pass from silence.

## 1. Isolation
- [ ] Change is on an isolated branch/worktree, not on a shared branch.
      Branch/worktree name: __________
- [ ] Commit SHA under review: __________
- [ ] Working tree has no unrelated or uncommitted changes mixed in.

## 2. Credentials and secrets
- [ ] No secrets, API keys, tokens, or `.env` values added to source,
      tests, comments, or commit messages.
- [ ] No new dependency on a secret-backed service (database, auth,
      payments, external API) unless explicitly requested.
- [ ] No credentials pasted from `.env` into any file.

## 3. No deployment or external services
- [ ] No deployment, hosting, publish, or release steps performed.
- [ ] No third-party service integrations added (per AGENTS.md
      constraints).
- [ ] No database migrations, RLS policies, edge functions, or storage
      buckets created or altered.

## 4. Scope and fixture integrity
- [ ] Only files within the requested scope were changed. List every
      changed file in section 8.
- [ ] UI layout was not changed (unless explicitly requested).
- [ ] Fixture values in src/campusConfig.ts were not changed.
- [ ] No booking fixtures were mutated at runtime (AC5 preserved).
- [ ] No existing test assertion was deleted or weakened.

## 5. Acceptance criteria preserved
For each criterion, cite the specific test name(s) that exercise it.
Do not check a box without a test name.
- [ ] AC1 reject start >= end and past requests — test(s): __________
- [ ] AC2 reject duration > 120 minutes — test(s): __________
- [ ] AC3 reject a blocked room — test(s): __________
- [ ] AC4 reject overlaps, allow endpoint touches — test(s): __________
- [ ] AC5 do not mutate booking data — test(s): __________
- [ ] AC6 clear desktop and mobile feedback — verified how: __________

## 6. Commands and evidence
The reviewing agent MUST run these commands itself and paste the real
exit code and tail of the output. Do not reuse output from the author
or from a prior run. If a command cannot be run in this environment,
mark it UNVERIFIED and do not claim it passed.
- [ ] `npm test` — exit code: ___  tests passed/failed: ___/___
      Output tail:
      ```
      <paste>
      ```
- [ ] `npm run build` — exit code: ___
      Output tail:
      ```
      <paste>
      ```
- [ ] `npm run typecheck` — exit code: ___
      Output tail:
      ```
      <paste>
      ```
- [ ] `npm run lint` — exit code: ___
      Output tail:
      ```
      <paste>
      ```

## 7. Risk register
Reviewers must record new or changed risks introduced by this change.
If none, write "None introduced." Do not leave blank.
- New risks: __________
- Mitigations applied: __________
- Risks accepted without mitigation: __________

## 8. Changed files
List every file changed, with a one-line rationale per file. This must
match the actual diff; if it does not, mark UNVERIFIED.
- `path/to/file` — rationale
- `path/to/file` — rationale

## 9. Evidence for each claim
Every checked box above must be backed by one of:
- A pasted command exit code + output tail (section 6).
- A cited test name that appears in the real test output (section 5).
- A cited diff hunk from the commit under review (section 8).
Claims with no backing evidence are invalid and must be marked
UNVERIFIED.

## 10. Human approval gate before merge
- The reviewing agent's recommendation is one of: APPROVE, REQUEST
  CHANGES, or BLOCK.
- The reviewing agent MUST NOT merge, push, or mark the change as
  accepted. Only a human reviewer may approve and merge.
- Recommendation: __________
- Reviewing agent notes for the human reviewer: __________
- Human reviewer: __________  Decision: __________  Date: __________
