/**
 * Resolve API base URL for fetch/axios.
 * Browser: uses NEXT_PUBLIC_API_URL (often `/api` via Vercel proxy).
 * Server (SSR): needs an absolute URL — prefers API_PROXY_TARGET, then Vercel host.
 */
export function resolveApiBaseUrl() {
  const publicBase = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api').replace(
    /\/$/,
    ''
  );

  if (typeof window !== 'undefined') {
    return publicBase;
  }

  const internal = process.env.API_INTERNAL_URL?.replace(/\/$/, '');
  if (internal) return internal;

  if (publicBase.startsWith('/')) {
    const proxy = process.env.API_PROXY_TARGET?.replace(/\/$/, '');
    if (proxy) return `${proxy}/api`;

    const host =
      process.env.VERCEL_PROJECT_PRODUCTION_URL ||
      process.env.VERCEL_URL ||
      process.env.NEXT_PUBLIC_VERCEL_URL;
    if (host) {
      const h = host.replace(/^https?:\/\//, '');
      return `https://${h}${publicBase}`;
    }
  }

  return publicBase;
}

/** Origin for backend `/uploads/...` paths (empty = same-origin via Vercel `/uploads` rewrite). */
export function resolveApiAssetOrigin() {
  const base = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api').replace(
    /\/$/,
    ''
  );
  if (base.startsWith('/')) return '';
  return base.replace(/\/api\/?$/, '').replace(/\/$/, '');
}
