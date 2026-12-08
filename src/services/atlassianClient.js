// src/services/atlassianClient.js
// The ONLY file that talks to the Jira and Confluence REST APIs.
// It returns data already shaped as Issue / Page (see shared/schema.js).
//
// Calls run as the logged-in user (asUser), so people only see
// what they are allowed to see.

import api, { route } from '@forge/api';
import { createIssue, createPage } from '../shared/schema.js';
import { adfToText, storageToText, cleanText } from './textUtils.js';

async function readJson(response, label) {
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`${label} failed (${response.status}): ${body.slice(0, 200)}`);
  }
  return response.json();
}

// ------------------------------------------------------------------
// JIRA
// ------------------------------------------------------------------

/** Fetch Jira issues (up to `limit`) as Issue[]. */
export async function fetchIssues(limit = 100) {
  // Jira needs a bounded query, so we filter on a very wide date range.
  const jql = 'created >= -3650d ORDER BY created DESC';

  const response = await api
    .asUser()
    .requestJira(
      route`/rest/api/3/search/jql?jql=${jql}&maxResults=${limit}&fields=summary,description,status,assignee,labels`
    );
  const data = await readJson(response, 'Jira search');

  return (data.issues || []).map((raw) => {
    const f = raw.fields || {};
    const siteOrigin = new URL(raw.self).origin;
    return createIssue({
      id: raw.id,
      key: raw.key,
      summary: f.summary || '',
      description: cleanText(adfToText(f.description)),
      status: f.status?.name || '',
      assignee: f.assignee?.displayName || null,
      url: `${siteOrigin}/browse/${raw.key}`,
      labels: f.labels || [],
    });
  });
}

/** Add a plain-text comment to an issue. (Used later, in Module 4.) */
export async function addIssueComment(issueKey, text) {
  const body = {
    body: {
      type: 'doc',
      version: 1,
      content: [{ type: 'paragraph', content: [{ type: 'text', text }] }],
    },
  };
  const response = await api
    .asUser()
    .requestJira(route`/rest/api/3/issue/${issueKey}/comment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
  return readJson(response, 'Add comment');
}

// ------------------------------------------------------------------
// CONFLUENCE
// ------------------------------------------------------------------

/** Map of spaceId -> spaceKey, so pages can show a readable space key. */
async function fetchSpaceKeys() {
  try {
    const response = await api
      .asUser()
      .requestConfluence(route`/wiki/api/v2/spaces?limit=250`);
    const data = await readJson(response, 'Confluence spaces');
    const map = {};
    for (const s of data.results || []) map[s.id] = s.key;
    return map;
  } catch (e) {
    return {}; // not critical: we fall back to the space id
  }
}

/** Fetch Confluence pages (up to `limit`) as Page[], body as plain text. */
export async function fetchPages(limit = 100) {
  const [response, spaceKeys] = await Promise.all([
    api
      .asUser()
      .requestConfluence(
        route`/wiki/api/v2/pages?body-format=storage&status=current&limit=${limit}`
      ),
    fetchSpaceKeys(),
  ]);
  const data = await readJson(response, 'Confluence pages');
  const base = data._links?.base || '';

  return (data.results || []).map((raw) =>
    createPage({
      id: raw.id,
      title: raw.title || '',
      body: storageToText(raw.body?.storage?.value),
      url: raw._links?.webui ? `${base}${raw._links.webui}` : '',
      spaceKey: spaceKeys[raw.spaceId] || String(raw.spaceId || ''),
      lastUpdated: raw.version?.createdAt || '',
    })
  );
}

/** Fetch ONE page body as plain text (used later for evidence). */
export async function fetchPageBody(pageId) {
  const response = await api
    .asUser()
    .requestConfluence(route`/wiki/api/v2/pages/${pageId}?body-format=storage`);
  const data = await readJson(response, 'Confluence page');
  return storageToText(data.body?.storage?.value);
}

/**
 * (Added in Module 2) Fetch Confluence pages page-by-page (following the
 * cursor), so decision pages are not missed on sites with 100+ pages.
 * `maxRequests` x `limit` pages at most (default 3 x 100 = 300).
 */
export async function fetchAllPages(maxRequests = 3, limit = 100) {
  const spaceKeys = await fetchSpaceKeys();
  const pages = [];
  let cursor = null;

  for (let i = 0; i < maxRequests; i++) {
    const response = cursor
      ? await api
          .asUser()
          .requestConfluence(
            route`/wiki/api/v2/pages?body-format=storage&status=current&limit=${limit}&cursor=${cursor}`
          )
      : await api
          .asUser()
          .requestConfluence(
            route`/wiki/api/v2/pages?body-format=storage&status=current&limit=${limit}`
          );
    const data = await readJson(response, 'Confluence pages');
    const base = data._links?.base || '';

    for (const raw of data.results || []) {
      pages.push(
        createPage({
          id: raw.id,
          title: raw.title || '',
          body: storageToText(raw.body?.storage?.value),
          url: raw._links?.webui ? `${base}${raw._links.webui}` : '',
          spaceKey: spaceKeys[raw.spaceId] || String(raw.spaceId || ''),
          lastUpdated: raw.version?.createdAt || '',
        })
      );
    }

    const next = data._links?.next;
    if (!next) break;
    cursor = new URL(next, 'https://placeholder.invalid').searchParams.get('cursor');
    if (!cursor) break;
  }
  return pages;
}

/**
 * (Added in Module 3) Fetch ONE Confluence page as a Page (title, url, body).
 * Used by the Evidence Viewer.
 */
export async function fetchPage(pageId) {
  const response = await api
    .asUser()
    .requestConfluence(route`/wiki/api/v2/pages/${pageId}?body-format=storage`);
  const raw = await readJson(response, 'Confluence page');
  const base = raw._links?.base || '';
  return createPage({
    id: raw.id,
    title: raw.title || '',
    body: storageToText(raw.body?.storage?.value),
    url: raw._links?.webui ? `${base}${raw._links.webui}` : '',
    spaceKey: String(raw.spaceId || ''),
    lastUpdated: raw.version?.createdAt || '',
  });
}

/**
 * (Added in Module 3) Fetch specific Jira issues by key, as Issue[].
 * Used by the Evidence Viewer.
 */
export async function fetchIssuesByKeys(keys) {
  // only accept real issue keys (e.g. PROJ-45) before putting them in JQL
  const safe = [...new Set(keys || [])].filter((k) => /^[A-Za-z][A-Za-z0-9_]*-\d+$/.test(k));
  if (!safe.length) return [];
  const jql = `key in (${safe.join(',')})`;

  const response = await api
    .asUser()
    .requestJira(
      route`/rest/api/3/search/jql?jql=${jql}&maxResults=100&fields=summary,description,status,assignee,labels`
    );
  const data = await readJson(response, 'Jira search');

  return (data.issues || []).map((raw) => {
    const f = raw.fields || {};
    const siteOrigin = new URL(raw.self).origin;
    return createIssue({
      id: raw.id,
      key: raw.key,
      summary: f.summary || '',
      description: cleanText(adfToText(f.description)),
      status: f.status?.name || '',
      assignee: f.assignee?.displayName || null,
      url: `${siteOrigin}/browse/${raw.key}`,
      labels: f.labels || [],
    });
  });
}
