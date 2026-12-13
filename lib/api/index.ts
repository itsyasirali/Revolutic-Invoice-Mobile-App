import axios, { isAxiosError } from 'axios';
import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { DeviceEventEmitter } from 'react-native';
import IP from '@/lib/native/IP';
import getStoredToken from '@/lib/native/authToken/getStoredToken';
import clearStoredToken from '@/lib/native/authToken/clearStoredToken';
import getStoredActiveOrgId from '@/lib/native/activeOrg/getStoredActiveOrgId';
import clearStoredActiveOrgId from '@/lib/native/activeOrg/clearStoredActiveOrgId';

// Every call is relative to the versioned API; change the version only here
const API_VERSION = 'v1';

// Configure axios defaults
axios.defaults.baseURL = `${IP.replace(/\/+$/, '')}/${API_VERSION}`;
// A slow or unreachable server must not hold the app on the splash screen
axios.defaults.timeout = 15000;
axios.defaults.headers.common['Content-Type'] = 'application/json';
// Tells the API to include the session token in sign-in responses
axios.defaults.headers.common['x-client'] = 'mobile';

const GET_CACHE_MS = 3000;
const GET_RETRY_DELAY_MS = 500;
const inflight = new Map<string, Promise<AxiosResponse>>();
const recent = new Map<string, { at: number; response: AxiosResponse }>();
const baseAdapter = axios.getAdapter(axios.defaults.adapter);

const executeGet = async (config: InternalAxiosRequestConfig): Promise<AxiosResponse> => {
  try {
    return await baseAdapter(config);
  } catch (error) {
    if (
      !isAxiosError(error) ||
      error.response ||
      error.code === 'ERR_CANCELED'
    ) {
      throw error;
    }

    await new Promise((resolve) => setTimeout(resolve, GET_RETRY_DELAY_MS));
    console.warn('Retrying API GET after a connection error:', config.url);
    return baseAdapter(config);
  }
};

const requestKey = (config: InternalAxiosRequestConfig) =>
  JSON.stringify([
    config.baseURL,
    config.url,
    config.params ?? null,
    config.headers?.['x-organization-id'] ?? null,
    config.headers?.Authorization ?? null,
  ]);

axios.defaults.adapter = async (config: InternalAxiosRequestConfig) => {
  if ((config.method || 'get').toLowerCase() !== 'get') {
    recent.clear();
    console.log('Making request to:', config.url);
    return baseAdapter(config);
  }
  const key = requestKey(config);
  const hit = recent.get(key);
  if (hit && Date.now() - hit.at < GET_CACHE_MS) return hit.response;
  const pending = inflight.get(key);
  if (pending) return pending;

  console.log('Making request to:', config.url);
  const promise = executeGet(config)
    .then((response) => {
      recent.set(key, { at: Date.now(), response });
      return response;
    })
    .finally(() => inflight.delete(key));
  inflight.set(key, promise);
  return promise;
};

// Attach the stored bearer token (if any) and active organization ID to every outgoing request
axios.interceptors.request.use(
  async (config) => {
    const [token, orgId] = await Promise.all([
      getStoredToken(),
      getStoredActiveOrgId(),
    ]);

    // The API reads the bearer token; an empty Cookie keeps a stale native cookie out of the request
    config.headers.Cookie = '';
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    if (orgId) {
      config.headers['x-organization-id'] = orgId;
    }
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for debugging
axios.interceptors.response.use(
  (response) => {
    console.log('Response received:', response.status, response.config.url);
    return response;
  },
  async (error) => {
    // "Origin required" means a cookie-only session from before tokens: sign in again for a token
    const isCookieOnlySession = error.response?.status === 403 && error.response?.data?.message === 'Origin required';
    // Only the profile check proves the session is gone; a 401 elsewhere must not sign the user out
    const isSessionRejected = error.response?.status === 401 && error.config?.url === '/auth/me';
    if (isSessionRejected || isCookieOnlySession) {
      if (isSessionRejected) {
        console.error('API rejected the mobile session:', {
          path: error.config?.url,
          hasBearerToken: Boolean(error.config?.headers?.Authorization),
        });
      }
      await Promise.all([clearStoredToken(), clearStoredActiveOrgId()]);
      if (isCookieOnlySession) DeviceEventEmitter.emit('auth.changed');
    } else {
      // 4xx are expected user errors (validation, unverified email): log quietly, no red error screen.
      const log = error.response?.status >= 500 ? console.error : console.log;
      // Without a response the server was never reached: show which address and why
      if (!error.response) console.error('Cannot reach the API:', `${error.config?.baseURL ?? ''}${error.config?.url ?? ''}`, error.message);
      else log('Response error:', error.response.status, error.response.data);

      if (error.response?.status === 404) {
        console.error('404 Error - Route not found:', error.config.url);
      } else if (error.response?.status === 500) {
        console.error('500 Error - Server error:', error.response.data);
      }
    }

    return Promise.reject(error);
  }
);

export default axios;
