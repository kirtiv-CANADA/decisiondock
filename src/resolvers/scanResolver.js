// src/resolvers/scanResolver.js
// MODULE 1: STUBS returning mock data.
// MODULE 2: replace the inside of these functions with the real scan.
// Keep the function names and the return shape (ok(...)) unchanged.

import { ok } from '../shared/schema.js';
import { mockFindings, mockDecisions } from '../shared/mockData.js';

export const runScan = async () => ok(mockFindings);

export const getFindings = async () => ok(mockFindings);

export const getDecisions = async () => ok(mockDecisions);
