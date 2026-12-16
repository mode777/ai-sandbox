# ai-sandbox

A working example of a **lightweight AI software factory** built from GitHub primitives and an example zero-dependency todo app.

- **Intake and Q&A:** GitHub Issue Forms and issue comments
- **Intent:** [OpenSpec](https://openspec.dev) changes (`openspec/changes/<change-id>/`)
- **Gates:** Pull requests, required checks, branch protection, human approvals
- **Roles:** GitHub Actions workflows driving custom OpenCode agents with OpenCode Go
- **Example app:** a small browser todo app with Node tests (`index.html`, `app.js`, `todo-store.js`, `tests/`) — live demo at **https://mode777.github.io/ai-sandbox/**

## How the factory flows

```text
Issue Form (no auto label; no workflow runs)
        │
        ▼
Maintainer reviews issue and applies factory:intake
        │  (actor must be repo owner or listed in FACTORY_APPROVERS)
        ▼
Clarifier ── questions ──► issue comment + factory:needs-info
        │                    human replies, then /factory clarify or /factory ready
        │ clear
        ▼
Planner ──► OpenSpec change on factory/spec/issue-<n> branch
        │   opens Spec PR (Refs #n) ──► factory:spec-review
        ▼
GATE 1: Spec PR
   required: factory/gate success + human approval + merge
        ▼
Builder + Verifier loop (up to 3 attempts)
   Builder implements tasks on factory/impl/issue-<n>
   Deterministic checks + independent Verifier run in fresh sessions
   opens Implementation PR (Closes #n) once changes exist
        │
        ├─ verification fails ──► Builder fixes from feedback, verifier reruns
        └─ verification passes ──► issue factory:review + factory/gate success
        ▼
GATE 2: Implementation PR
   required: factory/gate success + human approval + merge
   merge auto-closes the issue
        ▼
Archivist ──► openspec archive <change-id> -y on factory/archive/issue-<n>
        │   opens Archive PR (Refs #n) ──► factory:archive
        ▼
GATE 3: Archive PR
   required: factory/gate success + human approval + merge
        ▼
Finalize ──► comment + factory:done
```

## Roles

Role behavior lives in `.opencode/agents/factory-*.md`; OpenSpec skills live in `.agents/skills/` and are committed to the repo.

| Role | Workflow | Responsibility | Can write |
|---|---|---|---|
| **Clarifier** | `Factory / Clarify` | Ask only blocking issue questions, record assumptions | Issue comments/labels only (agent is read-only) |
| **Planner** | `Factory / Spec` | Create the OpenSpec proposal, delta specs, design, and tasks | Only `openspec/changes/<change-id>/` (validated by wrapper) |
| **Builder** | `Factory / Build and Verify` | Implement OpenSpec tasks, check off tasks, run app checks | Application/tests and task checkboxes; factory files are blocked |
| **Verifier** | `Factory / Build and Verify` | Fresh independent session: run tests/OpenSpec validation and check every scenario | None (wrapper resets any test artifacts) |
| **Reviewer** | `Factory / Reviewer` | Advisory review of a PR, triggered by `/factory review` on the PR | PR comment only |
| **Archivist** | `Factory / Archive` | Workflow runs `openspec archive` deterministically; agent verifies/summarizes | None (agent is read-only; wrapper moves specs/archive via CLI) |
| **Human maintainer** | GitHub UI / `gh` | Answer questions, approve intent, review code, approve/merge PRs | Everything — the final gate |

## Try the example app

Requires Node.js 24 for tests.

```bash
npm test       # node --test: unit tests for todo-store.js
npm run lint   # syntax checks for app.js, todo-store.js, tests
python3 -m http.server 8000
# open http://localhost:8000
```

The baseline behavior is captured in `openspec/specs/todos/spec.md`: add/toggle/delete todos, filter all/active/completed, clear completed, remaining count, and browser local-storage persistence.

### GitHub Pages deployment (todo example only)

The public demo is deployed at **https://mode777.github.io/ai-sandbox/** by `.github/workflows/deploy-todo-pages.yml` on every push/merge to `main` (and manual dispatch). It copies only the four static app files into a Pages artifact.

> **This workflow is only for the todo example and is not part of the AI factory framework.** Factory roles, OpenSpec gates, and PR checks do not use or depend on it. Builder is blocked from editing `.github/**`; remove or replace this workflow when using the factory for a real application.

## Try the factory

1. Create an issue with the **Factory feature request** or **Factory bug report** form. Opening an issue triggers nothing and applies no factory label.
2. A maintainer reviews the issue and applies the `factory:intake` label. Only then does the Clarifier run.
3. Answer the Clarifier's questions in the issue thread.
4. Comment `/factory clarify` to have the Clarifier re-check answers, or `/factory ready` (or apply `factory:ready`) to start planning.
5. Review the **Spec PR**. Read its OpenSpec artifacts, approve, and merge it when the intent looks right.
6. Watch the Build and Verify workflow update the **Implementation PR** and post verifier attempts as PR comments.
7. Review and approve the Implementation PR when `factory/gate` is green and the diff looks good. Merging closes the issue.
8. Review and merge the **Archive PR**; the issue gets labeled `factory:done`.

Optional: comment `/factory review` on a PR to get an advisory Reviewer comment (it never approves or blocks).

### Issue commands and labels

| Trigger | Effect |
|---|---|
| Issue form submitted | Nothing runs and no factory label is applied; maintainer review required |
| Maintainer applies `factory:intake` | Approved actor check passes; Clarifier runs |
| `/factory clarify` (approved actor) | Re-run Clarifier while in `intake`, `needs-info`, or `blocked` |
| `/factory ready` or `factory:ready` label (approved actor) | Start Planner and open the Spec PR |
| `/factory review` on a PR (approved actor) | Run the advisory Reviewer |
| Issue label `factory:blocked` | Automation stops; inspect comments/logs, then `/factory ready` to retry planning |

Triggering roles also require the event sender to be the repository owner or listed in the optional `FACTORY_APPROVERS` repository Actions variable (comma-separated logins, no spaces). GitHub permits users with triage or higher to apply labels; the workflow actor check narrows triggering to the allowlist.

Exclusive issue state labels: `factory:intake`, `factory:needs-info`, `factory:ready`, `factory:spec`, `factory:spec-review`, `factory:spec-change`, `factory:build`, `factory:verify`, `factory:review`, `factory:archive`, `factory:blocked`, `factory:done`.

## Workflows

| Workflow | Trigger | Purpose |
|---|---|---|
| `.github/workflows/factory-clarify.yml` | Maintainer applies `factory:intake`, `/factory clarify` | Clarifier comment and `needs-info` state |
| `.github/workflows/factory-spec.yml` | `factory:ready` label, `/factory ready` | Planner -> OpenSpec change -> Spec PR + `factory/gate` |
| `.github/workflows/factory-build.yml` | Merged `factory/spec/issue-*` PR (or manual dispatch) | Builder/Verifier loop -> Implementation PR |
| `.github/workflows/factory-archive.yml` | Merged `factory/impl/issue-*` PR (or manual dispatch) | Archivist -> Archive PR |
| `.github/workflows/factory-finalize.yml` | Merged `factory/archive/issue-*` PR | Mark issue `factory:done` |
| `.github/workflows/factory-pr-check.yml` | Human PR updates (`synchronize`/`ready_for_review`), manual dispatch | Deterministic checks + publish `factory/gate` status on human pushes |
| `.github/workflows/factory-reviewer.yml` | `/factory review` on a PR | Advisory Reviewer comment |
| `.github/workflows/deploy-todo-pages.yml` | Push/merge to `main`, manual dispatch | **Example todo app only** — deploy static files to GitHub Pages; not part of the factory |

All CLIs are pinned: `@opencode/cli@2.5.1`, `@fission-ai/openspec@2.4.1`, and `@opencode/cli` runs the model `opencode-go/deepseek-v4.1-flash` (DeepSeek V4.1 Flash 1214). The `OPENCODE_API_KEY` repository secret is required.

## Repository setup

You need a repository admin token (`gh auth login`) and the Actions secret:

```bash
gh secret set OPENCODE_API_KEY --repo mode777/ai-sandbox
```

The setup script creates/updates all `factory:*` labels and, with `--protect`, protects `main` with a required PR review and the `factory/gate` status check:

```bash
GITHUB_REPOSITORY=mode777/ai-sandbox scripts/factory/setup-repo.sh --protect
```

Optional: approve additional maintainers to trigger factory workflows by setting a repository Actions variable (comma-separated logins, no spaces). The repository owner is always allowed:

```bash
gh variable set FACTORY_APPROVERS --repo mode777/ai-sandbox --body "alice,bob"
```

`main` protection requires a pull request, one approving review, and `factory/gate`. `enforce_admins` is left off for this example so the owner can recover from a configuration mistake; enable it for a real team.

> **GitHub Free note:** native classic branch protection and repository rulesets are not available for private repositories on GitHub Free (`setup-repo.sh --protect` prints a warning and leaves labels intact). In this example repo the gates are still published as `factory/gate` commit statuses and workflows enforce scope, verification, and PR flow, but the owner can technically merge anyway. Use a GitHub Pro/Team private repo (or a public repo where appropriate) for hard branch enforcement. Keep this repo private unless you remove the model secret from untrusted paths.

### How the gate status works without a GitHub App

The repository intentionally works with the built-in `GITHUB_TOKEN`:

- Bot-created branches and PRs do not trigger new `pull_request` workflows when `GITHUB_TOKEN` performs the action.
- Therefore the Spec, Build/Verify, and Archive workflows validate first and then publish the `factory/gate` commit status on the branch head.
- `factory-pr-check.yml` runs when a human updates a PR (`synchronize` / `ready_for_review`) or on manual `workflow_dispatch`, and republishes `factory/gate` for the new commit. Bot-created PR `opened` events are deliberately not used because GitHub parks those workflow runs for approval (`action_required`). For `factory/impl/*` PRs the check requires the issue to be at `factory:review` and reruns tests/lint/OpenSpec validation; it does not rerun the AI Verifier after a human push.
- If you later create a GitHub App, its installation token will trigger normal `pull_request` workflows and you can drop the manual status publication if desired.

## Safety and scope guardrails

- **Untrusted input is gated at intake:** issue forms do not auto-label or trigger workflows. A maintainer must review the issue and apply `factory:intake`; all role workflows also require the event sender to be the repository owner or in `FACTORY_APPROVERS`. `/factory ...` commands additionally require `OWNER`/`MEMBER`/`COLLABORATOR`.
- **Only the approved spec drives implementation:** Clarifier and Planner read issue text, but Planner can only write an OpenSpec change inside the Spec PR that a human must review and merge. Builder no longer receives the raw issue thread; it implements only the human-approved OpenSpec artifacts. Verifier and Archivist also work from change artifacts, not issue comments.
- Every agent write is checked by `scripts/factory/check_scope.py` before commit:
  - Planner may only write inside `openspec/changes/<change-id>/`.
  - Builder may not touch `.github/`, `.opencode/`, `.agents/`, `scripts/factory/`, `openspec/specs/`, `openspec/config.yaml`, or other changes.
  - Archivist may only touch `openspec/specs/` and archived/current change paths.
- The GitHub token is only passed to wrapper steps, not to OpenCode; the child agent environment is allowlisted to runtime basics plus `OPENCODE_API_KEY`. The model key is still present in the agent process, so treat approved issues and merged specs as trusted-but-reviewed input; keep the repo private if arbitrary public input could ever reach a shell-enabled role.
- Branch protection and human approvals are the merge gate. Agents can open branches/PRs, comment, and label, but cannot push to `main` or approve/merge.
- The Verifier is a fresh session and deterministic checks (`npm test`, `npm run lint`, `openspec validate --strict`, and task-completion checks) are run outside the agent as well.
- Builder/Verifier attempts are capped at 3; failures set `factory:blocked` for human inspection.

## Repo layout

```text
.github/
  ISSUE_TEMPLATE/          # feature.yml, bug.yml, config.yml
  workflows/               # factory role workflows + PR gate
.opencode/agents/          # factory-clarifier, planner, builder, verifier, reviewer, archivist
.agents/skills/            # OpenSpec 2.x skills (project-scoped)
openspec/
  config.yaml
  specs/todos/spec.md      # baseline todo capability
  changes/                 # active changes and archive/
scripts/factory/
  build_prompt.py          # role context + instructions from GitHub
  check_scope.py           # per-role changed-file allowlist
  set_state.py             # exclusive factory state labels
  post_comment.py          # truncated issue/PR comments
  post_status.py           # factory/gate commit status
  build_loop.py            # Builder/Verifier loop, task checks, PR and gate publishing
  setup-repo.sh            # labels + optional main branch protection
index.html, app.js, todo-store.js, styles.css, tests/
package.json
```

## Blumen für Katia

Am Morgen öffnet sich die Blüte sacht,
von Sonnenstrahlen zart und mild geweckt.
Sie trägt die Farben, die der Frühling macht,
und hat dein Lächeln längst in sich entdeckt.

So wie die Blume ihre Schönheit teilt,
mit jedem Hauch des Windes, still und frei,
ist meine Liebe, Katia, dir geweiht,
und blüht für dich in jedem Jahr aufs Neu'
