// src/shared/schema.js
// The 6 data shapes + the response helpers.
// Every file in the project builds data ONLY through these functions,
// so the shape never drifts. Do not rename any field.

// ---------- Response helpers (every resolver returns one of these) ----------
export const ok = (data) => ({ ok: true, data });
export const fail = (error) => ({
  ok: false,
  error: error instanceof Error ? error.message : String(error),
});

// ---------- Issue (from Jira) ----------
export const createIssue = (o = {}) => ({
  id: o.id ?? '',
  key: o.key ?? '',
  summary: o.summary ?? '',
  description: o.description ?? '', // plain text
  status: o.status ?? '',
  assignee: o.assignee ?? null, // display name or null
  url: o.url ?? '',
  labels: o.labels ?? [],
});

// ---------- Page (from Confluence) ----------
export const createPage = (o = {}) => ({
  id: o.id ?? '',
  title: o.title ?? '',
  body: o.body ?? '', // plain text
  url: o.url ?? '',
  spaceKey: o.spaceKey ?? '',
  lastUpdated: o.lastUpdated ?? '',
});

// ---------- Decision ----------
export const createDecision = (o = {}) => ({
  id: o.id ?? '',
  title: o.title ?? '',
  category: o.category ?? '',
  value: o.value ?? '', // normalized, e.g. "postgresql"
  status: o.status ?? 'proposed', // approved | proposed
  owner: o.owner ?? null,
  sourcePageId: o.sourcePageId ?? '',
  sourceUrl: o.sourceUrl ?? '',
  linkedIssueKeys: o.linkedIssueKeys ?? [],
  createdAt: o.createdAt ?? new Date().toISOString(),
  updatedAt: o.updatedAt ?? new Date().toISOString(),
});

// ---------- Finding ----------
export const createFinding = (o = {}) => ({
  id: o.id ?? '',
  type: o.type ?? '', // CONFLICT | MISSING_OWNER | FORGOTTEN | ALIGNED
  decisionId: o.decisionId ?? '',
  title: o.title ?? '',
  reason: o.reason ?? '',
  issueKeys: o.issueKeys ?? [],
  pageId: o.pageId ?? '',
  reviewed: o.reviewed ?? false,
  createdAt: o.createdAt ?? new Date().toISOString(),
});

// ---------- Evidence ----------
export const createEvidence = (o = {}) => ({
  finding: o.finding ?? null,
  decision: o.decision ?? null,
  page: o.page ?? null, // { title, url, excerpt }
  issues: o.issues ?? [], // Issue[]
});

// ---------- HistoryEntry ----------
export const createHistoryEntry = (o = {}) => ({
  id: o.id ?? '',
  at: o.at ?? new Date().toISOString(),
  action: o.action ?? '',
  findingId: o.findingId ?? '',
  detail: o.detail ?? '',
});
