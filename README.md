# ai-sandbox

PoC for running OpenCode from GitHub Actions with an OpenCode Go subscription.

When an issue is opened, the workflow:

1. Checks out this repository on `ubuntu-latest`.
2. Sends the issue title and body to OpenCode CLI using `opencode-go/deepseek-v4.1-flash`.
3. Comments the agent's result on the issue.
4. Closes the issue when the run succeeds. If it fails, the workflow comments the error and leaves the issue open.

## Required secret

Add a repository Actions secret named `OPENCODE_API_KEY` containing your OpenCode Go API key:

**Settings → Secrets and variables → Actions → New repository secret**

Or with GitHub CLI:

```bash
gh secret set OPENCODE_API_KEY --repo mode777/ai-sandbox
```

The workflow is in `.github/workflows/opencode-issue.yml`.
