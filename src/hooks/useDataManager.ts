// src/hooks/useDataManager.ts

'use client';

import { useCallback, useEffect } from 'react';
import { useDataContext } from '@/context/DataContext';
import { FullData } from '@/types';
import { nextId } from '@/lib/utils';

/**
 * Thin helper over DataContext for the live-edit admin panel.
 *
 * All mutations write directly to the shared in-memory copy; "dirty" state and
 * the global save bar are derived automatically. Nothing here persists to the
 * server — the BottomBar's Save All is the single persistence point.
 */
export function useDataManager() {
  const {
    data,
    isLoading,
    isSaving,
    error,
    isDirty,
    dirtySections,
    dirtyCount,
    ensureData,
    updateSection,
    saveAll,
    revertAll,
    setError,
  } = useDataContext();

  // Ensure the dataset is loaded once. Guarded in the context, so every manager
  // can safely call this on mount without triggering duplicate fetches.
  useEffect(() => {
    ensureData();
  }, [ensureData]);

  type ArrayItem = { id: number } & Record<string, unknown>;

  const getArray = useCallback(
    (sectionKey: keyof FullData): ArrayItem[] => {
      const section = data?.[sectionKey];
      return Array.isArray(section) ? (section as unknown as ArrayItem[]) : [];
    },
    [data]
  );

  const setArray = useCallback(
    (sectionKey: keyof FullData, arr: ArrayItem[]) => {
      updateSection(sectionKey, arr as unknown as FullData[keyof FullData]);
    },
    [updateSection]
  );

  // Append a new item (auto-assigning an incremental id) to an array section.
  const addItem = useCallback(
    (sectionKey: keyof FullData, item: Record<string, unknown>): number => {
      const arr = getArray(sectionKey);
      const id = nextId(arr);
      setArray(sectionKey, [...arr, { ...item, id }]);
      return id;
    },
    [getArray, setArray]
  );

  // Merge a partial update into the array item with the given id.
  const updateItem = useCallback(
    (sectionKey: keyof FullData, id: number, patch: Record<string, unknown>) => {
      const arr = getArray(sectionKey);
      setArray(
        sectionKey,
        arr.map((i) => (i.id === id ? { ...i, ...patch } : i))
      );
    },
    [getArray, setArray]
  );

  // Remove the array item with the given id.
  const deleteItem = useCallback(
    (sectionKey: keyof FullData, id: number) => {
      const arr = getArray(sectionKey);
      setArray(
        sectionKey,
        arr.filter((i) => i.id !== id)
      );
    },
    [getArray, setArray]
  );

  return {
    data,
    isLoading,
    isSaving,
    error,
    isDirty,
    dirtySections,
    dirtyCount,
    updateSection,
    addItem,
    updateItem,
    deleteItem,
    saveAll,
    revertAll,
    setError,
  };
}
