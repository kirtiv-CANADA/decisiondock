// src/hooks/useEvidence.js
// Loads the evidence for ONE finding. `version` changes after a scan so the
// evidence is loaded again.

import { useEffect, useState } from 'react';
import { getEvidence } from '../api/bridge.js';

export default function useEvidence(findingId, version = '') {
  const [evidence, setEvidence] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!findingId) {
      setEvidence(null);
      setError('');
      setLoading(false);
      return undefined;
    }
    let cancelled = false;
    setLoading(true);
    setError('');
    getEvidence(findingId)
      .then((data) => {
        if (!cancelled) setEvidence(data);
      })
      .catch((e) => {
        if (!cancelled) {
          setEvidence(null);
          setError(e.message);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [findingId, version]);

  return { evidence, loading, error };
}
