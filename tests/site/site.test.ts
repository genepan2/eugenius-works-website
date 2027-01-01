/**
 * Checks the built site in dist/ against the SEO, link, security and design rules.
 * Run: npm run build && npm run test:site
 * The files are read as text.
 */
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const DIST = resolve(dirname(fileURLToPath(import.meta.url)), '../../dist');
if (!existsSync(DIST)) {
  console.error('dist/ is missing. Run `npm run build` first.');
  process.exit(1);
}

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
const files = walk(DIST);
const pages = files.filter((f) => f.endsWith('.html'));

test('dist/ holds HTML pages', () => {
  assert.ok(pages.length > 0);
});

// Whether a site path (`/works/x/`, `/rss.xml`) is served by a file in dist/.
const served = (path: string) =>
  existsSync(join(DIST, path.endsWith('/') ? `${path}index.html` : path));

test('every page has one h1, a title, a short meta description, a canonical URL and no inline script', () => {
  for (const page of pages) {
    const name = relative(DIST, page);
    const html = readFileSync(page, 'utf8');
    const check = (ok: unknown, what: string) => assert.ok(ok, `${name}: ${what}`);

    check((html.match(/<h1[\s>]/g) ?? []).length === 1, 'needs exactly one <h1>');
    check(/<html[^>]*\slang="en"/.test(html), 'needs lang="en"');
    check(/<title>[^<]+<\/title>/.test(html), 'needs a <title>');

    const description = html
      .match(/<meta name="description" content="([^"]*)"/)?.[1]
      ?.replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&');
    check(description !== undefined, 'needs a meta description');
    check(description!.length <= 160, `meta description is ${description!.length} characters`);

    if (name !== '404.html') {
      const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
      check(canonical?.endsWith('/'), `canonical must end with "/", got ${canonical}`);
    }

    for (const [, tag] of html.matchAll(/<script\b([^>]*)>/g)) {
      check(
        /\ssrc=/.test(` ${tag}`) || /type="application\/ld\+json"/.test(tag),
        'no inline <script> without src, except JSON-LD',
      );
    }
  }
});

test('every internal link resolves to a file and page links end in a slash', () => {
  for (const page of pages) {
    const name = relative(DIST, page);
    const html = readFileSync(page, 'utf8');
    const check = (ok: unknown, what: string) => assert.ok(ok, `${name}: ${what}`);
    for (const [, href] of html.matchAll(/<a\b[^>]*\shref="(\/[^"/][^"]*|\/)"/g)) {
      const path = href.split('#')[0].split('?')[0] || '/';
      check(served(path), `link ${href} does not resolve to a file in dist/`);
      if (!/\.\w+$/.test(path)) check(path.endsWith('/'), `page link ${href} must end with "/"`);
    }
  }
});

test('the required files are built and the 404 page is not indexed', () => {
  const has = (file: string) => assert.ok(existsSync(join(DIST, file)), `dist/${file} is missing`);
  for (const file of [
    'sitemap-index.xml',
    'rss.xml',
    'robots.txt',
    '_headers',
    '_redirects',
    'favicon.svg',
    'og.png',
    'contact/index.html',
  ]) {
    has(file);
  }

  assert.match(
    readFileSync(join(DIST, '404.html'), 'utf8'),
    /<meta name="robots" content="noindex"/,
  );
});

test('no file loads Google Fonts or a gray utility', () => {
  for (const file of files.filter((f) => /\.(html|css|js|xml|svg|txt)$/.test(f))) {
    const text = readFileSync(file, 'utf8');
    for (const banned of ['neutral-', 'fonts.googleapis', 'fonts.gstatic']) {
      assert.ok(!text.includes(banned), `${relative(DIST, file)} contains "${banned}"`);
    }
  }
});

// Pictures are the only place for color and round shapes: the works' covers, which Astro
// writes to _astro/. An SVG file outside of it, such as the favicon, belongs to the interface.
const isPicture = (name: string) => name.startsWith('_astro/') && name.endsWith('.svg');

// One ink. Built CSS and SVG carry only black, white and transparent. In HTML the
// only color is the theme-color meta tag; links and JSON-LD hold `#fragments`
// and URLs, which are not colors, so the HTML is not scanned for hex.
const NEUTRAL_HEX = new Set(['#000', '#fff', '#000000', '#ffffff', '#0000', '#00000000']);
const NAMED = /\b(gr[ae]y|silver|red|blue|green|yellow|orange|purple|pink|brown|navy|teal)\b/i;

