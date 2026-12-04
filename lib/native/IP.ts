// API base URL comes from EXPO_PUBLIC_API_URL (see .env)
const IP = process.env.EXPO_PUBLIC_API_URL ?? "";

if (!IP) console.warn("EXPO_PUBLIC_API_URL is not set. Add it to .env and restart Expo.");

export default IP;
