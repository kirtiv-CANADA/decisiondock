// src/resolvers/evidenceResolver.js
// REAL in Module 3 (was a stub in Module 1).
// Same function names and the same { ok, data } / { ok, error } format.

import { ok, fail } from '../shared/schema.js';
import { buildEvidence } from '../services/evidenceService.js';
import * as storage from '../services/storage.js';

// payload: { findingId }
export const getEvidence = async (req) => {
  try {
    const findingId = req?.payload?.findingId;
    if (!findingId) return fail('findingId is required');
    return ok(await buildEvidence(findingId));
  } catch (e) {
    return fail(e);
  }
};

// newest entry first
export const getHistory = async () => {
  try {
    return ok(await storage.getHistory());
  } catch (e) {
    return fail(e);
  }
};
