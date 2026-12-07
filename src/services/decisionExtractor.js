// src/services/decisionExtractor.js
// Reads Confluence pages (plain text) and returns Decision[].
//
// A decision page uses this template, ONE item per line:
//   Decision: Use PostgreSQL
//   Status: Approved
//   Category: technology
//   Technology: PostgreSQL
//   Owner: Kirti
//
// One page may contain several decisions: every "Decision:" line
// starts a new one. Pages without a "Decision:" line are ignored.

import { createDecision } from '../shared/schema.js';
import { DECISION_STATUS } from '../shared/constants.js';
import { canonicalFromText } from './normalizer.js';

const LINE = /^\s*([A-Za-z ]{2,20}?)\s*:\s*(.*)$/;
const KNOWN_KEYS = new Set(['decision', 'status', 'category', 'technology', 'owner']);
const EMPTY_OWNER = new Set(['', 'none', 'n/a', 'na', 'tbd', 'unassigned', '-', 'nobody']);
const APPROVED_WORDS = new Set(['approved', 'accepted', 'decided', 'final']);

function parseBlocks(body) {
  const blocks = [];
  let current = null;
  for (const line of String(body || '').split('\n')) {
    const m = line.match(LINE);
    if (!m) continue;
    const key = m[1].trim().toLowerCase();
    const value = m[2].trim();
    if (!KNOWN_KEYS.has(key)) continue;
    if (key === 'decision') {
      current = { title: value };
      blocks.push(current);
    } else if (current) {
      current[key] = value;
    }
  }
  return blocks.filter((b) => b.title);
}

/** Page[] -> Decision[] */
export function extractDecisions(pages) {
  const decisions = [];
  for (const page of pages || []) {
    parseBlocks(page.body).forEach((block, index) => {
      const owner = (block.owner || '').trim();
      const status = APPROVED_WORDS.has((block.status || '').trim().toLowerCase())
        ? DECISION_STATUS.APPROVED
        : DECISION_STATUS.PROPOSED;

      decisions.push(
        createDecision({
          id: `dec-${page.id}-${index}`, // stable between scans
          title: block.title,
          category: (block.category || '').trim().toLowerCase(),
          value: canonicalFromText(block.technology || block.title),
          status,
          owner: EMPTY_OWNER.has(owner.toLowerCase()) ? null : owner,
          sourcePageId: page.id,
          sourceUrl: page.url,
          linkedIssueKeys: [],
        })
      );
    });
  }
  return decisions;
}
