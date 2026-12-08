// src/hooks/useDashboard.js
// Everything the dashboard needs in one place:
//   findings + decisions (reused from useFindings), history, counts.
// No direct backend calls: all data comes through bridge.js.

import { useCallback, useEffect, useMemo, useState } from 'react';
import useFindings from './useFindings.js';
import { getHistory } from '../api/bridge.js';
import { TYPE_ORDER } from '../utils/statusStyles.js';
import { HISTORY_ACTIONS } from '../constants.js';

export default function useDashboard() {
  const base = useFindings();
  const [history, setHistory] = useState([]);
  const [historyError, setHistoryError] = useState('');

  const loadHistory = useCallback(async () => {
    try {
      setHistory(await getHistory());
      setHistoryError('');
    } catch (e) {
      setHistoryError(e.message);
    }
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const scan = useCallback(async () => {
    await base.scan();
    await loadHistory();
  }, [base.scan, loadHistory]);

  const refresh = useCallback(async () => {
    await Promise.all([base.reload(), loadHistory()]);
  }, [base.reload, loadHistory]);

  // counts come from the real findings and decisions
  const counts = useMemo(() => {
    const result = Object.fromEntries(TYPE_ORDER.map((t) => [t, 0]));
    for (const f of base.findings) {
      if (f.type in result) result[f.type] += 1;
    }
    return result;
  }, [base.findings]);

  const lastScanAt = useMemo(
    () => history.find((h) => h.action === HISTORY_ACTIONS.SCAN_RUN)?.at || '',
    [history]
  );

  return {
    findings: base.findings,
    decisions: base.decisions,
    history,
    historyError,
    counts,
    totalDecisions: base.decisions.length,
    lastScanAt,
    loading: base.loading,
    scanning: base.scanning,
    error: base.error,
    scan,
    refresh,
  };
}
