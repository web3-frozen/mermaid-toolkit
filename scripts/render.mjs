#!/usr/bin/env node
/**
 * Render every Mermaid diagram under diagrams/ and build the static gallery
 * plus one architecture-explanation page per diagram.
 *
 * Every diagrams/**&#47;*.mmd requires a sibling .md architecture explanation.
 * - Validates all sources with mermaid-cli (mmdc).
 * - Renders SVG for every diagram and PNG for examples.
 * - Copies raw .mmd/.md sources and writes catalog.json, index.html, and
 *   diagram/<id>.html into dist/.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VALIDATE_ONLY = process.argv.includes('--validate-only');
const MMDC = path.join(ROOT, 'node_modules', '.bin', 'mmdc');
const LIVE_EDITOR_URL = process.env.MERMAID_LIVE_EDITOR_URL || 'https://mermaid.dummysui.monster';
const KROKI_URL = process.env.KROKI_URL || 'https://kroki.dummysui.monster';

const SOURCE_DIRS = [
  { dir: path.join(ROOT, 'diagrams', 'examples'), category: 'Example' },
  { dir: path.join(ROOT, 'diagrams', 'templates'), category: 'Template' },
  { dir: path.join(ROOT, 'diagrams', 'aws-well-architected', 'phase1'), category: 'WA Phase 1' },
  { dir: path.join(ROOT, 'diagrams', 'aws-well-architected', 'phase2'), category: 'WA Phase 2' },
  { dir: path.join(ROOT, 'diagrams', 'aws-well-architected', 'phase3'), category: 'WA Phase 3' }
];

const CATEGORY_ORDER = ['Example', 'Template', 'WA Phase 1', 'WA Phase 2', 'WA Phase 3'];
const CATEGORY_LABELS = { Example: 'Examples', Template: 'Templates' };

marked.setOptions({ gfm: true, breaks: false });

const STYLES = `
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
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;
      background: var(--bg);
      color: var(--ink);
      line-height: 1.6;
    }
    a { color: var(--brand); }
    header {
      background: linear-gradient(135deg, #0b2c4d 0%, #0f4c81 55%, #16739c 100%);
      color: #fff;
      padding: 2.5rem 1.5rem 2rem;
    }
    .wrap { max-width: 1440px; margin: 0 auto; }
    header h1 { margin: 0 0 0.4rem; font-size: clamp(1.65rem, 3vw, 2.4rem); letter-spacing: -0.02em; line-height: 1.2; }
    header p { margin: 0; max-width: 820px; color: #d7e8f7; }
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
    button.filter, .button {
      border: 1px solid var(--line);
      background: var(--surface);
      color: var(--ink);
      border-radius: 999px;
      padding: 0.48rem 0.9rem;
      cursor: pointer;
      font-size: 0.82rem;
      font-weight: 600;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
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
    .card h2 a { color: inherit; text-decoration: none; }
    .card h2 a:hover { color: var(--brand); }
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
      text-decoration: none;
    }
    .badge-example { background: var(--example-soft); color: var(--example); }
    .badge-wa-phase-1 { background: #e8f5e9; color: #1b5e20; }
    .badge-wa-phase-2 { background: #e3f2fd; color: #0d47a1; }
    .badge-wa-phase-3 { background: #fff3e0; color: #bf360c; }
    .diagram-link {
      display: block;
      border: 1px solid var(--line);
      border-radius: 10px;
      background: #fff;
      padding: 0.5rem;
      overflow: hidden;
    }
    .diagram-link img { display: block; width: 100%; height: auto; max-height: 520px; object-fit: contain; }
    .actions { display: flex; gap: 0.55rem; flex-wrap: wrap; align-items: center; }
    .actions a, .actions button {
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--brand);
      border: 1px solid var(--line);
      border-radius: 8px;
      padding: 0.24rem 0.55rem;
      text-decoration: none;
      background: var(--surface);
      cursor: pointer;
    }
    .actions a:hover, .actions button:hover { background: var(--brand-soft); }
    .actions a.primary { background: var(--brand); border-color: var(--brand); color: #fff; }
    .actions a.primary:hover { filter: brightness(1.08); }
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
      line-height: 1.45;
    }
    code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace; }
    .empty { color: var(--muted); margin: 1rem 0; }
    footer { color: var(--muted); font-size: 0.8rem; padding: 0 1.5rem 2rem; text-align: center; }
    @media (max-width: 720px) {
      .grid { grid-template-columns: 1fr; }
    }

    /* Detail / one-pager page */
    .detail-hero { padding: 1.5rem 1.5rem 1.7rem; }
    .back-link {
      display: inline-block;
      color: #d7e8f7;
      text-decoration: none;
      font-size: 0.86rem;
      margin-bottom: 0.85rem;
    }
    .back-link:hover { color: #fff; text-decoration: underline; }
    .detail-hero h1 { margin-top: 0.45rem; }
    .detail-hero .description-hero { margin-top: 0.55rem; }
    .detail-actions { display: flex; flex-wrap: wrap; gap: 0.55rem; margin-top: 1rem; }
    .detail-actions a, .detail-actions button {
      color: #fff;
      border: 1px solid rgba(255,255,255,0.35);
      background: rgba(255,255,255,0.1);
      border-radius: 999px;
      padding: 0.34rem 0.8rem;
      font-size: 0.82rem;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
    }
    .detail-actions a:hover, .detail-actions button:hover { background: rgba(255,255,255,0.22); }
    .detail-main { padding-top: 1.5rem; }
    .detail-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.08fr) minmax(360px, 0.92fr);
      gap: 1.35rem;
      align-items: start;
    }
    .diagram-panel {
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 1rem;
      box-shadow: 0 4px 16px rgba(16, 33, 51, 0.05);
    }
    .diagram-panel a { display: block; }
    .diagram-panel img {
      display: block;
      width: 100%;
      height: auto;
      background: #fff;
      border-radius: 8px;
    }
    .diagram-caption { margin: 0.65rem 0 0; color: var(--muted); font-size: 0.8rem; }
    .explanation {
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 1.25rem 1.5rem 1.6rem;
      box-shadow: 0 4px 16px rgba(16, 33, 51, 0.05);
      min-width: 0;
    }
    .toc {
      border: 1px solid var(--line);
      background: #f8fafc;
      border-radius: 12px;
      padding: 0.85rem 1rem;
      margin-bottom: 1.2rem;
    }
    .toc-title { margin: 0 0 0.4rem; font-size: 0.78rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); }
    .toc ul { margin: 0; padding-left: 1.05rem; font-size: 0.86rem; }
    .toc li { margin: 0.16rem 0; }
    .toc .toc-level-3 { margin-left: 1rem; list-style-type: circle; }
    .markdown-body > :first-child { margin-top: 0; }
    .markdown-body h2 { margin: 1.45rem 0 0.55rem; font-size: 1.12rem; line-height: 1.35; border-bottom: 1px solid var(--line); padding-bottom: 0.32rem; scroll-margin-top: 1rem; }
    .markdown-body h3 { margin: 1.15rem 0 0.45rem; font-size: 0.98rem; scroll-margin-top: 1rem; }
    .markdown-body p { margin: 0.55rem 0; font-size: 0.92rem; }
    .markdown-body ul, .markdown-body ol { margin: 0.5rem 0; padding-left: 1.35rem; font-size: 0.92rem; }
    .markdown-body li { margin: 0.26rem 0; }
    .markdown-body strong { color: #0d2f4d; }
    .markdown-body code { background: #eef2f6; color: #17324d; border-radius: 5px; padding: 0.08rem 0.32rem; font-size: 0.84em; }
    .markdown-body pre code { background: transparent; color: inherit; padding: 0; }
    .markdown-body blockquote {
      margin: 0.8rem 0;
      padding: 0.55rem 0.85rem;
      border-left: 3px solid var(--brand);
      background: #f5f9fd;
      color: #33475b;
      font-size: 0.88rem;
    }
    .markdown-body blockquote p { margin: 0.2rem 0; }
    .markdown-body table { width: 100%; border-collapse: collapse; margin: 0.7rem 0; font-size: 0.84rem; }
    .markdown-body th, .markdown-body td { border: 1px solid var(--line); padding: 0.42rem 0.55rem; text-align: left; vertical-align: top; }
    .markdown-body th { background: #f2f6fa; font-weight: 700; }
    .markdown-body hr { border: 0; border-top: 1px solid var(--line); margin: 1.2rem 0; }
    @media (max-width: 980px) {
      .detail-grid { grid-template-columns: 1fr; }
    }
    @media print {
      @page { margin: 14mm; }
      body { background: #fff; color: #111; }
      header { background: #fff !important; color: #111; padding: 0 0 1rem; border-bottom: 1px solid #ccc; }
      header p { color: #333; }
      .back-link, .detail-actions, .toc { display: none !important; }
      .wrap { max-width: none; }
      main { padding: 0; }
      .detail-grid { display: block; }
      .diagram-panel { border: none; box-shadow: none; padding: 0; margin-bottom: 1.5rem; break-after: page; }
      .explanation { border: none; box-shadow: none; padding: 0; }
      .markdown-body h2, .markdown-body h3 { break-after: avoid; }
      .markdown-body table, .markdown-body pre, .markdown-body blockquote { break-inside: avoid; }
      footer { display: none; }
    }
`;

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

function categoryClass(category) {
  return String(category)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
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
  const args = ['-i', input, '-o', output, '-b', 'white', '-p', puppeteerConfig];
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

function renderMarkdown(markdown) {
  const toc = [];
  const html = marked.parse(markdown).replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_match, level, inner) => {
    const text = inner.replace(/<[^>]+>/g, '').trim();
    const id = `section-${toc.length + 1}`;
    toc.push({ id, level: Number(level), text });
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });
  return { html, toc };
}

function buildToc(toc) {
  if (!toc.length) return '';
  return `<nav class="toc" aria-label="Table of contents">
        <p class="toc-title">目錄</p>
        <ul>
          ${toc.map((item) => `<li class="toc-level-${item.level}"><a href="#${item.id}">${item.text}</a></li>`).join('\n          ')}
        </ul>
      </nav>`;
}

function buildGallery(docs) {
  const categories = [...new Set(docs.map((doc) => doc.category))];
  const cards = docs
    .map((doc) => {
      const description = doc.description
        ? `<p class="description">${escapeHtml(doc.description)}</p>`
        : '';
      const pngLink = doc.hasPng ? `<a href="${doc.png}" target="_blank" rel="noopener">PNG</a>` : '';
      return `
        <article class="card" data-category="${escapeHtml(doc.category)}" data-search="${escapeHtml(
          `${doc.title} ${doc.description} ${doc.category}`.toLowerCase()
        )}">
          <div class="card-head">
            <span class="badge badge-${escapeHtml(categoryClass(doc.category))}">${escapeHtml(
              doc.category
            )}</span>
            <h2><a href="${doc.detail}">${escapeHtml(doc.title)}</a></h2>
          </div>
          ${description}
          <a class="diagram-link" href="${doc.detail}" title="Open architecture explanation">
            <img src="${doc.svg}" alt="${escapeHtml(doc.title)}" loading="lazy" />
          </a>
          <div class="actions">
            <a class="primary" href="${doc.detail}">架構解讀</a>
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
        )}">${escapeHtml(CATEGORY_LABELS[category] || category)}</button>`
    )
    .join('\n      ');

  return `<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Mermaid Architecture Toolkit</title>
  <style>${STYLES}</style>
</head>
<body>
  <header>
    <div class="wrap">
      <h1>Mermaid Architecture Toolkit</h1>
      <p>Template library and rendered examples for solutions architecture. Every diagram is validated and rendered by Mermaid CLI in CI, with a structured architecture explanation.</p>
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

function buildDetailPage(doc) {
  const pngLink = doc.hasPng
    ? `<a href="../${doc.png}" target="_blank" rel="noopener">PNG</a>`
    : '';
  const sourceMdLink = `<a href="../source/${doc.id}.md" target="_blank" rel="noopener">說明 .md</a>`;
  return `<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(doc.title)} — Mermaid Architecture Toolkit</title>
  <style>${STYLES}</style>
