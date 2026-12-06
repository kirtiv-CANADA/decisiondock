// src/index.js
// ENTRY POINT. All 10 resolver names are registered here.
// This file is created in Module 1 and NEVER edited again.
// Later modules only change the logic inside the resolver files.

import Resolver from '@forge/resolver';

import { getIssues, getPages } from './resolvers/dataResolver.js';
import { runScan, getFindings, getDecisions } from './resolvers/scanResolver.js';
import { getEvidence, getHistory } from './resolvers/evidenceResolver.js';
import { assignOwner, markReviewed, linkIssue } from './resolvers/actionResolver.js';

const resolver = new Resolver();

// Data (Module 1: real)
resolver.define('getIssues', getIssues);
resolver.define('getPages', getPages);

// Scan (Module 1: stub, Module 2: real)
resolver.define('runScan', runScan);
resolver.define('getFindings', getFindings);
resolver.define('getDecisions', getDecisions);

// Evidence (Module 1: stub, Module 3: real)
resolver.define('getEvidence', getEvidence);
resolver.define('getHistory', getHistory);

// Actions (Module 1: stub, Module 4: real)
resolver.define('assignOwner', assignOwner);
resolver.define('markReviewed', markReviewed);
resolver.define('linkIssue', linkIssue);

export const handler = resolver.getDefinitions();
