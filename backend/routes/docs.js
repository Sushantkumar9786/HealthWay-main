/**
 * Zero-Dependency Interactive OpenAPI 3.0.3 API Explorer Routes
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis and zero external CDN dependencies.
 */

const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const OPENAPI_PATH = path.resolve(__dirname, '..', 'docs', 'openapi.json');

/**
 * Loads the OpenAPI 3.0.3 specification from disk.
 * @returns {object}
 */
function loadOpenApiSpec() {
  const raw = fs.readFileSync(OPENAPI_PATH, 'utf8');
  return JSON.parse(raw);
}

/**
 * GET /api/docs/openapi.json - Returns raw OpenAPI 3.0.3 JSON specification.
 */
router.get('/openapi.json', (req, res, next) => {
  try {
    const spec = loadOpenApiSpec();
    return res.json(spec);
  } catch (err) {
    return next(err);
  }
});

/**
 * GET /api/docs - Serves a self-contained HTML API Explorer powered by `/api/docs/openapi.json`.
 */
router.get('/', (req, res) => {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>HealthWay API Explorer (OpenAPI 3.0.3)</title>
  <style>
    :root {
      --bg: #f8fafc;
      --surface: #ffffff;
      --border: #e2e8f0;
      --text: #0f172a;
      --muted: #475569;
      --primary: #0f766e;
      --get: #0369a1;
      --post: #15803d;
      --patch: #b45309;
      --delete: #b91c1c;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.5;
    }
    header {
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 1.25rem 2rem;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
    }
    header h1 { margin: 0; font-size: 1.25rem; color: var(--primary); }
    header p { margin: 0.25rem 0 0; font-size: 0.875rem; color: var(--muted); }
    .actions { display: flex; gap: 0.75rem; align-items: center; }
    .btn {
      display: inline-block;
      padding: 0.5rem 0.875rem;
      border-radius: 0.375rem;
      font-size: 0.875rem;
      font-weight: 600;
      text-decoration: none;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      cursor: pointer;
    }
    .btn-primary { background: var(--primary); color: #ffffff; border-color: var(--primary); }
    main { max-width: 1120px; margin: 1.5rem auto; padding: 0 1.25rem 3rem; }
    .toolbar {
      display: flex;
      gap: 0.75rem;
      margin-bottom: 1.25rem;
      flex-wrap: wrap;
    }
    input[type="search"], select {
      padding: 0.55rem 0.75rem;
      border: 1px solid var(--border);
      border-radius: 0.375rem;
      font-size: 0.875rem;
      background: var(--surface);
      color: var(--text);
    }
    input[type="search"] { flex: 1; min-width: 220px; }
    .endpoint {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 0.5rem;
      margin-bottom: 0.75rem;
      overflow: hidden;
    }
    .endpoint-head {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
      cursor: pointer;
      user-select: none;
    }
    .endpoint-head:hover { background: #f1f5f9; }
    .method {
      min-width: 68px;
      text-align: center;
      font-size: 0.75rem;
      font-weight: 700;
      padding: 0.25rem 0.5rem;
      border-radius: 0.25rem;
      color: #ffffff;
      text-transform: uppercase;
    }
    .method-get { background: var(--get); }
    .method-post { background: var(--post); }
    .method-patch { background: var(--patch); }
    .method-delete { background: var(--delete); }
    .path { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.875rem; font-weight: 600; }
    .summary { color: var(--muted); font-size: 0.875rem; margin-left: auto; }
    .endpoint-body {
      display: none;
      border-top: 1px solid var(--border);
      padding: 1rem;
      background: #fcfcfd;
      font-size: 0.875rem;
    }
    .endpoint.open .endpoint-body { display: block; }
    pre {
      background: #0f172a;
      color: #e2e8f0;
      padding: 0.75rem;
      border-radius: 0.375rem;
      overflow-x: auto;
      font-size: 0.8rem;
    }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>HealthWay API Explorer</h1>
      <p id="api-meta">OpenAPI 3.0.3 Specification</p>
    </div>
    <div class="actions">
      <a class="btn" href="/api/docs/openapi.json" target="_blank" rel="noopener">View openapi.json</a>
      <a class="btn btn-primary" href="/api/health" target="_blank" rel="noopener">Health Status</a>
    </div>
  </header>
  <main>
    <div class="toolbar">
      <input id="search" type="search" placeholder="Filter endpoints by path, method, or summary..." />
      <select id="tagFilter">
        <option value="ALL">All Modules</option>
      </select>
    </div>
    <div id="endpoints">Loading API specification...</div>
  </main>
  <script>
    (function () {
      const listEl = document.getElementById('endpoints');
      const searchEl = document.getElementById('search');
      const tagEl = document.getElementById('tagFilter');
      const metaEl = document.getElementById('api-meta');
      let allItems = [];

      function render() {
        const q = (searchEl.value || '').trim().toLowerCase();
        const selectedTag = tagEl.value;
        const filtered = allItems.filter((item) => {
          const tagMatch = selectedTag === 'ALL' || item.tags.includes(selectedTag);
          const textMatch =
            !q ||
            item.path.toLowerCase().includes(q) ||
            item.method.toLowerCase().includes(q) ||
            item.summary.toLowerCase().includes(q);
          return tagMatch && textMatch;
        });

        if (filtered.length === 0) {
          listEl.innerHTML = '<p>No endpoints match the current filter.</p>';
          return;
        }

        listEl.innerHTML = '';
        filtered.forEach((item) => {
          const card = document.createElement('div');
          card.className = 'endpoint';

          const head = document.createElement('div');
          head.className = 'endpoint-head';
          head.innerHTML =
            '<span class="method method-' + item.method.toLowerCase() + '">' + item.method + '</span>' +
            '<span class="path">' + item.path + '</span>' +
            '<span class="summary">' + item.summary + '</span>';

          const body = document.createElement('div');
          body.className = 'endpoint-body';
          const canTryGet = item.method === 'GET' && !item.path.includes('{');
          body.innerHTML =
            '<p><strong>Tags:</strong> ' + (item.tags.join(', ') || 'General') + '</p>' +
            (canTryGet
              ? '<p><button type="button" class="btn try-btn">Execute GET Request</button></p><pre class="try-out" style="display:none;"></pre>'
              : '') +
            '<p><strong>Operation Schema:</strong></p>' +
            '<pre>' + JSON.stringify(item.spec, null, 2) + '</pre>';

          head.addEventListener('click', () => card.classList.toggle('open'));

          if (canTryGet) {
            const tryBtn = body.querySelector('.try-btn');
            const outEl = body.querySelector('.try-out');
            tryBtn.addEventListener('click', async () => {
              outEl.style.display = 'block';
              outEl.textContent = 'Requesting ' + item.path + '...';
              try {
                const res = await fetch(item.path);
                const text = await res.text();
                try {
                  outEl.textContent = 'HTTP ' + res.status + '\\n' + JSON.stringify(JSON.parse(text), null, 2);
                } catch (_) {
                  outEl.textContent = 'HTTP ' + res.status + '\\n' + text;
                }
              } catch (err) {
                outEl.textContent = 'Request failed: ' + err.message;
              }
            });
          }

          card.appendChild(head);
          card.appendChild(body);
          listEl.appendChild(card);
        });
      }

      fetch('/api/docs/openapi.json')
        .then((res) => res.json())
        .then((spec) => {
          metaEl.textContent = spec.info.title + ' v' + spec.info.version + ' (OpenAPI ' + spec.openapi + ')';
          const tagSet = new Set();
          Object.entries(spec.paths || {}).forEach(([pathKey, ops]) => {
            Object.entries(ops).forEach(([method, op]) => {
              const tags = Array.isArray(op.tags) ? op.tags : [];
              tags.forEach((t) => tagSet.add(t));
              allItems.push({
                path: pathKey,
                method: method.toUpperCase(),
                summary: op.summary || '',
                tags,
                spec: op
              });
            });
          });
          Array.from(tagSet).sort().forEach((tag) => {
            const opt = document.createElement('option');
            opt.value = tag;
            opt.textContent = tag;
            tagEl.appendChild(opt);
          });
          render();
        })
        .catch((err) => {
          listEl.textContent = 'Failed to load OpenAPI spec: ' + err.message;
        });

      searchEl.addEventListener('input', render);
      tagEl.addEventListener('change', render);
    })();
  </script>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.send(html);
});

module.exports = router;