</head>
<body>
  <header class="detail-hero">
    <div class="wrap">
      <a class="back-link" href="../index.html">← Back to gallery</a>
      <div><span class="badge badge-${escapeHtml(categoryClass(doc.category))}">${escapeHtml(
        doc.category
      )}</span></div>
      <h1>${escapeHtml(doc.title)}</h1>
      ${doc.description ? `<p class="description-hero">${escapeHtml(doc.description)}</p>` : ''}
      <div class="detail-actions">
        <a href="../${doc.svg}" target="_blank" rel="noopener">SVG</a>
        ${pngLink}
        <a href="../source/${doc.id}.mmd" target="_blank" rel="noopener">Mermaid .mmd</a>
        ${sourceMdLink}
        <button type="button" onclick="window.print()">Print / Save PDF</button>
      </div>
    </div>
  </header>
  <main class="wrap detail-main">
    <div class="detail-grid">
      <section class="diagram-panel" aria-label="Architecture diagram">
        <a href="../${doc.svg}" target="_blank" rel="noopener">
          <img src="../${doc.svg}" alt="${escapeHtml(doc.title)}" />
        </a>
        <p class="diagram-caption">點擊圖片可開啟原始 SVG；右側為架構解釋與設計取捨，可用 Print / Save PDF 輸出 one-pager。</p>
      </section>
      <article class="explanation markdown-body">
        ${buildToc(doc.toc)}
        ${doc.explanationHtml}
      </article>
    </div>
  </main>
  <footer>Generated from diagrams/ by scripts/render.mjs</footer>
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

      const explanationPath = input.replace(/\.mmd$/, '.md');
      if (!fs.existsSync(explanationPath)) {
        fail(
          `missing architecture explanation for ${relative}: expected ${path.relative(ROOT, explanationPath)}`
        );
      }
      const explanationMarkdown = fs.readFileSync(explanationPath, 'utf8');
      const { html: explanationHtml, toc } = renderMarkdown(explanationMarkdown);

      const fallbackTitle = titleCase(path.basename(input, '.mmd'));
      docs.push({
        id,
        input,
        explanationPath,
        relative,
        content,
        title: meta.title || fallbackTitle,
        description: meta.description || '',
        category: meta.category || source.category,
        hasPng: meta.png ? meta.png.toLowerCase() === 'true' : source.category === 'Example',
        svg: `svg/${id}.svg`,
        png: `png/${id}.png`,
        source: `source/${id}.mmd`,
        detail: `diagram/${id}.html`,
        explanationHtml,
        toc
      });
    }
  }

  if (docs.length === 0) fail('no .mmd files found under diagrams/');

  docs.sort((a, b) => {
    if (a.category !== b.category) {
      const aIndex = CATEGORY_ORDER.indexOf(a.category);
      const bIndex = CATEGORY_ORDER.indexOf(b.category);
      return (aIndex === -1 ? 999 : aIndex) - (bIndex === -1 ? 999 : bIndex);
    }
    return a.title.localeCompare(b.title);
  });

  const outRoot = VALIDATE_ONLY
    ? fs.mkdtempSync(path.join(os.tmpdir(), 'mermaid-gallery-'))
    : path.join(ROOT, 'dist');
  fs.rmSync(outRoot, { recursive: true, force: true });
  for (const subdir of ['svg', 'png', 'source', 'diagram']) {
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
        fs.copyFileSync(doc.explanationPath, path.join(outRoot, 'source', `${doc.id}.md`));
      }
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  if (VALIDATE_ONLY) {
    fs.rmSync(outRoot, { recursive: true, force: true });
    console.log(`Validated ${docs.length} Mermaid diagrams with architecture explanations.`);
    return;
  }

  for (const doc of docs) {
    fs.writeFileSync(path.join(outRoot, 'diagram', `${doc.id}.html`), buildDetailPage(doc));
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
        source: doc.source,
        detail: doc.detail,
        explanationSource: `source/${doc.id}.md`
      })),
      null,
      2
    ) + '\n'
  );
  fs.writeFileSync(path.join(outRoot, 'index.html'), buildGallery(docs));
  console.log(`Built gallery with ${docs.length} diagrams + ${docs.length} explanation pages in ${path.relative(ROOT, outRoot)}/`);
}

try {
  main();
} catch (error) {
  fail(error.message);
}
