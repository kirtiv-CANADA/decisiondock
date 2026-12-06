// src/constants.js
// Frontend copy of src/shared/constants.js (backend).
// Keep BOTH files identical.

export const FINDING_TYPES = {
  CONFLICT: 'CONFLICT',
  MISSING_OWNER: 'MISSING_OWNER',
  FORGOTTEN: 'FORGOTTEN',
  ALIGNED: 'ALIGNED',
};

export const DECISION_STATUS = {
  APPROVED: 'approved',
  PROPOSED: 'proposed',
};

export const DECISION_CATEGORIES = {
  TECHNOLOGY: 'technology',
  ARCHITECTURE: 'architecture',
  DEADLINE: 'deadline',
  REQUIREMENT: 'requirement',
  SECURITY: 'security',
};

export const HISTORY_ACTIONS = {
  SCAN_RUN: 'SCAN_RUN',
  OWNER_ASSIGNED: 'OWNER_ASSIGNED',
  MARKED_REVIEWED: 'MARKED_REVIEWED',
  ISSUE_LINKED: 'ISSUE_LINKED',
};
