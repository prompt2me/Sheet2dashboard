import { Capacitor } from '@capacitor/core';

const DEFAULT_REMOTE_API_BASE = 'https://ais-pre-qrfzmbrv3fxbnnudljmuzx-373872966205.us-west2.run.app';

export function getApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const envBase = import.meta.env.VITE_API_BASE_URL;
  if (typeof envBase === 'string' && envBase.trim().length > 0) {
    return `${envBase.trim().replace(/\/+$/, '')}${normalizedPath}`;
  }
  if (Capacitor.isNativePlatform()) {
    return `${DEFAULT_REMOTE_API_BASE}${normalizedPath}`;
  }
  return normalizedPath;
}
