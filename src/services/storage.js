// src/services/storage.js
// The ONLY file that touches Forge storage (Key-Value Store).
// Needs:  npm install @forge/kvs@latest   and the "storage:app" scope
// (already in manifest.yml).
//
// Keys: decisions, findings, history, overrides

import { kvs } from '@forge/kvs';
import { createHistoryEntry } from '../shared/schema.js';

const KEYS = {
  decisions: 'decisions',
  findings: 'findings',
  history: 'history',
  overrides: 'overrides',
};
const HISTORY_LIMIT = 100;

async function readList(key) {
  const value = await kvs.get(key);
  return Array.isArray(value) ? value : [];
}

// ---------------- decisions ----------------

export const getDecisions = () => readList(KEYS.decisions);

/** Save the latest scan's decisions; keeps the original createdAt. */
export async function saveDecisions(decisions) {
  const old = new Map((await getDecisions()).map((d) => [d.id, d]));
  const now = new Date().toISOString();
  const merged = decisions.map((d) => ({
    ...d,
    createdAt: old.get(d.id)?.createdAt || d.createdAt,
    updatedAt: now,
  }));
  await kvs.set(KEYS.decisions, merged);
  return merged;
}

export async function updateDecision(id, patch) {
  const all = await getDecisions();
  const index = all.findIndex((d) => d.id === id);
  if (index === -1) throw new Error(`Decision not found: ${id}`);
  all[index] = { ...all[index], ...patch, updatedAt: new Date().toISOString() };
  await kvs.set(KEYS.decisions, all);
  return all[index];
}

// ---------------- findings ----------------

export const getFindings = () => readList(KEYS.findings);

/** Save the latest scan's findings; keeps "reviewed" if nothing changed. */
export async function saveFindings(findings) {
  const old = new Map((await getFindings()).map((f) => [f.id, f]));
  const merged = findings.map((f) => {
    const before = old.get(f.id);
    return {
      ...f,
      createdAt: before?.createdAt || f.createdAt,
      reviewed: before && before.reason === f.reason ? before.reviewed : false,
    };
  });
  await kvs.set(KEYS.findings, merged);
  return merged;
}

export async function updateFinding(id, patch) {
  const all = await getFindings();
  const index = all.findIndex((f) => f.id === id);
  if (index === -1) throw new Error(`Finding not found: ${id}`);
  all[index] = { ...all[index], ...patch };
  await kvs.set(KEYS.findings, all);
  return all[index];
}

// ---------------- history ----------------

/** Newest first. */
export const getHistory = () => readList(KEYS.history);

export async function addHistory(action, findingId = '', detail = '') {
  const entry = createHistoryEntry({
    id: `hist-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    action,
    findingId,
    detail,
  });
  const list = await getHistory();
  await kvs.set(KEYS.history, [entry, ...list].slice(0, HISTORY_LIMIT));
  return entry;
}

// ---------------- overrides (used by actions in Module 4) ----------------
// { owners: { decisionId: "Name" }, links: { decisionId: ["PROJ-1"] } }

export async function getOverrides() {
  const value = await kvs.get(KEYS.overrides);
  return { owners: {}, links: {}, ...(value && typeof value === 'object' ? value : {}) };
}

export async function saveOverrides(overrides) {
  await kvs.set(KEYS.overrides, overrides);
  return overrides;
}
