import * as SecureStore from 'expo-secure-store';
import { AUTH_TOKEN_KEY, state } from './shared';

const setStoredToken = async (token: string): Promise<void> => {
  try {
    await SecureStore.setItemAsync(AUTH_TOKEN_KEY, token);
  } catch (error) {
    console.error('Unable to persist the mobile session token:', error);
    throw new Error('Unable to save the login session securely. Please try again.');
  }
  state.token = token;
};

export default setStoredToken;
