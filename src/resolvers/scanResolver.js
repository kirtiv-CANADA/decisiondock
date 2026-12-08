// src/resolvers/scanResolver.js
// REAL in Module 2 (was a stub in Module 1).
// Same function names and same return shapes as before.
//
// runScan:      Jira + Confluence -> decisions -> findings -> saved
// getFindings:  last saved findings
// getDecisions: last saved decisions

import { ok, fail } from '../shared/schema.js';
import { HISTORY_ACTIONS } from '../shared/constants.js';
import { fetchIssues, fetchAllPages } from '../services/atlassianClient.js';
import { extractDecisions } from '../services/decisionExtractor.js';
import { analyze } from '../services/conflictEngine.js';
import * as storage from '../services/storage.js';

export const runScan = async () => {
  try {
    const [issues, pages] = await Promise.all([fetchIssues(100), fetchAllPages(15, 100)]);

    const extracted = extractDecisions(pages);
    const overrides = await storage.getOverrides();
    const { decisions, findings } = analyze(extracted, issues, overrides);

    await storage.saveDecisions(decisions);
    const savedFindings = await storage.saveFindings(findings);

    await storage.addHistory(
      HISTORY_ACTIONS.SCAN_RUN,
      '',
      `Scanned ${issues.length} issues and ${pages.length} pages: ` +
        `${decisions.length} decisions, ${savedFindings.length} findings.`
    );

    return ok(savedFindings);
  } catch (e) {
    return fail(e);
  }
};

export const getFindings = async () => {
  try {
    return ok(await storage.getFindings());
  } catch (e) {
    return fail(e);
  }
};

export const getDecisions = async () => {
  try {
    return ok(await storage.getDecisions());
  } catch (e) {
    return fail(e);
  }
};