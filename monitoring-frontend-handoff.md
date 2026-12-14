# Monitoring page: frontend integration

The backend part is done. The page needs **one endpoint**. The frontend never calls HardBrain, Telegram or the monitored sites directly.

## Endpoint

```
GET {API_BASE}/api/monitoring/overview
```

- **Auth:** same as the other dashboard endpoints (Clerk session token). The caller must have the `admin` or `super_admin` role.
- **Refresh:** poll every **30s**. The backend checks the sites every 60s and caches HardBrain for 30s, so polling faster gains nothing.
- **Errors** use the standard error shape (`{ success: false, error: { message, code } }`):
  - `401 UNAUTHENTICATED`: no session.
  - `403 FORBIDDEN`: not admin/super_admin.
  - `429`: rate limited (300 requests / 15 min per IP across the whole API).

## Response

```json
{
  "success": true,
  "data": [
    {
      "key": "ego",
      "name": "Ego Delivery",
      "health": "yellow",
      "server": { "status": "running", "online": true, "cpu": 2.8, "ram": 27.4, "ramUsedGb": 3.3, "ramTotalGb": 12, "stale": false },
      "serverPing": { "up": true, "ms": 397, "msg": "", "stale": false, "uptime24h": 100 },
      "api":        { "up": true, "ms": 1445, "msg": "", "stale": false, "uptime24h": 99.93 },
      "worker":     { "error": "not_reported" },
      "web":        { "up": true, "ms": 2096, "msg": "", "stale": false, "uptime24h": 100 },
      "updatedAt": "2026-12-14T16:30:00.000Z"
    },
    {
      "key": "aldek",
      "name": "Aldek",
      "health": "green",
      "server": { "status": "running", "online": true, "cpu": 2.4, "ram": 18.6, "ramUsedGb": 1.1, "ramTotalGb": 6, "stale": false },
      "serverPing": { "up": true, "ms": 533, "msg": "", "stale": false, "uptime24h": 100 },
      "api": null,
      "worker": null,
      "web": { "up": true, "ms": 1451, "msg": "", "stale": false, "uptime24h": 100 },
      "updatedAt": "2026-12-14T16:30:00.000Z"
    }
  ]
}
```

`data` holds the projects in a fixed order (`ego`, `aldek`, `karim`; more may be added later). Don't hardcode the list. Render whatever comes back.

## Types

```ts
type Health = "green" | "yellow" | "red";

type ErrorPart = { error: string };            // could not get this part (see table below)

type ServerPart =
  | ErrorPart
  | {
      status: string;                         // "running" | "stopped" | ...
      online: boolean;
      cpu: number | null;                     // %
      ram: number | null;                     // %
      ramUsedGb: number;
      ramTotalGb: number;
      stale: boolean;                         // true = last known value, latest fetch failed
      lastSuccessAt?: string;                 // only when stale
    };

type CheckPart =
  | ErrorPart
  | {
      up: boolean;
      pending?: true;                         // failed once, still counted as up (waiting for the next check)
      ms: number | null;                      // response time
      msg: string;                            // reason when down, e.g. "HTTP 502", "timeout", "queue: down"
      stale: boolean;                         // true = checks stopped updating (shouldn't normally happen)
      lastCheckedAt?: string;                 // only when stale
      uptime24h: number | null;               // %, 2 decimals; null = no history yet
    };

type Project = {
  key: string;
  name: string;
  health: Health;                             // computed by the backend: use it as is
  server: ServerPart;
  serverPing: CheckPart;
  api: CheckPart | null;                      // null = project has no API → hide the row
  worker: CheckPart | null;                   // null = project has no worker → hide the row
  web: CheckPart;
  updatedAt: string | null;                   // ISO; null = no data yet
};
```

## Rendering rules

**Parts:**
- `null` → **don't render the row at all** (API/Worker for website-only projects).
- `{ error }` → render the row with a small marker. The marker goes on **that row only**, never on the whole card. Use `"error" in part` to detect it.
- `stale: true` → show the values with a small "old data" marker on that row.
- `pending: true` → show as up, with a small "checking…" hint.

**Card layout:**
- **Header:** `name` + a health dot (green / yellow / red, straight from `health`).
- **Server:** a `Running` / `Stopped` badge from `server.status === "running"`, plus ping up/down from `serverPing`.
- **CPU:** percentage + progress bar.
- **RAM:** percentage + progress bar + `ramUsedGb / ramTotalGb GB` below it, e.g. `4.9 / 12 GB`.
- **API:** up/down, `ms`, 24h % (only if `api` is not null).
- **Worker:** up/down (only if `worker` is not null).
- **Web:** up/down, `ms`, 24h %.
- **Footer:** "Updated 20s ago" from `updatedAt`.

**Bar colors:** green below 70%, yellow from 70 to 90%, red above 90%.

**Page behavior:**
- Sort cards red → yellow → green.
- First load: skeleton cards.
- A failed refresh keeps the last data on screen and shows a small "Couldn't refresh" notice.
- Pause polling while the tab is hidden (`visibilitychange`), and refresh immediately when it becomes visible again.
- The dashboard is Arabic, so handle the RTL layout.

**The only uptime shown** is `uptime24h` on each check row. The response contains no other uptime value. HardBrain's VM uptime is deliberately not returned.

## `error` values (suggested labels)

| value | where | meaning |
|---|---|---|
| `no_data` | checks | no check has run yet (just deployed / restarted, or checker disabled locally) |
| `not_reported` | worker | the project's health endpoint doesn't report the queue yet |
| `api_unreachable` | worker | the API didn't answer, so the worker state is unknown |
| `not_configured` | server | HardBrain key / service id not set on the backend |
| `unauthorized` / `forbidden` | server | HardBrain rejected the key / IP not allowlisted |
| `not_found` | server | wrong HardBrain service id |
| `upstream_unavailable` / `timeout` / `network_error` / `bad_response` | server | HardBrain temporarily unreachable |

The UI only needs two buckets: "no data yet" (`no_data`, `not_reported`) and "couldn't check" (everything else). The exact value can go in a tooltip.

## Not in the original task spec

- **No `kumaUrl`** and no link to Kuma. Uptime Kuma was dropped, and the backend does the checks itself.
- `pending`, `stale` and `msg` exist on every check row (see the types above).
- Ego's **worker** shows `{ error: "not_reported" }` until Ego's backend adds the queue check to its health endpoint. It switches to up/down automatically, with no frontend change.

## Local development

If the backend runs locally with `MONITORING_ENABLED=false` (the recommended local setting, so no real Telegram alerts are sent), every check row is `{ error: "no_data" }`, while `server` still shows real HardBrain data. To see full data, point the frontend at the deployed API with an admin account.
