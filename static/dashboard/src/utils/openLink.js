// src/utils/openLink.js
// Opens a Jira / Confluence page. Links inside a Forge app must go through
// the Forge router (a plain <a href> is blocked). This is navigation only,
// not a backend call.

import { router } from '@forge/bridge';

export function openLink(url) {
  if (url) router.open(url);
}
