import { useState, useCallback, useRef } from 'react';
import { useResume, useResumeStore } from '@store/useResumeStore';
import type { Resume } from '@/types/resume';
import { debounce } from '@/lib/utils';

interface UseSyncReturn {
  jsonValue:        string;
  jsonError:        string | null;
  handleJsonChange: (value: string | undefined) => void;
}

export function useResumeSync(): UseSyncReturn {
  const resume    = useResume();
  const setResume = useResumeStore((s) => s.setResume);

  const [jsonValue, setJsonValue] = useState(() => JSON.stringify(resume, null, 2));
  const [jsonError, setJsonError] = useState<string | null>(null);

  const isMonacoChange = useRef(false);

  const syncToStore = useCallback(
    debounce((value: string) => {
      try {
        const parsed = JSON.parse(value) as Resume;
        setJsonError(null);
        isMonacoChange.current = true;
        setResume(parsed);
        isMonacoChange.current = false;
      } catch {
        setJsonError('JSON inválido — revisa la sintaxis');
      }
    }, 400),
    [setResume]
  );

  const handleJsonChange = useCallback(
    (value: string | undefined) => {
      if (value === undefined) return;
      setJsonValue(value);
      syncToStore(value);
    },
    [syncToStore]
  );

  return { jsonValue, jsonError, handleJsonChange };
}
