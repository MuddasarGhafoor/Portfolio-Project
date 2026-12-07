// src/context/DataContext.tsx

'use client';

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  useRef,
  ReactNode,
} from 'react';
import { FullData } from '@/types';
import { deepClone, deepEqual } from '@/lib/utils';

// Top-level sections of data.json that the admin panel manages.
export const SECTION_KEYS: (keyof FullData)[] = [
  'hero',
  'socialLinks',
  'about',
  'stats',
  'services',
  'testimonials',
  'journey',
  'contact',
  'faqs',
  'footer',
  'projects',
];

export type DirtySections = Record<keyof FullData, boolean>;

interface DataContextType {
  // Data
  data: FullData | null;
  originalData: FullData | null;
  isLoading: boolean; // initial/one-time fetch
  isSaving: boolean; // save to GitHub in progress
  error: string | null;

  // Derived dirty tracking (computed from data vs originalData)
  isDirty: boolean;
  dirtySections: DirtySections;
  dirtyCount: number;
  dirtySectionKeys: (keyof FullData)[];

  // Actions
  ensureData: () => Promise<void>;
  refetch: () => Promise<void>;
  updateSection: <K extends keyof FullData>(section: K, value: FullData[K]) => void;
  saveAll: () => Promise<boolean>;
  revertAll: () => void;
  setError: (error: string | null) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

function buildDirty(data: FullData | null, original: FullData | null): DirtySections {
  const result = {} as DirtySections;
  for (const key of SECTION_KEYS) {
    result[key] = !!data && !!original && !deepEqual(data[key], original[key]);
  }
  return result;
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<FullData | null>(null);
  const [originalData, setOriginalData] = useState<FullData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Guards so multiple mounted managers don't trigger duplicate fetches
  // and so a fetch never clobbers unsaved edits.
  const hasFetchedRef = useRef(false);
  const inFlightRef = useRef<Promise<void> | null>(null);

  const doFetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/admin/data', { cache: 'no-store' });
      if (!response.ok) throw new Error('Failed to fetch data');
      const jsonData: FullData = await response.json();
      setData(jsonData);
      setOriginalData(deepClone(jsonData));
      hasFetchedRef.current = true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch exactly once for the whole admin session. Concurrent callers share
  // the same in-flight promise; later callers are no-ops. Never wipes edits.
  const ensureData = useCallback(async () => {
    if (hasFetchedRef.current) return;
    if (inFlightRef.current) return inFlightRef.current;
    const promise = doFetch().finally(() => {
      inFlightRef.current = null;
    });
    inFlightRef.current = promise;
    return promise;
  }, [doFetch]);

  // Force a fresh pull from the server, discarding local edits. Used only after
  // a successful save or an explicit hard refresh.
  const refetch = useCallback(async () => {
    hasFetchedRef.current = false;
    await doFetch();
  }, [doFetch]);

  const updateSection = useCallback(
    <K extends keyof FullData>(section: K, value: FullData[K]) => {
      setData((prev) => (prev ? { ...prev, [section]: value } : prev));
    },
    []
  );

  const saveAll = useCallback(async (): Promise<boolean> => {
    if (!data) {
      setError('No data to save');
      return false;
    }
    setIsSaving(true);
    setError(null);
    try {
      const response = await fetch('/api/admin/github/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        let message = 'Failed to sync data';
        try {
          const errorData = await response.json();
          message = errorData.message || message;
        } catch {
          /* non-JSON error body */
        }
        throw new Error(message);
      }
      // The saved copy becomes the new baseline → dirty auto-clears.
      setOriginalData(deepClone(data));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save changes');
      return false;
    } finally {
      setIsSaving(false);
    }
  }, [data]);

  const revertAll = useCallback(() => {
    setData(originalData ? deepClone(originalData) : null);
    setError(null);
  }, [originalData]);

  const dirtySections = useMemo(() => buildDirty(data, originalData), [data, originalData]);
  const dirtySectionKeys = useMemo(
    () => SECTION_KEYS.filter((k) => dirtySections[k]),
    [dirtySections]
  );
  const isDirty = dirtySectionKeys.length > 0;
  const dirtyCount = dirtySectionKeys.length;

  const value: DataContextType = {
    data,
    originalData,
    isLoading,
    isSaving,
    error,
    isDirty,
    dirtySections,
    dirtyCount,
    dirtySectionKeys,
    ensureData,
    refetch,
    updateSection,
    saveAll,
    revertAll,
    setError,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useDataContext() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useDataContext must be used within a DataProvider');
  }
  return context;
}
