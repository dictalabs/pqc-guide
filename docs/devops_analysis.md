# DevOps Analysis

DevOps Analysis scans your source code for cryptographic problems: weak or deprecated crypto libraries, insecure functions such as MD5 or DES, hard-coded keys and secrets, and predictable initialisation vectors. Connect a GitHub or GitLab repository once, then scan it on demand, on a schedule, or automatically on every pull request.

## Accessing DevOps Analysis

From the sidebar, select **DevOps Analysis**.

- **Required permissions:** `devops.view` to see repositories and results, `devops.add_repo` to connect and remove repositories, `devops.repo_scan` to run scans.
- For **private** repositories: a personal access token with read access to the repository.

![DevOps Analysis](assets/img/user-guide/devops.png)

The page has three parts:

| Part | Purpose |
|---|---|
| **Repositories (n)** | Every connected repository as a card. Select a card to show its results. |
| **Repo Issues / PR Issues** | Findings for the selected repository's branch, or for its pull requests. |
| **Detection Summary**, **Languages & Libraries**, **PQC Code Readiness** | Totals by category and language, and the repository score. |

## Connect a repository

1. Select **Add Repository**. The **Connect New Repository** dialog opens.

    ![Connect New Repository dialog](assets/img/user-guide/devops--add-repo.png)

2. Select the **Provider** — **GitHub** or **GitLab**.
3. Select the **Repository Type**:
    - **Public** — anyone can read the repository; no token is needed.
    - **Private** — a **Personal Access Token** field appears.
4. Enter the **Repository URL**, for example `https://github.com/org/project.git`. The URL must belong to the selected provider; otherwise you see *For GitHub provider, URL must be a GitHub repository URL.*
5. For a private repository, enter the **Personal Access Token**.

    ![Private repository with access token](assets/img/user-guide/devops--add-repo-private.png)

6. Select **Validate Repository**. The platform checks that it can reach the repository and loads its branches. If validation fails, check the URL and token and try again.
7. Select the **Branch** to scan. The first branch returned by the provider is pre-selected — change it if needed.
8. Optional — under **Scan Triggers**, configure automation:

    | Option | What it does |
    |---|---|
    | **PR-triggered scans on pull requests** | The platform registers a webhook on the repository and scans every new pull request; findings appear under **PR Issues**, so problems are caught before they are merged. |
    | **Enable scheduled scans** | Re-scans the branch automatically. Choose a **Frequency** — **daily**, **weekly** (pick a day) or **monthly** (pick a date) — and a time (`HH:MM`). |

9. Select **Add Repository**. The repository appears in the list. Select it and use **Run Scan** to start the first scan.

    If PR-triggered scans are enabled, the confirmation tells you whether the webhook was created. If the platform could not create it (for example the token lacks permission), the message shows a **Payload URL** — ask a repository maintainer to add a webhook with that URL manually.

!!! warning "Use least-privilege tokens"
    Give the token read-only scope for the repositories you connect. The token is stored by the platform and reused for scheduled and PR scans; when it expires, those scans fail until you reconnect the repository with a new token.

### Creating an access token

=== "GitHub"

    1. In GitHub, open **Settings → Developer settings → Personal access tokens → Fine-grained tokens**.
    2. Select **Generate new token**, choose the repository, and grant **Contents: Read-only**. For PR-triggered scans also grant **Pull requests: Read-only** and **Webhooks: Read and write**, so the platform can register its webhook.
    3. Copy the token and paste it into **Personal Access Token**.

=== "GitLab"

    1. In GitLab, open **User settings → Access tokens** (or the project's **Settings → Access tokens**).
    2. Create a token with the **read_repository** scope. For PR-triggered scans use the **api** scope, which also allows the platform to register its webhook.
    3. Copy the token and paste it into **Personal Access Token**.

## Repository cards

Each card shows:

| Item | Meaning |
|---|---|
| **Name** and **branch** | For example `open-quantum-safe/liboqs` on branch `main`. |
| **Public / Private** | Repository visibility. |
| **Status** | `Queued`, `Scanning` (with a progress bar), `Completed` or `Failed`. |
| **Last scan** | Date and time (UTC) of the most recent scan. |
| **URL** | Link to the repository. |
| **Scheduled** / **Scan on PR** | Green tick when enabled, red cross when disabled. |
| **Remove** | Disconnects the repository after confirmation (*Are you sure you want to delete this repo?*). Its results are removed too. |

## Run a scan

1. Select the repository card.
2. Select **Run Scan**. Progress is shown on the card; you can leave the page while it runs.
3. When the status is **Completed**, review the results below.

## Review issues

### Repo Issues

Findings for the selected branch. Use the **All Severities** filter to show only **High**, **Medium** or **Low** findings, and **Items per page** to page through long lists.

Each issue shows:

- **Title** — what was found, for example *GitHub Actions step uses a mutable tag or branch reference*.
- **Path** and **Line Number** — exactly where in the code.
- **Language** — for example `typescript`, `python`, `github-actions`.
- **Severity** — `high`, `medium` or `low`.

### PR Issues

Findings per pull request when PR-triggered scans are enabled. **Total Pull Requests (n)** shows how many PRs were scanned. If none exist yet you see *No PR available. Create a pull request to see your PR Details.*

## Detection Summary

Totals by category — use it to see what kind of problem dominates:

| Category | What it finds | Typical fix |
|---|---|---|
| **Crypto Imports** | Weak or deprecated cryptographic libraries. | Move to maintained libraries with PQC support. |
| **Weak Functions** | MD5, DES, SHA-1 and similar. | Replace with SHA-256/SHA-3 and AES-GCM. |
| **Hardcoded Keys** | Secrets and keys committed to source code. | Move to a secrets manager and rotate the exposed secret. |
| **Non-Random IVs** | Static or predictable initialisation vectors. | Generate a fresh random IV / nonce per message. |
| **Command Injection** | Unsanitised system command execution. | Validate input and avoid shell execution. |

**Languages & Libraries (n)** shows the number of issues per language, and **PQC Code Readiness** shows the repository's PQC Readiness Score out of 10 with a short verdict, for example *Good - no urgent action needed*.

!!! tip "Many “Hardcoded Keys” in test data?"
    Test fixtures and sample files often contain example keys. Review the paths: findings in test data can usually be accepted, but any real secret must be rotated, because it remains in the Git history.

## Open the full report

Select **See Details** to open **Scan Report Details** for the repository.

![Repository scan report](assets/img/user-guide/devops--details.png)

Each finding in **Overall Result (n)** includes:

| Field | Meaning |
|---|---|
| **Rule ID** | The detection rule, for example `yaml.github-actions.security.github-actions-mutable-action-tag`. |
| **File** and **Start / End** | File path, line, column and offset of the finding. |
| **Severity** | `ERROR`, `WARNING` or `INFO`. |
| **Description** | What is wrong and how to fix it, often with an example. |
| **Category**, **Confidence**, **Likelihood**, **Impact** | How certain and how serious the finding is. |
| **CWE** / **OWASP** | References to the standard weakness classes, for example *CWE-353* or *A08:2021*. |
| **References** | Links to vendor guidance. |

Select **Export Report** to download it. See [Reports & Exports](reports.md).
