# Deploy: Vercel frontend + VPS API

**Live frontend:** https://happy-feet-frontend.vercel.app/

If the site shows “Loading departures…”, the frontend is up but it cannot reach the API (missing `NEXT_PUBLIC_API_URL`, API not deployed, or CORS).

---

## 1. Vercel (frontend) — do this now

1. Open [Vercel project settings → Environment Variables](https://vercel.com/dashboard).
2. Add (all environments: **Production**, **Preview**, **Development**):

   | Name | Value |
   |------|--------|
   | `API_PROXY_TARGET` | `http://103.22.140.216:5080` |
   | `NEXT_PUBLIC_API_URL` | `/api` |

   See `frontend/.env.vercel.example` and `deploy/happy-feet-production.md`.

   **Alternative** (API has HTTPS domain): only set `NEXT_PUBLIC_API_URL` = `https://api.yourdomain.com/api`.

3. **Redeploy** (Deployments → ⋯ → Redeploy). Env vars are applied at **build** time.

4. Project settings (if not already):

   | Setting | Value |
   |---------|--------|
   | Root Directory | `frontend` |
   | Framework | Next.js |

   `frontend/vercel.json` sets install/build for the npm workspace monorepo.

---

## 2. VPS (backend) — CORS must include Vercel

In `backend/.env` on the server, set:

```env
CORS_ORIGINS=https://happy-feet-frontend.vercel.app
CORS_ALLOW_VERCEL=true
```

`CORS_ALLOW_VERCEL=true` allows Vercel preview URLs (`https://*-*.vercel.app`). When you add a custom domain on Vercel, append it (comma-separated, **no trailing slashes**):

```env
CORS_ORIGINS=https://happy-feet-frontend.vercel.app,https://happyfeet.com,https://www.happyfeet.com
```

Restart the API after changing `.env`:

```bash
cd backend && docker compose restart api
```

---

## 3. Quick checks

| Check | Command / action |
|-------|------------------|
| API health | `curl https://YOUR_API_HOST/api/health` |
| CORS | Open site → DevTools → Network → any `/api/` request; no CORS error |
| Env baked in | After redeploy, view page source or network: requests go to your API host, not `localhost:5000` |

---

## 4. VPS stack (summary)

See `deploy/nginx-api.conf.example` and `backend/docker-compose.yml`.

```bash
# On VPS
git clone <your-repo>
cd happy-feet-travellers/backend
cp .env.example .env
# Edit .env: JWT_SECRET, DATABASE_URL, CORS_ORIGINS, SMTP, etc.
docker compose up --build -d
```

Point `api.yourdomain.com` DNS A record to the VPS, then nginx + certbot (example in `deploy/nginx-api.conf.example`).

---

## 5. What to send next (for hands-on help)

- API URL (or VPS IP + whether nginx/SSL is done)
- Whether Postgres is on VPS (Docker) or Neon
- GitHub repo URL (if different from local folder name)

Do **not** send passwords or full `DATABASE_URL` in chat.
