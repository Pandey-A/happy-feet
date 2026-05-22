import { resolveApiAssetOrigin, resolveApiBaseUrl } from '@/lib/apiUrl';

/** Browser/client base; may be `/api` when using the Vercel proxy. */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const API_TIMEOUT_MS = 10000;

export { resolveApiBaseUrl, resolveApiAssetOrigin };

/** @deprecated use resolveApiAssetOrigin */
export const getApiAssetOrigin = resolveApiAssetOrigin;
