import { getSyncQueue, clearSyncQueue, addToSyncQueue } from "./storage";

let isOnline = true;
let syncInProgress = false;

// Monitor network status (simplified - no NetInfo dependency)
export function initNetworkMonitor(
  onStatusChange: (isOnline: boolean) => void
) {
  // Assume always online for now
  onStatusChange(true);

  return () => {}; // Return empty unsubscribe function
}

export function getNetworkStatus() {
  return isOnline;
}

// Sync pending items
export async function syncPendingItems() {
  if (syncInProgress) return;

  syncInProgress = true;
  const queue = await getSyncQueue();

  if (queue.length === 0) {
    syncInProgress = false;
    return;
  }

  console.log(`Syncing ${queue.length} items...`);

  // TODO: Implement actual API sync
  // For now, simulate sync delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Clear queue after successful sync
  await clearSyncQueue();
  syncInProgress = false;

  console.log("Sync completed");
}

// Queue an action for sync
export async function queueAction(action: string, data: any) {
  await addToSyncQueue({
    action,
    data,
    timestamp: Date.now(),
  });
}
