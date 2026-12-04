import * as SecureStore from 'expo-secure-store';
import { AUTH_TOKEN_KEY, state } from './shared';

const clearStoredToken = async (): Promise<void> => {
  state.token = null;
  try {
    await SecureStore.deleteItemAsync(AUTH_TOKEN_KEY);
  } catch {
    // ignore
  }
};

export default clearStoredToken;
