export const AUTH_TOKEN_KEY = 'auth_token';

// Kept in memory too, so the session still works for this run if the native
// secure store throws (e.g. an app binary built with a different expo-secure-store).
export const state: { token: string | null } = { token: null };
