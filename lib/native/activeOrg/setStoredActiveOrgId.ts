import * as SecureStore from 'expo-secure-store';
import { ACTIVE_ORG_KEY, state } from './shared';

const setStoredActiveOrgId = async (orgId: number | string): Promise<void> => {
  const strId = String(orgId);
  state.activeOrgId = strId;
  try {
    await SecureStore.setItemAsync(ACTIVE_ORG_KEY, strId);
  } catch {
    // secure store error fallback
  }
};

export default setStoredActiveOrgId;
