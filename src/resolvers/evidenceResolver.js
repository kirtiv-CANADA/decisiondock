// src/resolvers/evidenceResolver.js
// MODULE 1: STUBS returning mock data.
// MODULE 3: replace the inside with the real evidence logic.
// Keep the function names and the return shape unchanged.

import { ok } from '../shared/schema.js';
import { mockEvidence, mockHistory } from '../shared/mockData.js';

export const getEvidence = async (req) => {
  const findingId = req?.payload?.findingId;
  return ok(mockEvidence(findingId));
};

export const getHistory = async () => ok(mockHistory);
