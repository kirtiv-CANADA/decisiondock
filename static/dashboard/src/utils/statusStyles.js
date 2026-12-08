// src/utils/statusStyles.js
// One place for finding colours, labels and activity names.
// Conflict = red, Missing owner = amber, Forgotten = grey, Aligned = green.

import { FINDING_TYPES } from '../constants.js';

export const TYPE_ORDER = [
  FINDING_TYPES.CONFLICT,
  FINDING_TYPES.MISSING_OWNER,
  FINDING_TYPES.FORGOTTEN,
  FINDING_TYPES.ALIGNED,
];

export const TYPE_STYLES = {
  [FINDING_TYPES.CONFLICT]: {
    label: 'Conflict',
    badge: 'bg-red-100 text-red-800 ring-red-200',
    icon: 'bg-red-100 text-red-700',
    bar: 'border-l-red-600',
    active: 'ring-red-500',
  },
  [FINDING_TYPES.MISSING_OWNER]: {
    label: 'Missing owner',
    badge: 'bg-amber-100 text-amber-900 ring-amber-200',
    icon: 'bg-amber-100 text-amber-700',
    bar: 'border-l-amber-500',
    active: 'ring-amber-500',
  },
  [FINDING_TYPES.FORGOTTEN]: {
    label: 'Forgotten',
    badge: 'bg-slate-200 text-slate-800 ring-slate-300',
    icon: 'bg-slate-200 text-slate-700',
    bar: 'border-l-slate-500',
    active: 'ring-slate-500',
  },
  [FINDING_TYPES.ALIGNED]: {
    label: 'Aligned',
    badge: 'bg-green-100 text-green-800 ring-green-200',
    icon: 'bg-green-100 text-green-700',
    bar: 'border-l-green-600',
    active: 'ring-green-500',
  },
};

const FALLBACK = {
  label: 'Unknown',
  badge: 'bg-slate-100 text-slate-700 ring-slate-200',
  icon: 'bg-slate-100 text-slate-600',
  bar: 'border-l-slate-300',
  active: 'ring-slate-400',
};

export const styleFor = (type) => TYPE_STYLES[type] || { ...FALLBACK, label: type || 'Unknown' };

export const ACTION_LABELS = {
  SCAN_RUN: 'Scan run',
  OWNER_ASSIGNED: 'Owner assigned',
  MARKED_REVIEWED: 'Marked as reviewed',
  ISSUE_LINKED: 'Issue linked',
};
