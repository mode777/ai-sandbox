# ai-sandbox

PoC for running OpenCode from GitHub Actions with an OpenCode Go subscription.

When an issue is opened, the workflow:

1. Checks out this repository on `ubuntu-latest`.
2. Sends the issue title and body to OpenCode CLI using `opencode-go/deepseek-v4.1-flash`.
3. Commits and pushes any file changes to the default branch.
4. Comments the agent's result on the issue, including the pushed commit SHA.
5. Closes the issue when the run and push succeed. If either fails, the workflow comments the error, leaves the issue open, and fails the run.

## Required secret

Add a repository Actions secret named `OPENCODE_API_KEY` containing your OpenCode Go API key:

**Settings → Secrets and variables → Actions → New repository secret**

Or with GitHub CLI:

```bash
gh secret set OPENCODE_API_KEY --repo mode777/ai-sandbox
```

The workflow is in `.github/workflows/opencode-issue.yml`.

## Status

The first end-to-end issue workflow test was successful.

## Blumen für Katia

Am Morgen öffnet sich die Blüte sacht,
von Sonnenstrahlen zart und mild geweckt.
Sie trägt die Farben, die der Frühling macht,
und hat dein Lächeln längst in sich entdeckt.

So wie die Blume ihre Schönheit teilt,
mit jedem Hauch des Windes, still und frei,
ist meine Liebe, Katia, dir geweiht,
und blüht für dich in jedem Jahr aufs Neu'
