import * as SecureStore from 'expo-secure-store';
import { ACTIVE_ORG_KEY, state } from './shared';

const getStoredActiveOrgId = async (): Promise<string | null> => {
  if (state.activeOrgId) return state.activeOrgId;
  try {
    const stored = await SecureStore.getItemAsync(ACTIVE_ORG_KEY);
    if (stored) state.activeOrgId = stored;
    return stored;
  } catch {
    return null;
  }
};

export default getStoredActiveOrgId;
