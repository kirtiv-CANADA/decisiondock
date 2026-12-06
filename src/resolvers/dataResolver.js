// src/resolvers/dataResolver.js
// REAL in Module 1. Returns live Jira issues and Confluence pages.

import { ok, fail } from '../shared/schema.js';
import { fetchIssues, fetchPages } from '../services/atlassianClient.js';

export const getIssues = async () => {
  try {
    return ok(await fetchIssues());
  } catch (e) {
    return fail(e);
  }
};

export const getPages = async () => {
  try {
    return ok(await fetchPages());
  } catch (e) {
    return fail(e);
  }
};
