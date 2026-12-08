// src/hooks/useFindings.js
// Loads findings + decisions and runs scans.
// Used by ScanView now, and by the Dashboard in Module 3.

import { useCallback, useEffect, useState } from 'react';
import { getFindings, getDecisions, runScan } from '../api/bridge.js';

export default function useFindings() {
  const [findings, setFindings] = useState([]);
  const [decisions, setDecisions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [f, d] = await Promise.all([getFindings(), getDecisions()]);
      setFindings(f);
      setDecisions(d);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const scan = useCallback(async () => {
    setScanning(true);
    setError('');
    try {
      setFindings(await runScan());
      setDecisions(await getDecisions());
    } catch (e) {
      setError(e.message);
    } finally {
      setScanning(false);
    }
  }, []);

  return { findings, decisions, loading, scanning, error, scan, reload: load };
}
