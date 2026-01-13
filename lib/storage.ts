import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  CLAIMS: '@claims',
  SYNC_QUEUE: '@sync_queue',
  USER_PREFS: '@user_prefs',
  OFFLINE_MODE: '@offline_mode',
};

// Claims storage
export async function saveClaims(claims: any[]) {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify(claims));
  } catch (error) {
    console.error('Error saving claims:', error);
  }
}

export async function getClaims(): Promise<any[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.CLAIMS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading claims:', error);
    return [];
  }
}

// Sync queue storage
export async function addToSyncQueue(item: any) {
  try {
    const queue = await getSyncQueue();
    queue.push({ ...item, timestamp: Date.now() });
    await AsyncStorage.setItem(STORAGE_KEYS.SYNC_QUEUE, JSON.stringify(queue));
  } catch (error) {
    console.error('Error adding to sync queue:', error);
  }
}

export async function getSyncQueue(): Promise<any[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.SYNC_QUEUE);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading sync queue:', error);
    return [];
  }
}

export async function clearSyncQueue() {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.SYNC_QUEUE, JSON.stringify([]));
  } catch (error) {
    console.error('Error clearing sync queue:', error);
  }
}

// User preferences
export async function saveUserPrefs(prefs: any) {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.USER_PREFS, JSON.stringify(prefs));
  } catch (error) {
    console.error('Error saving preferences:', error);
  }
}

export async function getUserPrefs(): Promise<any> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.USER_PREFS);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error loading preferences:', error);
    return null;
  }
}

// Offline mode
export async function setOfflineMode(enabled: boolean) {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.OFFLINE_MODE, JSON.stringify(enabled));
  } catch (error) {
    console.error('Error setting offline mode:', error);
  }
}

export async function getOfflineMode(): Promise<boolean> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.OFFLINE_MODE);
    return data ? JSON.parse(data) : false;
  } catch (error) {
    console.error('Error loading offline mode:', error);
    return false;
  }
}