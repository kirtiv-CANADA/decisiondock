# DecisionDock

Your team's decisions, connected to the work that depends on them.
A Forge app that compares documented Confluence decisions with Jira work.

## Module 1 setup (one time)

1. Install Node.js (LTS) and the Forge CLI: `npm install -g @forge/cli`
2. `forge login`
3. Run `forge create` in a TEMP folder (name: decisiondock) to get a real app id.
   Copy the `app.id` value from its manifest.yml.
4. Copy all DecisionDock files into your project folder and paste your
   `app.id` into `manifest.yml`.
   Delete any sample folder that `forge create` made (for example `static/hello-world`).
5. In the project root: `npm install`
6. Build the UI: `npm run build:ui`
7. `forge deploy`
8. `forge install` (choose Jira, then your dev site)
9. Open Jira -> Apps -> DecisionDock.

## After any change

- Backend (`src/`) changed: `forge deploy`
- Frontend (`static/dashboard/`) changed: `npm run build:ui` then `forge deploy`
- `manifest.yml` scopes changed: `forge deploy` then `forge install --upgrade`

## Architecture rules

- Backend = `src/`, Frontend = `static/dashboard/`.
- Frontend talks to the backend ONLY through `src/api/bridge.js`.
- Imports go one way: resolvers -> services -> shared.
- Every resolver returns `{ ok: true, data }` or `{ ok: false, error }`.
