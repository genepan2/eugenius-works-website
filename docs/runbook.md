# Runbook

What to do when the site or the contact form misbehaves. The site is static files on
Cloudflare; only `/api/*` runs code (`src/worker.ts`).

## Where to look

- **Health:** `curl -i https://eugenius-works.com/api/health`. `200 {"ok":true}` means the
  Worker runs and the three contact settings are present. `503` means one is missing.
- **Logs:** Cloudflare dashboard → Workers & Pages → `eugenius-works-website` → Logs, or
  `npx wrangler tail --format pretty` for a live view. Each line is one JSON object with an
  `event` field. A visitor's `X-Request-Id` header is the `requestId` in the log and the
  ray ID in Cloudflare.
- **Deploys:** Workers & Pages → `eugenius-works-website` → Deployments. Each deploy from
  CI is also a run of the `CI` workflow on GitHub, linked from its commit.

| `event`                  | Level | Meaning                                                        |
| ------------------------ | ----- | -------------------------------------------------------------- |
| `api.request`            | info  | One line per `/api/` request: method, path, status, `ms`, `resendMs` |
| `contact.sent`           | info  | Resend accepted a message                                      |
| `contact.rate_limited`   | warn  | One IP sent more than 5 messages in 10 minutes                 |
| `resend.request_failed`  | warn  | One attempt failed: network error or the 8 second timeout      |
| `resend.failed`          | error | Resend refused the message, also on the retry; has `status`    |
| `resend.circuit_opened`  | error | 5 failed messages in a row; Resend is not called for 60 s      |
| `contact.disabled`       | warn  | The form is paused by `FLAG_CONTACT_FORM=off`                  |
| `contact.not_configured` | error | A setting is missing; the form answers 503                     |

Logs never hold what a visitor typed, their address or their IP (`src/log.ts`). To read
a message that failed, ask the visitor to write to `hey@eugenius-works.com`.

## Staging

Each push to `develop` deploys the Worker `eugenius-works-website-staging` to
https://develop.eugenius-works.com (job `staging` in `.github/workflows/ci.yml`,
`env.staging` in `wrangler.jsonc`). It reads its secrets from the GitHub environment
`staging`. It has no `RESEND_API_KEY` and `FLAG_CONTACT_FORM` is off, so the form never
sends an email. Search engines get `X-Robots-Tag: noindex` there.

## Alerts

- **Health check:** the GitHub Actions workflow `.github/workflows/health.yml` calls
  `/api/health` and the home page every 30 minutes, once the repository variable
  `HEALTH_CHECK` is `on`. A failure opens an issue labelled
  `incident`, or comments on the open one; the next healthy run closes it. GitHub also
  emails the owner about the failed run.
- **Daily error report:** `.github/workflows/errors.yml` counts the `/api/` requests that
  ended in a 5xx over the last 24 hours (from the metrics below) and opens an issue
  labelled `errors` with a table by path, status and outcome; a clean day closes it. It
  needs the repository secret `CLOUDFLARE_ANALYTICS_TOKEN` (Account Analytics: Read).
  Locally: `node scripts/error-report.ts` with that token and `CLOUDFLARE_ACCOUNT_ID`.
- **Error alert:** a Cloudflare monitor (Alerts → Monitors, Threshold) on the dataset
  `eugenius_works_api` with the filter `double2 = 1` (a 5xx answer), firing when the
  count reaches 4 in 15 minutes (checked every 15 minutes), sent to `hey@eugenius-works.com`. It is set by hand in
  the dashboard.

## Metrics

Each `/api/` request writes one data point to the Analytics Engine dataset
`eugenius_works_api` (`src/metrics.ts`): `index1` is the path, `blob1` the method,
`blob2` the status, `blob3` the outcome, `double1` the milliseconds, `double2` 1 for a
5xx, `double3` the milliseconds spent waiting for Resend (0 when no email was sent).
The same two times come back on every `/api/` answer as a `Server-Timing` header, and
the browser's developer tools show them under Network → Timing. Query it in the dashboard (Workers & Pages → Analytics Engine → SQL), for example
after a deploy:

```sql
SELECT blob3 AS outcome, count() AS requests, avg(double1) AS avg_ms
FROM eugenius_works_api
WHERE timestamp > NOW() - INTERVAL '1' HOUR
GROUP BY outcome
```

To see whether a slow form is Resend or the Worker:

```sql
SELECT quantileExactWeighted(0.95)(double1, _sample_interval) AS p95_total_ms,
       quantileExactWeighted(0.95)(double3, _sample_interval) AS p95_resend_ms
FROM eugenius_works_api
WHERE index1 = '/api/contact' AND timestamp > NOW() - INTERVAL '1' DAY
```

Workers & Pages → `eugenius-works-website` → Metrics shows requests, errors and CPU
time per deployment without a query.

## Feature flags

`src/flags.ts` lists the flags. Each is a Worker variable, `on` or `off`, and takes
effect on the next request after it is saved in the dashboard (Settings → Variables and
Secrets) or deployed through `vars` in `wrangler.jsonc`.

- `FLAG_CONTACT_FORM=off` pauses the contact form: it answers 503 and shows the busy
  notice, and `/api/health` reports 503. Use it when the form is abused or Resend
  misbehaves.
- `FLAG_METRICS=off` stops the data points.

## The contact form fails

1. `curl -i https://eugenius-works.com/api/health`.
   - `503`: a setting is missing. Set `RESEND_API_KEY` as a secret
     (`npx wrangler secret put RESEND_API_KEY`) or check `vars` in `wrangler.jsonc`.
2. Search the logs for `resend.failed` and read `status`:
   - `401` or `403`: the key was revoked. Create a new key in Resend and put it.
   - `422`: the sender is not allowed. `CONTACT_FROM` must be on the domain verified in
     Resend; check the DNS records there.
   - `429`: Resend's own limit. Wait; the breaker already holds off.
   - `5xx` or `resend.request_failed`: Resend is down. Check https://resend-status.com.
     The form answers "busy" and recovers on its own.
3. Many `contact.rate_limited` lines from one burst mean a bot. Pause the form with
   `FLAG_CONTACT_FORM=off` while you act. The limit is per isolate
   (see the comment in `src/worker.ts`). If it persists, add a Cloudflare WAF rate
   limiting rule on `/api/contact`.

## A deploy broke the site

CI rolls out gradually: the new version gets 0 % and a smoke test through a version
override, then 10 % for a minute, then 100 %. When any check fails it puts the old
version back to 100 %: the run turns red and its summary says "Rolled back". The steps below are for a fault the health
check does not see, and for step 2 after an automatic rollback.

1. Roll back: Workers & Pages → `eugenius-works-website` → Deployments → the previous
   deployment → Rollback. Or `npx wrangler rollback` from a machine logged in with
   `npx wrangler login`. This takes seconds and needs no build.
2. Revert the commit (`git revert <sha>`) on a branch from `main` and merge it into
   `main` by pull request, so the next deploy does not bring the fault back. Then merge
   `main` into `develop`.
3. Add a test that would have caught it.

## The site is down

Static pages do not run the Worker. If pages fail too, check
https://www.cloudflarestatus.com and the DNS records of `eugenius-works.com` in the
dashboard. Nothing in this repository can fix a Cloudflare outage.
