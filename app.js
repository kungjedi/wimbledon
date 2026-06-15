(async () => {
  const data = await fetch('draw.json').then(r => r.json());

  const tabs = {
    seeds:   document.getElementById('tab-seeds'),
    results: document.getElementById('tab-results'),
    funnies: document.getElementById('tab-funnies'),
  };
  const panels = {
    seeds:   document.getElementById('panel-seeds'),
    results: document.getElementById('panel-results'),
    funnies: document.getElementById('panel-funnies'),
  };

  function showTab(name) {
    for (const k of Object.keys(tabs)) {
      tabs[k].classList.toggle('active', k === name);
      panels[k].hidden = k !== name;
    }
    history.replaceState(null, '', `#${name}`);
  }

  for (const [name, btn] of Object.entries(tabs)) {
    btn.addEventListener('click', () => showTab(name));
  }

  // ── Seeds ────────────────────────────────────────────────
  function buildSeedsTable(seeds) {
    if (!seeds?.length) return '<p class="empty">Seeds not yet announced.</p>';
    const rows = seeds.map(p => {
      const tbd = p.name === 'TBD' || !p.name;
      return `<tr class="seed-${p.seed}">
        <td class="seed-num">${p.seed}</td>
        <td class="seed-name${tbd ? ' tbd' : ''}">${tbd ? 'TBD' : escHtml(p.name)}</td>
        <td class="seed-nat">${p.nationality ? escHtml(p.nationality) : ''}</td>
      </tr>`;
    }).join('');
    return `<table class="seeds-table">
      <thead><tr>
        <th style="text-align:right">#</th>
        <th>Player</th>
        <th>Nat.</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
  }

  panels.seeds.innerHTML = `
    <div class="seeds-grid">
      <div class="seeds-table-wrap">
        <h2>Men's Singles</h2>
        ${buildSeedsTable(data.seeds?.ms)}
      </div>
      <div class="seeds-table-wrap">
        <h2>Women's Singles</h2>
        ${buildSeedsTable(data.seeds?.ws)}
      </div>
    </div>`;

  // ── Results ──────────────────────────────────────────────
  if (!data.results?.length) {
    panels.results.innerHTML = '<p class="empty">No results yet — check back once play begins.</p>';
  } else {
    panels.results.innerHTML = data.results.map(r => `
      <div class="result-card">
        <div class="result-round">${escHtml(r.event || '')} · ${escHtml(r.round || '')}</div>
        <div class="result-match">
          <span class="${r.winner === r.player1 ? 'winner' : ''}">${escHtml(r.player1 || '')}</span>
          <span style="color:var(--text-muted)"> def. </span>
          <span class="${r.winner === r.player2 ? 'winner' : ''}">${escHtml(r.player2 || '')}</span>
        </div>
        <div class="result-score">${escHtml(r.score || '')}</div>
      </div>`).join('');
  }

  // ── Funnies ──────────────────────────────────────────────
  const allFunnies = [
    ...(data.funnies || []),
    ...(data.highlight_links || []).map(l =>
      typeof l === 'string' ? {url: l, description: l} : l
    ),
  ];

  if (!allFunnies.length) {
    panels.funnies.innerHTML = '<p class="empty">Nothing here yet — the tournament has barely started!</p>';
  } else {
    panels.funnies.innerHTML = allFunnies.map(f => `
      <div class="funny-card">
        <div class="funny-desc">${escHtml(f.description || f.title || '')}</div>
        ${f.url ? `<div class="funny-meta"><a href="${escHtml(f.url)}" target="_blank" rel="noopener">${escHtml(f.url)}</a></div>` : ''}
        ${f.source ? `<div class="funny-meta">${escHtml(f.source)}</div>` : ''}
      </div>`).join('');
  }

  // ── Initial tab ──────────────────────────────────────────
  const hash = location.hash.replace('#', '');
  showTab(hash in tabs ? hash : 'seeds');

  function escHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
})();
