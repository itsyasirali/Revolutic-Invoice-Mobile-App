// Web client ID only: it makes Google issue an ID token our server can verify.
// Loaded defensively: the native module is missing in Expo Go / builds made before the plugin was added.
type GoogleStatusCodes = Record<string, string>;

const load = () => {
  try {
    const g = require('@react-native-google-signin/google-signin');
    g.GoogleSignin.configure({ webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID });
    return {
      GoogleSignin: g.GoogleSignin,
      isErrorWithCode: g.isErrorWithCode as (e: unknown) => e is { code: string },
      statusCodes: g.statusCodes as GoogleStatusCodes,
    };
  } catch {
    return { GoogleSignin: null, isErrorWithCode: (_e: unknown): _e is { code: string } => false, statusCodes: {} as GoogleStatusCodes };
  }
};

export const { GoogleSignin, isErrorWithCode, statusCodes } = load();
