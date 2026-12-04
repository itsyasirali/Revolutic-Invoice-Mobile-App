import * as SecureStore from 'expo-secure-store';
import { AUTH_TOKEN_KEY, state } from './shared';

const setStoredToken = async (token: string): Promise<void> => {
  state.token = token;
  try {
    await SecureStore.setItemAsync(AUTH_TOKEN_KEY, token);
  } catch {
    // secure store unavailable: memory copy keeps this session alive
  }
};

export default setStoredToken;
