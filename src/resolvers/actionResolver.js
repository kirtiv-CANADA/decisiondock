// src/resolvers/actionResolver.js
// MODULE 1: STUBS (they change nothing, just return success).
// MODULE 4: replace the inside with the real action logic.
// Keep the function names and the return shape unchanged.
//
// Payloads the frontend will send:
//   assignOwner  -> { decisionId, owner }
//   markReviewed -> { findingId }
//   linkIssue    -> { decisionId, issueKey }

import { ok } from '../shared/schema.js';
import { mockFindings, mockDecisions } from '../shared/mockData.js';

export const assignOwner = async (req) => {
  const { decisionId, owner } = req?.payload || {};
  const decision = mockDecisions.find((d) => d.id === decisionId) || mockDecisions[0];
  return ok({ ...decision, owner: owner || decision.owner });
};

export const markReviewed = async (req) => {
  const { findingId } = req?.payload || {};
  const finding = mockFindings.find((f) => f.id === findingId) || mockFindings[0];
  return ok({ ...finding, reviewed: true });
};

export const linkIssue = async (req) => {
  const { decisionId, issueKey } = req?.payload || {};
  const decision = mockDecisions.find((d) => d.id === decisionId) || mockDecisions[0];
  return ok({
    ...decision,
    linkedIssueKeys: [...decision.linkedIssueKeys, issueKey].filter(Boolean),
  });
};
