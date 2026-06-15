function esc(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

fetch('draw.json?v=' + Date.now())
  .then(r => r.json())
  .then(data => {
    buildSeeds(data);
    buildResults(data);
    buildFunnies(data);
  })
  .catch(e => {
    document.getElementById('tab-seeds').innerHTML =
      `<div class="no-results">Error loading data: ${esc(e.message)}</div>`;
  });

function buildSeeds(data) {
  const panel = document.getElementById('tab-seeds');
  const ms = data.seeds?.ms || [];
  const ws = data.seeds?.ws || [];

  let html = '';

  html += '<div class="section-header">Men\'s Singles</div>';
  html += '<table><thead><tr><th style="width:48px">#</th><th>Player</th><th style="width:80px">Nat.</th></tr></thead><tbody>';
  ms.forEach(p => {
    const tbd = !p.name || p.name === 'TBD';
    html += `<tr class="seed-${p.seed}">
      <td class="seed-num">${p.seed}</td>
      <td class="seed-name${tbd ? ' tbd' : ''}">${tbd ? 'TBD' : esc(p.name)}</td>
      <td class="seed-nat">${p.nationality ? esc(p.nationality) : ''}</td>
    </tr>`;
  });
  html += '</tbody></table>';

  html += '<div class="section-header ws">Women\'s Singles</div>';
  html += '<table><thead><tr><th style="width:48px">#</th><th>Player</th><th style="width:80px">Nat.</th></tr></thead><tbody>';
  ws.forEach(p => {
    const tbd = !p.name || p.name === 'TBD';
    html += `<tr class="seed-${p.seed}">
      <td class="seed-num">${p.seed}</td>
      <td class="seed-name${tbd ? ' tbd' : ''}">${tbd ? 'TBD' : esc(p.name)}</td>
      <td class="seed-nat">${p.nationality ? esc(p.nationality) : ''}</td>
    </tr>`;
  });
  html += '</tbody></table>';

  if (!ms.length && !ws.length) {
    panel.innerHTML = '<div class="no-results">Seeds not yet announced.</div>';
    return;
  }
  panel.innerHTML = html;
}

function buildResults(data) {
  const panel = document.getElementById('tab-results');
  const results = data.results || [];

  if (!results.length) {
    panel.innerHTML = '<div class="no-results">No results yet — check back once play begins.</div>';
    return;
  }

  let html = '<table><thead><tr>';
  html += '<th style="width:38%;text-align:right">Player</th>';
  html += '<th style="width:80px;text-align:center">Score</th>';
  html += '<th style="width:38%">Player</th>';
  html += '<th style="width:60px">Event</th>';
  html += '<th>Round</th>';
  html += '</tr></thead><tbody>';

  let lastEvent = null;
  results.forEach(r => {
    if (r.event !== lastEvent) {
      html += `<tr><td colspan="5" style="padding:0"><div class="section-header${r.event === 'WS' ? ' ws' : ''}">${esc(r.event === 'WS' ? "Women's Singles" : "Men's Singles")}</div></td></tr>`;
      lastEvent = r.event;
    }
    const highlight = (data.highlight_links || {})[r.id];
    const scoreHtml = `<span class="score">${esc(r.score || '')}</span>`;
    html += `<tr>
      <td class="rt-left">${esc(r.player1 || '')}</td>
      <td class="rt-score">${highlight ? `<a href="${esc(highlight)}" target="_blank" rel="noopener">${scoreHtml}</a>` : scoreHtml}</td>
      <td class="rt-right">${esc(r.player2 || '')}</td>
      <td><span class="event-badge">${esc(r.event || '')}</span></td>
      <td class="round">${esc(r.round || '')}</td>
    </tr>`;
  });

  html += '</tbody></table>';
  panel.innerHTML = html;
}

function buildFunnies(data) {
  const panel = document.getElementById('tab-funnies');
  const funnies = data.funnies || [];
  const highlights = data.highlight_links || [];

  const allItems = [
    ...funnies,
    ...(Array.isArray(highlights) ? highlights.map(l =>
      typeof l === 'string' ? { description: l, url: l } : l
    ) : []),
  ];

  if (!allItems.length) {
    panel.innerHTML = '<div class="no-results">Nothing here yet — give it time.</div>';
    return;
  }

  let html = '';
  allItems.forEach(f => {
    const title = esc(f.headline || f.description || f.title || '');
    const hasUrl = !!f.url;
    html += '<div class="funny-item">';
    if (hasUrl) {
      html += `<a class="funny-headline" href="${esc(f.url)}" target="_blank" rel="noopener">${title}</a>`;
    } else {
      html += `<div class="funny-headline no-link">${title}</div>`;
    }
    if (f.summary) html += `<p class="funny-meta">${esc(f.summary)}</p>`;
    if (f.source) html += `<p class="funny-meta">${esc(f.source)}</p>`;
    html += '</div>';
  });

  panel.innerHTML = html;
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    history.replaceState(null, '', '#' + btn.dataset.tab);
  });
});

const hash = location.hash.replace('#', '');
if (['seeds', 'results', 'funnies'].includes(hash)) {
  document.querySelector(`[data-tab="${hash}"]`)?.click();
}
