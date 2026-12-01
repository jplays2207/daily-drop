/* Daily Drop shared leaderboard.
   Usage in a game:  <div id="lb"></div>  then on game over:  DD.show(document.getElementById('lb'), 'kashta', score)
   Each game uses its own key (2-17 chars, a-z and _). Scores are stored per player and only ever go up. */
(() => {
  const API = 'https://ala-janb.onrender.com/api/scores';
  const T = {
    en: { top: 'Leaderboard', name: 'Your name', post: 'Post score', posted: 'Posted ✓', you: 'you', none: 'No scores yet. Be the first.', off: 'Leaderboard offline right now.' },
    ar: { top: 'الترتيب', name: 'اسمك', post: 'انشر نتيجتك', posted: 'انحفظت ✓', you: 'أنت', none: 'ما فيه نتائج. كن الأول.', off: 'الترتيب مو متاح الحين.' }
  };
  const get = (k, d) => { try { return localStorage.getItem(k) || d; } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let id = get('dd_id', '');
  if (!/^[a-z0-9-]{8,40}$/.test(id)) { id = 'dd-' + Math.random().toString(36).slice(2, 12) + Date.now().toString(36); set('dd_id', id); }
  const field = key => 'b_dd_' + String(key).toLowerCase().replace(/[^a-z_]/g, '').slice(0, 17);
  const lang = () => (document.documentElement.lang === 'ar' ? 'ar' : 'en');

  async function top(key, limit = 10) {
    const r = await fetch(`${API}?field=${field(key)}&limit=${limit}`);
    if (!r.ok) throw new Error('lb');
    const f = field(key);
    return (await r.json()).map(x => ({ id: x.id, name: x.name, score: x[f] }));
  }
  async function submit(key, score, name) {
    const body = { name: String(name || '').slice(0, 16) }; body[field(key)] = Math.floor(score);
    const r = await fetch(`${API}/${id}`, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error('lb');
  }

  const css = `.dd-lb{width:100%;max-width:320px;margin:12px auto 0;text-align:start;font:14px/1.4 system-ui,sans-serif}
.dd-lb h4{font-size:13px;letter-spacing:.08em;opacity:.8;margin:0 0 6px}
.dd-lb form{display:flex;gap:6px;margin-bottom:8px}
.dd-lb input{flex:1;min-width:0;font:16px system-ui;padding:8px 10px;border-radius:10px;border:1px solid #ffffff55;background:#00000040;color:inherit}
.dd-lb button{font:700 14px system-ui;padding:8px 12px;border-radius:10px;border:0;background:#fff;color:#111;cursor:pointer}
.dd-lb ol{list-style:none;margin:0;padding:0;max-height:180px;overflow:auto}
.dd-lb li{display:flex;justify-content:space-between;gap:10px;padding:4px 8px;border-radius:8px}
.dd-lb li:nth-child(odd){background:#ffffff12}
.dd-lb li.me{background:#ffffff30;font-weight:800}
.dd-lb .n{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dd-lb .s{font-variant-numeric:tabular-nums;font-weight:700}
.dd-lb .msg{opacity:.7;font-size:13px}`;
  let styled = false;

  async function show(el, key, score) {
    if (!styled) { const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); styled = true; }
    const t = T[lang()];
    el.className = 'dd-lb';
    el.innerHTML = `<h4>🏆 ${esc(t.top)}</h4><form><input id="dd-name" maxlength="16" autocomplete="nickname" placeholder="${esc(t.name)}" value="${esc(get('dd_name', ''))}"><button type="submit">${esc(t.post)}</button></form><ol><li class="msg">…</li></ol>`;
    const list = el.querySelector('ol'), form = el.querySelector('form'), btn = form.querySelector('button');
    const draw = rows => {
      list.innerHTML = rows.length ? rows.map((r, i) => `<li class="${r.id === id ? 'me' : ''}"><span class="n">${i + 1}. ${esc(r.name)}${r.id === id ? ' · ' + esc(t.you) : ''}</span><span class="s">${esc(r.score)}</span></li>`).join('') : `<li class="msg">${esc(t.none)}</li>`;
    };
    const load = () => top(key).then(draw).catch(() => { list.innerHTML = `<li class="msg">${esc(t.off)}</li>`; });
    form.onsubmit = async e => {
      e.preventDefault();
      const name = form.querySelector('input').value.trim() || 'Player';
      set('dd_name', name); btn.disabled = true;
      try { await submit(key, score, name); btn.textContent = t.posted; await load(); } catch (err) { list.innerHTML = `<li class="msg">${esc(t.off)}</li>`; btn.disabled = false; }
    };
    if (get('dd_name', '') && score > 0) form.requestSubmit ? form.requestSubmit() : form.onsubmit(new Event('submit')); else load();
  }

  window.DD = { show, top, submit, id };
})();
