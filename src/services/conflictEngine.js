// src/services/conflictEngine.js
// Compares Decision[] with Issue[] and returns Finding[].
// Pure logic: no API calls, no storage. Easy to test.
//
// Rules, for every APPROVED decision:
//   CONFLICT       an issue mentions a competing technology from the same
//                  group (e.g. decision PostgreSQL, issue says MongoDB)
//                  and does not mention the decided one.
//   MISSING_OWNER  the decision has no owner.
//   FORGOTTEN      no issue mentions the decision (and no conflict).
//   ALIGNED        at least one issue mentions the decision, no conflict.
//
// Proposed (not yet approved) decisions are tracked but get no findings.

import { createFinding } from '../shared/schema.js';
import { FINDING_TYPES, DECISION_STATUS } from '../shared/constants.js';
import { findTerms, groupOf, labelOf, mentions } from './normalizer.js';

const issueText = (issue) =>
  `${issue.summary}\n${issue.description}\n${(issue.labels || []).join(' ')}`;

const makeFinding = (decision, type, reason, issueKeys) =>
  createFinding({
    id: `find-${decision.id}-${type}`, // stable between scans
    type,
    decisionId: decision.id,
    title: decision.title,
    reason,
    issueKeys,
    pageId: decision.sourcePageId,
  });

/**
 * @param {Decision[]} decisions
 * @param {Issue[]} issues
 * @param {{owners?: Object, links?: Object}} overrides  set by user actions
 *        (Module 4): owners[decisionId] = name, links[decisionId] = [issueKey]
 * @returns {{decisions: Decision[], findings: Finding[]}}
 */
export function analyze(decisions, issues, overrides = {}) {
  const owners = overrides.owners || {};
  const manualLinks = overrides.links || {};
  const outDecisions = [];
  const findings = [];

  for (const base of decisions) {
    const decision = { ...base, owner: owners[base.id] ?? base.owner };
    const group = groupOf(decision.value);
    const related = [];
    const conflicting = [];

    for (const issue of issues) {
      const text = issueText(issue);
      const linkedByUser = (manualLinks[decision.id] || []).includes(issue.key);

      if (mentions(text, decision.value) || linkedByUser) {
        related.push(issue);
        continue;
      }
      if (group) {
        const competing = findTerms(text).filter(
          (t) => t.group === group && t.canonical !== decision.value
        );
        if (competing.length) conflicting.push({ issue, competing });
      }
    }

    decision.linkedIssueKeys = related.map((i) => i.key);
    outDecisions.push(decision);

    if (decision.status !== DECISION_STATUS.APPROVED) continue;

    const decided = labelOf(decision.value);

    if (conflicting.length) {
      const names = [...new Set(conflicting.flatMap((c) => c.competing.map((t) => t.label)))];
      const keys = conflicting.map((c) => c.issue.key);
      findings.push(
        makeFinding(
          decision,
          FINDING_TYPES.CONFLICT,
          `Document says ${decided}. ${keys.join(', ')} ${keys.length > 1 ? 'reference' : 'references'} ${names.join(', ')}.`,
          keys
        )
      );
    }

    if (!decision.owner) {
      findings.push(
        makeFinding(
          decision,
          FINDING_TYPES.MISSING_OWNER,
          `"${decision.title}" was approved, but no owner is assigned.`,
          related.map((i) => i.key)
        )
      );
    }

    if (!related.length && !conflicting.length) {
      findings.push(
        makeFinding(
          decision,
          FINDING_TYPES.FORGOTTEN,
          `No Jira issue mentions ${decided}. The decision has no linked implementation task.`,
          []
        )
      );
    }

    if (related.length && !conflicting.length) {
      const keys = related.map((i) => i.key);
      findings.push(
        makeFinding(
          decision,
          FINDING_TYPES.ALIGNED,
          `${keys.join(', ')} ${keys.length > 1 ? 'are' : 'is'} consistent with the decision to use ${decided}.`,
          keys
        )
      );
    }
  }

  return { decisions: outDecisions, findings };
}