function colorProblems(raw: string): string[] {
  const bad: string[] = [];
  // Tailwind probes color support with throwaway colors inside @supports.
  const text = raw.replace(/@supports[^{]*\{/g, '{').replace(/url\([^)]*\)/g, '');

  for (const [hex] of text.matchAll(/#[0-9a-fA-F]{3,8}(?![\w-])/g)) {
    if (!NEUTRAL_HEX.has(hex.toLowerCase())) bad.push(hex);
  }
  for (const [call, fn, args] of text.matchAll(
    /\b(rgba?|hsla?|oklch|oklab|lab|lch|color)\(([^)]*)\)/g,
  )) {
    const ok =
      (/^rgba?$/.test(fn) && /^\s*(0[\s,]+0[\s,]+0|255[\s,]+255[\s,]+255)\b/.test(args)) ||
      (/^hsla?$/.test(fn) && /^\s*[\d.]+(deg)?[\s,]+[\d.]+%[\s,]+(0|100)%/.test(args)) ||
      (/^(oklch|oklab|lab|lch)$/.test(fn) &&
        new RegExp(`^\\s*(?:0|1|100)(?:%)?[\\s,]+0[\\s,]+(?:0|none)`).test(args));
    if (!ok) bad.push(call);
  }
  for (const [call, args] of [...text.matchAll(/\bcolor-mix\(([^)]*)\)/g)].map(
    (m): [string, string] => [m[0], m[1]],
  )) {
    const words = args
      .replace(/\bin\s+[\w-]+/, '')
      .replace(/[\d.]+%/g, '')
      .split(/[\s,]+/)
      .filter(Boolean);
    const neutral = ['currentcolor', 'transparent', 'black', 'white'];
    if (!words.every((w) => neutral.includes(w.toLowerCase()))) bad.push(call);
  }
  // Named colors count only as values of color-bearing properties.
  for (const [, prop, value] of text.matchAll(
    /(?:^|[;{\s])((?:[\w-]*color|background|border[\w-]*|outline[\w-]*|fill|stroke|[\w-]*shadow)\s*):\s*([^;}{]+)/g,
  )) {
    if (NAMED.test(value)) bad.push(`${prop.trim()}: ${value.trim()}`);
  }
  for (const [, attr, value] of text.matchAll(/\s(fill|stroke|stop-color|color)="([^"]*)"/g)) {
    if (NAMED.test(value)) bad.push(`${attr}="${value}"`);
  }
  return bad;
}

test('the interface has only black and white, no inline style, no rounded corner, no circle', () => {
  for (const file of files) {
    const name = relative(DIST, file);
    if (/\.(css|svg)$/.test(file) && !isPicture(name)) {
      assert.deepEqual(
        colorProblems(readFileSync(file, 'utf8')),
        [],
        `${name}: a color other than black or white`,
      );
    }
    if (file.endsWith('.html')) {
      const html = readFileSync(file, 'utf8');
      const theme = html.match(/<meta name="theme-color" content="([^"]*)"/)?.[1];
      assert.ok(
        theme === undefined || NEUTRAL_HEX.has(theme.toLowerCase()),
        `${name}: theme-color ${theme}`,
      );
      // No inline styling of any kind: every rule lives in a stylesheet the CSP allows.
      assert.ok(!/\sstyle="/.test(html), `${name}: has a style attribute`);
      assert.ok(!/<style[\s>]/.test(html), `${name}: has a <style> element`);
    }
    // The owner banned dots and circles: no rounded corners, no circles.
    if (file.endsWith('.css')) {
      const radii = [...readFileSync(file, 'utf8').matchAll(/border-radius:\s*([^;}]+)/g)].map(
        (m) => m[1].trim(),
      );
      assert.deepEqual(
        radii.filter((r) => !/^0(px)?$/.test(r)),
        [],
        `${name}: non-zero border-radius`,
      );
    }
    if (/\.(html|svg)$/.test(file) && !isPicture(name)) {
      assert.ok(!/<circle[\s>]/.test(readFileSync(file, 'utf8')), `${name}: has a <circle>`);
    }
  }
});

