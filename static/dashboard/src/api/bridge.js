// src/api/bridge.js
// The ONLY file that talks to the backend.
// All 10 backend functions have a wrapper here.
// Created in Module 1 and NEVER edited again.
//
// Every wrapper returns the `data` part of the backend response,
// or throws an Error with the backend's message if ok === false.

import { invoke } from '@forge/bridge';

async function call(name, payload) {
  const response = await invoke(name, payload);
  if (!response || response.ok === false) {
    throw new Error(response?.error || `${name} failed`);
  }
  return response.data;
}

// Data
export const getIssues = () => call('getIssues');
export const getPages = () => call('getPages');

// Scan
export const runScan = () => call('runScan');
export const getFindings = () => call('getFindings');
export const getDecisions = () => call('getDecisions');

// Evidence
export const getEvidence = (findingId) => call('getEvidence', { findingId });
export const getHistory = () => call('getHistory');

// Actions
export const assignOwner = (decisionId, owner) => call('assignOwner', { decisionId, owner });
export const markReviewed = (findingId) => call('markReviewed', { findingId });
export const linkIssue = (decisionId, issueKey) => call('linkIssue', { decisionId, issueKey });
