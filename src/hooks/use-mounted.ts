'use client';

import { useSyncExternalStore } from 'react';

// Hydration-safe mounted check using useSyncExternalStore
// Returns false on server and during hydration, true on client after mount
const emptySubscribe = () => () => {};

export function useMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
