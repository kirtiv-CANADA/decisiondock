// src/services/evidenceService.js
// Builds the "proof" behind one finding:
//   the finding + its decision + the Confluence page it came from
//   + the Jira issues involved.
// Returns an Evidence object (see shared/schema.js).

import { createEvidence } from '../shared/schema.js';
import { fetchPage, fetchIssuesByKeys } from './atlassianClient.js';
import { excerpt } from './textUtils.js';
import * as storage from './storage.js';

/** The few lines of the page that belong to this decision. */
function decisionExcerpt(body, title) {
  const lines = String(body || '').split('\n');
  const start = lines.findIndex((l) => /^\s*decision\s*:/i.test(l) && l.includes(title));
  if (start === -1) return excerpt(body, 400);

  const block = [lines[start]];
  for (let i = start + 1; i < lines.length && block.length < 8; i++) {
    if (/^\s*decision\s*:/i.test(lines[i])) break; // next decision starts
    block.push(lines[i]);
  }
  return block.join('\n').trim();
}

export async function buildEvidence(findingId) {
  const findings = await storage.getFindings();
  const finding = findings.find((f) => f.id === findingId);
  if (!finding) throw new Error('Finding not found. Run a scan and try again.');

  const decisions = await storage.getDecisions();
  const decision = decisions.find((d) => d.id === finding.decisionId) || null;

  // Source page: if Confluence cannot be reached, still return what we know.
  let page = {
    title: decision?.title || finding.title,
    url: decision?.sourceUrl || '',
    excerpt: '',
  };
  if (finding.pageId) {
    try {
      const full = await fetchPage(finding.pageId);
      page = {
        title: full.title || page.title,
        url: full.url || page.url,
        excerpt: decisionExcerpt(full.body, decision?.title || finding.title),
      };
    } catch (e) {
      // keep the fallback page above
    }
  }

  // Jira issues behind the finding.
  let issues = [];
  if (finding.issueKeys.length) {
    try {
      issues = await fetchIssuesByKeys(finding.issueKeys);
      issues = issues.map((i) => ({ ...i, description: excerpt(i.description, 250) }));
    } catch (e) {
      issues = [];
    }
    // keep keys that Jira did not return (deleted, or no permission)
    const found = new Set(issues.map((i) => i.key));
    for (const key of finding.issueKeys) {
      if (!found.has(key)) issues.push({ key, summary: '', status: '', assignee: null, url: '', description: '' });
    }
  }

  return createEvidence({ finding, decision, page, issues });
}