test('the Speculation-Rules header names a built rule file that prefetches and skips the API', () => {
  const headers = readFileSync(join(DIST, '_headers'), 'utf8');
  const path = headers.match(/^\s+Speculation-Rules:\s*"([^"]+)"/m)?.[1];
  assert.ok(path, '_headers has no Speculation-Rules header');
  const rules = JSON.parse(readFileSync(join(DIST, path), 'utf8'));
  assert.ok(rules.prefetch?.length, 'the rule file has no prefetch rule');
  assert.match(JSON.stringify(rules), /"not":\{"href_matches":"\/api\/\*"\}/);
  assert.match(
    headers,
    new RegExp(`^${path}\\n\\s+Content-Type: application/speculationrules\\+json`, 'm'),
  );
});

test('the landing page has no header, and its footer holds the links', () => {
  const html = readFileSync(join(DIST, 'index.html'), 'utf8');
  assert.ok(!/<header[\s>]/.test(html), 'the landing page has a header');
  const footer = html.slice(html.indexOf('<footer'));
  for (const href of ['/works/', '/contact/', '/imprint/', '/privacy/']) {
    assert.ok(footer.includes(`href="${href}"`), `the footer has no link to ${href}`);
  }
});

test('every other page has the logo as its header, and all pages share one footer', () => {
  const footerOf = (html: string) =>
    html
      .slice(html.indexOf('<footer'), html.indexOf('</footer>'))
      // The landing page does not link to itself.
      .replace(/<li>\s*<a href="\/">Home<\/a>\s*<\/li>/, '')
      .replace(/\s+/g, ' ')
      .replace(/> </g, '><');
  const landing = footerOf(readFileSync(join(DIST, 'index.html'), 'utf8'));
  for (const page of pages) {
    const name = relative(DIST, page);
    const html = readFileSync(page, 'utf8');
    assert.equal(footerOf(html), landing, `${name}: has its own footer`);
    if (name === 'index.html') continue;
    const header = html.match(/<header class="site-head">[\s\S]*?<\/header>/)?.[0] ?? '';
    assert.match(header, /<a href="\/" aria-label="[^"]+"/, `${name}: no logo link to the start`);
    assert.equal((header.match(/<rect\b/g) ?? []).length, 6, `${name}: the logo is not complete`);
  }
});

test('every work on the landing page has a picture with a text alternative', () => {
  const html = readFileSync(join(DIST, 'index.html'), 'utf8');
  const rows = html.match(/<article class="work-row"[\s\S]*?<\/article>/g) ?? [];
  assert.ok(rows.length > 0, 'the landing page lists no work');
  for (const row of rows) assert.match(row, /<img\b[^>]*\salt="[^"]+"/);
});

test('every text page has one page picture', () => {
  for (const name of ['contact', 'imprint', 'privacy', 'blog']) {
    const html = readFileSync(join(DIST, name, 'index.html'), 'utf8');
    assert.equal((html.match(/class="page-picture"/g) ?? []).length, 1, `${name}: one picture`);
  }
  assert.match(readFileSync(join(DIST, '404.html'), 'utf8'), /class="page-picture"/);
});

test('the two words on the landing page carry the two halves of the logo, and the halves fit', () => {
  const html = readFileSync(join(DIST, 'index.html'), 'utf8');
  const halves = html.match(/<h2 class="lockup[\s\S]*?<\/h2>/g) ?? [];
  assert.equal(halves.length, 2, 'the logo needs two halves');
  const [upper, lower] = halves.map((half) =>
    [...half.matchAll(/<rect\b[^>]*>/g)].map(([tag]) => {
      const read = (name: string) => Number(tag.match(new RegExp(`\\s${name}="([\\d.]+)"`))?.[1]);
      return { x: read('x'), y: read('y'), height: read('height') };
    }),
  );
  assert.equal(upper.length, 3);
  upper.forEach((bar, i) => {
    assert.equal(bar.x, lower[i].x, 'the bars stand above each other');
    assert.equal(lower[i].y - (bar.y + bar.height), 50, 'every gap in the icon is the same');
    assert.equal(lower[i].y + lower[i].height, 450, 'the lower bars end on one line');
  });
  // A screen reader gets the words as text, because the drawing is hidden from it.
  assert.match(halves[0], />Eugenius</);
  assert.match(halves[1], />Works</);
});
