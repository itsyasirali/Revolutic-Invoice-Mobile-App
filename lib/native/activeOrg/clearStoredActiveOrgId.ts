import * as SecureStore from 'expo-secure-store';
import { ACTIVE_ORG_KEY, state } from './shared';

const clearStoredActiveOrgId = async (): Promise<void> => {
  state.activeOrgId = null;
  try {
    await SecureStore.deleteItemAsync(ACTIVE_ORG_KEY);
  } catch {
    // secure store error fallback
  }
};

export default clearStoredActiveOrgId;
