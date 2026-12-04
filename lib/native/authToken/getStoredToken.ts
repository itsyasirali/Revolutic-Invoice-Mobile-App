import * as SecureStore from 'expo-secure-store';
import { AUTH_TOKEN_KEY, state } from './shared';

const getStoredToken = async (): Promise<string | null> => {
  if (state.token) return state.token;
  try {
    const stored = await SecureStore.getItemAsync(AUTH_TOKEN_KEY);
    if (stored) state.token = stored;
    return stored;
  } catch {
    return null;
  }
};

export default getStoredToken;
