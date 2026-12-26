#!/usr/bin/env node
/**
 * Render every Mermaid diagram under diagrams/ and build the static gallery.
 *
 * - Validates all sources with mermaid-cli (mmdc).
 * - Renders SVG for every diagram and PNG for examples.
 * - Copies raw .mmd sources and writes catalog.json + index.html into dist/.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VALIDATE_ONLY = process.argv.includes('--validate-only');
const MMDC = path.join(ROOT, 'node_modules', '.bin', 'mmdc');
const LIVE_EDITOR_URL = process.env.MERMAID_LIVE_EDITOR_URL || 'https://mermaid.dummysui.monster';
const KROKI_URL = process.env.KROKI_URL || 'https://kroki.dummysui.monster';

const SOURCE_DIRS = [
  { dir: path.join(ROOT, 'diagrams', 'examples'), category: 'Example' },
  { dir: path.join(ROOT, 'diagrams', 'templates'), category: 'Template' }
];

function fail(message) {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return walk(full);
      return entry.name.endsWith('.mmd') ? [full] : [];
    })
    .sort();
}

function parseMeta(content, fallbackCategory) {
  const meta = { category: fallbackCategory };
  for (const line of content.split(/\r?\n/).slice(0, 30)) {
    const match = line.match(/^%%\s*(title|description|category|png)\s*:\s*(.+?)\s*$/i);
    if (match) meta[match[1].toLowerCase()] = match[2];
  }
  return meta;
}

function slugify(relativePath) {
  return relativePath
    .replace(/\\/g, '/')
    .replace(/\.mmd$/, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
}

function titleCase(value) {
  return value
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ');
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

function findBrowser() {
  const candidates = [
    process.env.PUPPETEER_EXECUTABLE_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser'
  ].filter(Boolean);
  return candidates.find((candidate) => fs.existsSync(candidate)) || null;
}

function render(input, output, puppeteerConfig, { png = false } = {}) {
  const args = [
    '-i',
    input,
    '-o',
    output,
    '-b',
    'white',
    '-p',
    puppeteerConfig
  ];
  if (png) args.push('-s', '2');
  const result = spawnSync(MMDC, args, {
    cwd: ROOT,
    encoding: 'utf8',
    timeout: 90_000
  });
  if (result.error) {
    throw new Error(`${path.relative(ROOT, input)}: ${result.error.message}`);
  }
  if (result.status !== 0) {
    const detail = [result.stdout, result.stderr].filter(Boolean).join('\n').trim();
    throw new Error(`${path.relative(ROOT, input)} failed (mmdc exit ${result.status}):\n${detail}`);
  }
  if (!fs.existsSync(output) || fs.statSync(output).size === 0) {
    throw new Error(`${path.relative(ROOT, input)} produced no output at ${output}`);
  }
}

function buildGallery(docs) {
  const categories = [...new Set(docs.map((doc) => doc.category))];
  const cards = docs
    .map((doc) => {
      const description = doc.description
        ? `<p class="description">${escapeHtml(doc.description)}</p>`
        : '';
      const pngLink = doc.hasPng
        ? `<a href="${doc.png}" target="_blank" rel="noopener">PNG</a>`
        : '';
      return `
        <article class="card" data-category="${escapeHtml(doc.category)}" data-search="${escapeHtml(
          `${doc.title} ${doc.description} ${doc.category}`.toLowerCase()
        )}">
          <div class="card-head">
            <span class="badge badge-${escapeHtml(doc.category.toLowerCase())}">${escapeHtml(
              doc.category
            )}</span>
            <h2>${escapeHtml(doc.title)}</h2>
          </div>
          ${description}
          <a class="diagram-link" href="${doc.svg}" target="_blank" rel="noopener" title="Open SVG">
            <img src="${doc.svg}" alt="${escapeHtml(doc.title)}" loading="lazy" />
          </a>
          <div class="actions">
            <a href="${doc.svg}" target="_blank" rel="noopener">SVG</a>
            ${pngLink}
            <a href="${doc.source}" target="_blank" rel="noopener">.mmd</a>
          </div>
          <details>
            <summary>Mermaid source</summary>
            <pre><code>${escapeHtml(doc.content)}</code></pre>
          </details>
        </article>`;
    })
    .join('\n');

  const filterButtons = categories
    .map(
      (category) =>
        `<button type="button" class="filter active" data-filter="${escapeHtml(
          category
        )}">${escapeHtml(category)}s</button>`
    )
    .join('\n        ');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Mermaid Architecture Toolkit</title>
  <style>
    :root {
      --bg: #f6f7f9;
      --surface: #ffffff;
      --ink: #16212e;
      --muted: #5a6777;
      --line: #dfe5ec;
      --brand: #0f4c81;
      --brand-soft: #e8f1fb;
      --example: #6a1b9a;
      --example-soft: #f4eaf9;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--ink);
      line-height: 1.5;
    }
    header {
      background: linear-gradient(135deg, #0b2c4d 0%, #0f4c81 55%, #16739c 100%);
      color: #fff;
      padding: 2.5rem 1.5rem 2rem;
    }
    .wrap { max-width: 1360px; margin: 0 auto; }
    header h1 { margin: 0 0 0.4rem; font-size: clamp(1.65rem, 3vw, 2.4rem); letter-spacing: -0.02em; }
    header p { margin: 0; max-width: 760px; color: #d7e8f7; }
    header nav { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 1.15rem; }
    header nav a {
      color: #fff;
      text-decoration: none;
      border: 1px solid rgba(255,255,255,0.35);
      border-radius: 999px;
      padding: 0.32rem 0.85rem;
      font-size: 0.86rem;
      background: rgba(255,255,255,0.09);
    }
    header nav a:hover { background: rgba(255,255,255,0.2); }
    main { padding: 1.4rem 1.5rem 3rem; }
    .toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
      align-items: center;
      margin-bottom: 1.2rem;
    }
    .toolbar input {
      flex: 1 1 260px;
      max-width: 420px;
      padding: 0.62rem 0.8rem;
      border: 1px solid var(--line);
      border-radius: 10px;
      font-size: 0.95rem;
      background: var(--surface);
    }
    button.filter {
      border: 1px solid var(--line);
      background: var(--surface);
      color: var(--ink);
      border-radius: 999px;
      padding: 0.48rem 0.9rem;
      cursor: pointer;
      font-size: 0.82rem;
      font-weight: 600;
    }
    button.filter.active { background: var(--brand); border-color: var(--brand); color: #fff; }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(420px, 1fr));
      gap: 1.15rem;
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 1rem;
      box-shadow: 0 4px 16px rgba(16, 33, 51, 0.05);
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
      min-width: 0;
    }
    .card[hidden] { display: none; }
    .card-head { display: flex; flex-direction: column; gap: 0.35rem; }
    .card h2 { margin: 0; font-size: 1.05rem; letter-spacing: -0.01em; }
    .description { margin: 0; color: var(--muted); font-size: 0.86rem; }
    .badge {
      align-self: flex-start;
      font-size: 0.68rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      border-radius: 999px;
      padding: 0.16rem 0.55rem;
      background: var(--brand-soft);
      color: var(--brand);
    }
    .badge-example { background: var(--example-soft); color: var(--example); }
    .diagram-link {
      display: block;
      border: 1px solid var(--line);
      border-radius: 10px;
      background: #fff;
      padding: 0.5rem;
      overflow: hidden;
    }
    .diagram-link img { display: block; width: 100%; height: auto; max-height: 520px; object-fit: contain; }
    .actions { display: flex; gap: 0.55rem; flex-wrap: wrap; }
    .actions a {
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--brand);
      border: 1px solid var(--line);
      border-radius: 8px;
      padding: 0.24rem 0.55rem;
      text-decoration: none;
    }
    .actions a:hover { background: var(--brand-soft); }
    details { border-top: 1px dashed var(--line); padding-top: 0.55rem; }
    summary { cursor: pointer; font-size: 0.82rem; font-weight: 600; color: var(--muted); }
    pre {
      margin: 0.55rem 0 0;
      padding: 0.75rem;
      border-radius: 10px;
      background: #0f1720;
      color: #e6edf5;
      font-size: 0.74rem;
      overflow: auto;
      max-height: 320px;
    }
    .empty { color: var(--muted); margin: 1rem 0; }
    footer { color: var(--muted); font-size: 0.8rem; padding: 0 1.5rem 2rem; text-align: center; }
    @media (max-width: 720px) {
      .grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <header>
    <div class="wrap">
      <h1>Mermaid Architecture Toolkit</h1>
      <p>Template library and rendered examples for solutions architecture. Every diagram is validated and rendered by Mermaid CLI in CI.</p>
      <nav>
        <a href="${escapeHtml(LIVE_EDITOR_URL)}" target="_blank" rel="noopener">Mermaid Live Editor</a>
        <a href="${escapeHtml(KROKI_URL)}" target="_blank" rel="noopener">Kroki Renderer</a>
      </nav>
    </div>
  </header>
  <main class="wrap">
    <div class="toolbar">
      <input id="search" type="search" placeholder="Search diagrams..." aria-label="Search diagrams" />
      ${filterButtons}
      <button type="button" class="filter active" data-filter="all">All</button>
    </div>
    <div id="grid" class="grid">
${cards}
    </div>
    <p id="empty" class="empty" hidden>No diagrams match your search.</p>
  </main>
  <footer>Generated from diagrams/ by scripts/render.mjs</footer>
  <script>
    const search = document.getElementById('search');
    const cards = [...document.querySelectorAll('.card')];
    const empty = document.getElementById('empty');
    let activeFilter = 'all';
    function applyFilters() {
      const query = search.value.trim().toLowerCase();
      let visible = 0;
      for (const card of cards) {
        const matchesFilter = activeFilter === 'all' || card.dataset.category === activeFilter;
        const matchesSearch = !query || card.dataset.search.includes(query);
        const show = matchesFilter && matchesSearch;
        card.hidden = !show;
        if (show) visible += 1;
      }
      empty.hidden = visible > 0;
    }
    search.addEventListener('input', applyFilters);
    for (const button of document.querySelectorAll('button.filter')) {
      button.addEventListener('click', () => {
        activeFilter = button.dataset.filter;
        for (const other of document.querySelectorAll('button.filter')) {
          other.classList.toggle('active', other === button);
        }
        applyFilters();
      });
    }
    applyFilters();
  </script>
</body>
</html>
`;
}

function main() {
  if (!fs.existsSync(MMDC)) {
    fail(`mermaid-cli not found at ${MMDC}. Run "npm ci" first.`);
  }

  const docs = [];
  const seenIds = new Set();

  for (const source of SOURCE_DIRS) {
    for (const input of walk(source.dir)) {
      const content = fs.readFileSync(input, 'utf8');
      const relative = path.relative(path.join(ROOT, 'diagrams'), input);
      const meta = parseMeta(content, source.category);
      const id = slugify(relative);
      if (seenIds.has(id)) fail(`duplicate diagram id: ${id}`);
      seenIds.add(id);
      const fallbackTitle = titleCase(path.basename(input, '.mmd'));
      docs.push({
        id,
        input,
        relative,
        content,
        title: meta.title || fallbackTitle,
        description: meta.description || '',
        category: meta.category || source.category,
        hasPng: meta.png ? meta.png.toLowerCase() === 'true' : source.category === 'Example',
        svg: `svg/${id}.svg`,
        png: `png/${id}.png`,
        source: `source/${id}.mmd`
      });
    }
  }

  if (docs.length === 0) fail('no .mmd files found under diagrams/');

  docs.sort((a, b) => {
    if (a.category !== b.category) return a.category === 'Example' ? -1 : 1;
    return a.title.localeCompare(b.title);
  });

  const outRoot = VALIDATE_ONLY
    ? fs.mkdtempSync(path.join(os.tmpdir(), 'mermaid-gallery-'))
    : path.join(ROOT, 'dist');
  fs.rmSync(outRoot, { recursive: true, force: true });
  for (const subdir of ['svg', 'png', 'source']) {
    fs.mkdirSync(path.join(outRoot, subdir), { recursive: true });
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mermaid-puppeteer-'));
  const puppeteerConfigPath = path.join(tmpDir, 'puppeteer-config.json');
  const browser = findBrowser();
  const launchOptions = {
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  };
  if (browser) {
    launchOptions.executablePath = browser;
    console.log(`Using browser: ${browser}`);
  }
  fs.writeFileSync(puppeteerConfigPath, JSON.stringify(launchOptions, null, 2));

  try {
    for (const doc of docs) {
      console.log(`Rendering ${doc.id} (${doc.category})`);
      render(doc.input, path.join(outRoot, doc.svg), puppeteerConfigPath);
      if (doc.hasPng) {
        render(doc.input, path.join(outRoot, doc.png), puppeteerConfigPath, { png: true });
      }
      if (!VALIDATE_ONLY) {
        fs.copyFileSync(doc.input, path.join(outRoot, doc.source));
      }
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  if (VALIDATE_ONLY) {
    fs.rmSync(outRoot, { recursive: true, force: true });
    console.log(`Validated ${docs.length} Mermaid diagrams.`);
    return;
  }

  fs.writeFileSync(
    path.join(outRoot, 'catalog.json'),
    JSON.stringify(
      docs.map((doc) => ({
        id: doc.id,
        title: doc.title,
        description: doc.description,
        category: doc.category,
        svg: doc.svg,
        png: doc.hasPng ? doc.png : null,
        source: doc.source
      })),
      null,
      2
    ) + '\n'
  );
  fs.writeFileSync(path.join(outRoot, 'index.html'), buildGallery(docs));
  console.log(`Built gallery with ${docs.length} diagrams in ${path.relative(ROOT, outRoot)}/`);
}

try {
  main();
} catch (error) {
  fail(error.message);
}
