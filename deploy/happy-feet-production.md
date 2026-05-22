# Production: Vercel + VPS (Happy Feet)

| Role | URL |
|------|-----|
| Frontend (Vercel) | https://happy-feet-frontend.vercel.app |
| API (VPS) | http://103.22.140.216:5080 |

---

## Part 1 — Vercel (frontend)

1. [Vercel Dashboard](https://vercel.com) → your project → **Settings → General**
   - **Root Directory:** `frontend`
   - **Framework:** Next.js

2. **Settings → Environment Variables** (Production + Preview):

   | Name | Value |
   |------|--------|
   | `API_PROXY_TARGET` | `http://103.22.140.216:5080` |
   | `NEXT_PUBLIC_API_URL` | `/api` |

3. **Deployments** → latest → **⋯** → **Redeploy** (env vars apply at build time).

4. Verify:

   ```bash
   curl -s https://happy-feet-frontend.vercel.app/api/health
   ```

   Expect JSON with `"success":true`, not an HTML 404.

---

## Part 2 — VPS (backend)

SSH into the server, then edit the API env file (path may vary):

```bash
cd ~/happy-feet-travellers/backend   # or your clone path
nano .env
```

Set or update these lines:

```env
NODE_ENV=production
PORT=5000

# Must match how Docker exposes the API (5080 on host → 5000 in container)
# If using docker-compose with ports "5080:5000", PORT inside container stays 5000.

CORS_ORIGINS=https://happy-feet-frontend.vercel.app
CORS_ALLOW_VERCEL=true
```

**Do not** add a trailing slash on `CORS_ORIGINS`.

When you add a custom domain on Vercel:

```env
CORS_ORIGINS=https://happy-feet-frontend.vercel.app,https://www.yourdomain.com
```

Restart the API:

```bash
docker compose restart api
# or full stack:
docker compose up -d --build
```

Check API from your laptop:

```bash
curl http://103.22.140.216:5080/api/health
curl http://103.22.140.216:5080/api/tours
```

---

## Part 3 — Push code changes

After pulling the latest repo on your machine, push to GitHub so Vercel auto-deploys:

```bash
git add .
git commit -m "fix: Vercel proxy API URLs for production"
git push
```

---

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| “Loading departures…” | Vercel env missing or not redeployed; run `curl https://happy-feet-frontend.vercel.app/api/health` |
| CORS error in browser | Rare with proxy; if calling API directly, fix `CORS_ORIGINS` on VPS |
| Admin login fails | Same as above; ensure `/api` proxy works |
| Images broken | `API_PROXY_TARGET` must be set on Vercel (rewrites `/uploads` too) |

Do **not** paste `JWT_SECRET`, `DATABASE_URL`, or passwords in chat.
