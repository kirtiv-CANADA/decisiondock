// src/shared/mockData.js
// Fake data used by the STUB resolvers until the real logic arrives.
// Built with the schema helpers, so the shapes are always correct.

import {
  createIssue,
  createPage,
  createDecision,
  createFinding,
  createEvidence,
  createHistoryEntry,
} from './schema.js';
import { FINDING_TYPES } from './constants.js';

export const mockPages = [
  createPage({
    id: 'page-1',
    title: 'Architecture Decision: Database',
    body: 'Decision: Use PostgreSQL\nStatus: Approved\nCategory: technology\nTechnology: PostgreSQL\nOwner: Kirti',
    url: 'https://example.atlassian.net/wiki/spaces/ARCH/pages/1',
    spaceKey: 'ARCH',
    lastUpdated: '2026-12-01T10:00:00.000Z',
  }),
];

export const mockIssues = [
  createIssue({
    id: '10001',
    key: 'PROJ-45',
    summary: 'Implement MongoDB database integration',
    description: 'Set up MongoDB for storing user data.',
    status: 'To Do',
    assignee: 'Dev One',
    url: 'https://example.atlassian.net/browse/PROJ-45',
    labels: ['backend'],
  }),
];

export const mockDecisions = [
  createDecision({
    id: 'dec-1',
    title: 'Use PostgreSQL',
    category: 'technology',
    value: 'postgresql',
    status: 'approved',
    owner: 'Kirti',
    sourcePageId: 'page-1',
    sourceUrl: mockPages[0].url,
    linkedIssueKeys: ['PROJ-45'],
  }),
  createDecision({
    id: 'dec-2',
    title: 'Use OAuth 2.0',
    category: 'security',
    value: 'oauth2',
    status: 'approved',
    owner: null,
    sourcePageId: 'page-2',
    sourceUrl: 'https://example.atlassian.net/wiki/spaces/ARCH/pages/2',
  }),
];

export const mockFindings = [
  createFinding({
    id: 'find-1',
    type: FINDING_TYPES.CONFLICT,
    decisionId: 'dec-1',
    title: 'Database architecture',
    reason: 'Document says PostgreSQL. A linked task references MongoDB.',
    issueKeys: ['PROJ-45'],
    pageId: 'page-1',
  }),
  createFinding({
    id: 'find-2',
    type: FINDING_TYPES.MISSING_OWNER,
    decisionId: 'dec-2',
    title: 'Authentication decision',
    reason: 'OAuth 2.0 was approved, but no implementation owner is assigned.',
    issueKeys: [],
    pageId: 'page-2',
  }),
];

export const mockHistory = [
  createHistoryEntry({
    id: 'hist-1',
    action: 'SCAN_RUN',
    findingId: '',
    detail: 'Sample scan (mock data).',
  }),
];

export const mockEvidence = (findingId) => {
  const finding = mockFindings.find((f) => f.id === findingId) || mockFindings[0];
  const decision = mockDecisions.find((d) => d.id === finding.decisionId) || null;
  return createEvidence({
    finding,
    decision,
    page: {
      title: mockPages[0].title,
      url: mockPages[0].url,
      excerpt: mockPages[0].body,
    },
    issues: mockIssues,
  });
};
