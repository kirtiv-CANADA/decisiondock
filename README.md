# DecisionDock

**Your team's decisions, connected to the work that depends on them.**

DecisionDock is an Atlassian Forge app that connects documented Confluence decisions with Jira implementation work. It detects conflicts, missing ownership, forgotten decisions, and aligned work — helping teams spot decision drift before it becomes a delivery problem.

Built for **Atlassian Codegeist 2026** — category: **Apps for Business Teams**.

## What it does

| Finding | Meaning |
|---|---|
| **Conflict** | A Jira issue mentions a competing technology against an approved decision. |
| **Missing owner** | An approved decision has no assigned DecisionDock owner. |
| **Forgotten decision** | An approved decision has no linked Jira implementation work. |
| **Aligned** | Jira work matches an approved decision. |

Every finding includes supporting evidence. Teams can assign a DecisionDock owner, link a Jira issue, and mark findings as reviewed. Actions and scans are recorded in Recent Activity.

## Key features

- **Decision monitoring:** Extract approved decisions from Confluence pages.
- **Jira integration:** Compare decisions with Jira issues.
- **Evidence explorer:** Inspect the decision, source page, and related Jira issues behind findings.
- **Reports:** Filter Jira work by project, status, priority, assignee, labels, or custom JQL.
- **Automation:** Generate rule-based owner suggestions and optional Jira comment suggestions. Nothing is applied until a user chooses Apply.
- **Change tracking:** Receive Jira issue and Confluence page update events and view changes since the last scan.
- **CSV audit export:** Export findings, decisions, evidence, history, and automation logs.

## How it works

1. Add decisions to Confluence pages using the supported format:

   ```text
   Decision: Use PostgreSQL
   Status: Approved
   Category: technology
   Technology: PostgreSQL
   Owner: Team Name
   ```

2. Open DecisionDock from Jira's Apps menu.
3. Run a scan.
4. Review findings and supporting evidence.
5. Assign owners, link Jira issues, or mark findings as reviewed.
6. Use Reports, Automation, and Export to support ongoing decision governance.

The decision comparison engine is rule-based and transparent. It normalizes known technology names and groups them into categories such as databases, authentication, API documentation, frontend, cache, and cloud.

## Architecture

```text
Frontend (React + Vite + Tailwind)
  static/dashboard/
       |
       v
  api/bridge.js
       |
       v
Forge resolvers
  src/resolvers/
       |
       v
Business services
  src/services/
       |
       v
Shared contracts
  src/shared/
       |
       v
Forge Storage + Jira/Confluence REST APIs
```

Architecture rules:

- The frontend communicates with the backend only through `static/dashboard/src/api/bridge.js`.
- Imports flow in one direction: resolvers → services → shared.
- Resolvers return `{ ok: true, data }` or `{ ok: false, error }`.
- Forge Storage is accessed through the storage service.
- Jira and Confluence access respects the permissions of the signed-in user.

## Technology

- Atlassian Forge (Custom UI)
- Jira and Confluence REST APIs
- Forge Key-Value Store
- Forge event triggers
- React, Vite, and Tailwind CSS
- JavaScript

**Budget:** Designed to run without paid AI APIs, external hosting, or an external database.

## Development setup

### Requirements

- Node.js (LTS)
- Atlassian developer site
- Forge CLI
- Git

### One-time setup

1. Install the Forge CLI:

   ```bash
   npm install -g @forge/cli
   ```

2. Log in:

   ```bash
   forge login
   ```

3. If creating your own app instance, run `forge create` in a temporary folder and copy its generated `app.id` into this project's `manifest.yml`.
4. Install backend dependencies from the project root:

   ```bash
   npm install
   ```

5. Build the frontend:

   ```bash
   npm run build:ui
   ```

6. Deploy:

   ```bash
   forge deploy
   ```

7. Install the app on your Jira and Confluence development site:

   ```bash
   forge install
   ```

8. Open Jira → Apps → DecisionDock.

### After changes

- Backend changes (`src/`): run `forge deploy`.
- Frontend changes (`static/dashboard/`): run `npm run build:ui`, then `forge deploy`.
- Permission scope changes (`manifest.yml`): deploy and upgrade the installation using `forge install --upgrade`.

## Permissions

The app uses these Forge scopes:

- `read:jira-work`
- `write:jira-work`
- `read:page:confluence`
- `read:space:confluence`
- `read:confluence-content.summary`
- `storage:app`

## Current limitations

- Decision matching is rule-based, not AI-powered semantic reasoning.
- Technology recognition is limited to entries supported by the normalizer.
- Scans read up to 100 Jira issues and up to 600 Confluence pages per scan.
- Decisions must follow the supported text format.
- Only approved decisions generate findings.
- Assigning an owner and linking an issue update DecisionDock records; they do not change the Jira assignee or create a native Jira issue link.
- Event triggers record changes; they do not automatically run a full scan.
- Jira Data Center does not run this Forge app. See the Data Center guide for an equivalent integration approach.

## Documentation

- `docs/JIRA_ADMIN_SETUP.md` — Jira administrator setup.
- `docs/JIRA_DATA_CENTER_GUIDE.md` — equivalent approach for Jira Data Center.
- `docs/MODULE_5_DEMO.md` — demo walkthrough.

## License

MIT
