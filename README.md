# Eugenius Works Website

The personal and professional site for Eugenius Works: a list of projects and a blog.
Static Astro, Tailwind CSS v4, markdown content. A small Cloudflare Worker handles the
contact form (see "Contact form").

The interface is black and white; see DESIGN.md once it exists.

## Run it locally

```
npm install
npm run dev      # local dev server
npm run build    # static build into dist/
npm run preview  # serve the built site
```

## Add a project

Create `src/content/projects/<slug>.md`. The file name is the URL slug.

```markdown
---
title: Project Name
description: One or two sentences.
status: live                  # live | in progress | prototype | paused | idea
headline: A short line        # optional
url: https://example.com      # optional
repo: https://github.com/...  # optional, only when open source
cover: ../../assets/works/name.svg # optional, a local file under src/assets/
coverAlt: What the picture shows # required when there is a cover
order: 4                      # optional sort key, lower first
---
```

`status` is required. It must be one of `live`, `in progress`, `prototype`, `paused`,
or `idea`. The build fails on any other value.

Routes: `/`, `/works/`, `/works/<slug>/`, `/contact/`, `/blog/`, `/blog/<slug>/`, `/imprint/`,
`/privacy/`, `/rss.xml`. Every project gets its own page at `/works/<slug>/`. Body content
is optional. The old `/projects` URLs redirect to `/works/`.

Projects with `order` sort first, ascending. Projects without `order` follow, alphabetically
by title.

## Add a post

Create `src/content/blog/<slug>.md`. The file name is the URL slug.

```markdown
---
title: Post Title
description: Shown in the post list, the page metadata, and the RSS feed.
date: 2026-09-22
tags: ["design", "ai"]  # optional, defaults to []
draft: true             # optional, defaults to false
---
```

`draft: true` keeps a post out of `/blog`, out of `/rss.xml`, and out of the sitemap, and
produces no page in the build.

Tags render as plain text. There are no tag index pages.

## Placeholder content

Every seeded file carries a `<!-- PLACEHOLDER -->` comment at the top of its body. Search
for it to find everything that needs replacing:

```
grep -r PLACEHOLDER src/
```

## Contact form

The form on `/contact/` posts to `/api/contact`, handled by `src/worker.ts`. The site is a
Cloudflare **Worker with static assets**, configured by `wrangler.jsonc`: the Worker
serves the static Astro build from the `ASSETS` binding and runs only for `/api/*`
requests. The Astro build stays static — there is no adapter and no server output mode.

It needs three environment variables, set on the Worker under
**Settings > Variables and Secrets**:

| Variable | Kind | Meaning |
|---|---|---|
| `RESEND_API_KEY` | Secret (encrypted) | Resend API key, from https://resend.com/api-keys |
| `CONTACT_FROM` | Variable | Sender address, must be on the verified domain |
| `CONTACT_TO` | Variable | Where submissions are delivered |

Before any mail will send, `eugenius-works.com` must be verified as a sending domain in
Resend. That means adding the DKIM, SPF, and DMARC records Resend gives you to Cloudflare
DNS and waiting for verification to pass. `CONTACT_FROM` must be an address on that
verified domain — Resend rejects a sender on an unverified one.

Until `RESEND_API_KEY` is set the Worker returns 503 and the form shows a message asking
the visitor to email instead, so the site is safe to deploy before Resend is configured.

For local testing, copy `.dev.vars.example` to `.dev.vars`, then run `npm run build`
followed by `npx wrangler dev`. `.dev.vars` supplies the three values locally, is
gitignored, and must never be committed.

## Security headers

`public/_headers` sets the response headers for static pages and assets: a Content
Security Policy, HSTS, `nosniff`, a referrer policy, a permissions policy, and a
cross-origin opener policy. It also gives `/_astro/*` a long immutable cache, sets the RSS
content type, and sends `X-Robots-Tag: noindex` on `workers.dev` hosts.

Cloudflare does not apply `_headers` to responses that the Worker creates. The Worker
sets `nosniff` and `no-store` on its own JSON responses.

The Content Security Policy allows only same-origin scripts, so no page may use an inline
script.

## Tests

```
npm run build && npm test
```

The tests use Node's built-in test runner and need a Node version that runs TypeScript
files directly.

- `npm run test:unit` runs `tests/unit/`: the Worker with a stubbed `fetch` (it sends no
  real request), the helpers in `src/`, and a check that `AGENTS.md` names only commands
  and files that exist. It fails when line coverage of `src/` drops under 95%, branch
  coverage under 85%, or function coverage under 95%.
- `npm run test:site` runs `tests/site/` against the built site in `dist/`.
- `npm test` runs both. Each run writes a JUnit report with the time of every test to
  `test-results/`.

The contact API is described in `docs/openapi.json`, and `tests/unit/openapi.test.ts` checks
the Worker against it. `docs/api.md` is generated from the spec: after changing the spec,
run `npm run docs`. `npm test` fails while the two differ.

### End-to-end test

```
npm run test:e2e
```

This test is not part of `npm test`. It sends a real email through the live site.

- It opens `/contact/` in your installed Google Chrome and submits the form.
- The name field holds a unique token, so the subject identifies the run.
- It then asks the Resend API for that email and waits for the `delivered` event.

The Worker allows 5 sends per 10 minutes per IP address. Do not run the test in a loop.

The receipt check needs a Resend API key with full access. A send-only key cannot read
emails. Set `RESEND_API_KEY` in the environment, or put it in `.dev.vars`. Without a key,
the form part runs and the test prints `RECEIPT CHECK SKIPPED`. Set `E2E_REQUIRE_RECEIPT=1`
to make a skipped receipt check a failure.

Set `E2E_BASE_URL` to test a different host. The default is `https://eugenius-works.com`.

## Web Analytics

`CLOUDFLARE_ANALYTICS_TOKEN` in `src/consts.ts` is the Cloudflare Web Analytics site token.
Production builds load the Cloudflare beacon with it. Set it back to
`REPLACE_WITH_CLOUDFLARE_ANALYTICS_TOKEN` to stop emitting the script.

## Deliberately deferred

- `/tags/<tag>` index pages
- Links between projects and posts
- Multi-language support
- Dark mode
