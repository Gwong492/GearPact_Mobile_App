import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { initNetworkMonitor, syncPendingItems, queueAction } from '@/lib/sync';
import { getSyncQueue } from '@/lib/storage';
import { OfflineIndicator } from './ui/OfflineIndicator';

interface OfflineContextType {
  isOffline: boolean;
  pendingSync: number;
  queueAction: (action: string, data: any) => Promise<void>;
  syncNow: () => Promise<void>;
}

const OfflineContext = createContext<OfflineContextType | undefined>(undefined);

export function OfflineProvider({ children }: { children: ReactNode }) {
  const [isOffline, setIsOffline] = useState(false);
  const [pendingSync, setPendingSync] = useState(0);

  useEffect(() => {
    // Initialize network monitor
    const unsubscribe = initNetworkMonitor((online) => {
      setIsOffline(!online);
    });

    // Load pending sync count
    loadPendingCount();

    return unsubscribe;
  }, []);

  const loadPendingCount = async () => {
    const queue = await getSyncQueue();
    setPendingSync(queue.length);
  };

  const handleQueueAction = async (action: string, data: any) => {
    await queueAction(action, data);
    await loadPendingCount();
  };

  const syncNow = async () => {
    await syncPendingItems();
    await loadPendingCount();
  };

  return (
    <OfflineContext.Provider
      value={{
        isOffline,
        pendingSync,
        queueAction: handleQueueAction,
        syncNow,
      }}
    >
      <OfflineIndicator isOffline={isOffline} pendingSync={pendingSync} />
      {children}
    </OfflineContext.Provider>
  );
}

export function useOffline() {
  const context = useContext(OfflineContext);
  if (!context) {
    throw new Error('useOffline must be used within OfflineProvider');
  }
  return context;
}