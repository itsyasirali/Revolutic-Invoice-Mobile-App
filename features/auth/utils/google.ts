// Web client ID only: it makes Google issue an ID token our server can verify.
// Loaded defensively: the native module is missing in Expo Go / builds made before the plugin was added.
const load = () => {
  try {
    const g = require('@react-native-google-signin/google-signin');
    g.GoogleSignin.configure({ webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID });
    return {
      GoogleSignin: g.GoogleSignin,
      isErrorWithCode: g.isErrorWithCode as (e: any) => boolean,
      statusCodes: g.statusCodes as any,
    };
  } catch {
    return { GoogleSignin: null, isErrorWithCode: (_e: any) => false, statusCodes: {} as any };
  }
};

export const { GoogleSignin, isErrorWithCode, statusCodes } = load();
