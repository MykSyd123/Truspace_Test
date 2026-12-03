// Combined chart for the dashboards of admin.html (same chart as the 3D-model dashboard of model-space2.html).
//   Columns (left axis):  tickets opened / resolved
//   Lines   (right axis): active users, manual views
//   Milestones:           manual publications / updates, with the average opened tickets before vs after each update
// The history is simulated (seeded, stable between reloads). It is generated per manual, so the chart can be scoped
// to one manual or to all of them.  window.ComboDash.mount(element, options) draws the panel, window.ComboDash.refresh() redraws all.
(function () {
    'use strict';
    const HOUR = 3600e3, DAY = 24 * HOUR;
    const C = { opened: '#0097a7', resolved: '#64748b', users: '#ea580c', views: '#7c3aed', updates: '#be123c' };
    const SERIES = [
        { key: 'opened', label: 'Ticket aperti', cls: '' }, { key: 'resolved', label: 'Ticket risolti', cls: '' },
        { key: 'users', label: 'Utenti attivi', cls: 'line' }, { key: 'views', label: 'Visualizzazioni manuali', cls: 'dash' },
        { key: 'updates', label: 'Aggiornamenti manuali', cls: 'dia' }
    ];
    const MONTHS = { gennaio: 0, january: 0, febbraio: 1, february: 1, marzo: 2, march: 2, aprile: 3, april: 3, maggio: 4, may: 4, giugno: 5, june: 5, luglio: 6, july: 6, agosto: 7, august: 7, settembre: 8, september: 8, ottobre: 9, october: 9, novembre: 10, november: 10, dicembre: 11, december: 11 };
    const MONTH_SHORT = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
    const UNIT = { hour: 'ora', day: 'giorno', month: 'mese' };
    const USER_FACTOR = { hour: 1, day: 3.2, month: 11 };
    const pad = n => String(n).padStart(2, '0');
    const nf = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 1 });
    const fmt = (options, t) => new Intl.DateTimeFormat('it-IT', options).format(t);
    const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const niceStep = x => { const p = Math.pow(10, Math.floor(Math.log10(Math.max(x, 1)))), f = x / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p; };
    const parseDay = text => {
        const m = /(\d{1,2})\s+([a-zà-ù]+)\.?\s+(\d{4})/i.exec(String(text || ''));
        const month = m && MONTHS[m[2].toLowerCase()];
        return m && month !== undefined ? new Date(+m[3], month, +m[1], 12).getTime() : null;
    };
    const hrand = (hourNo, k) => { let t = (hourNo * 31 + k * 977) >>> 0; t = (t + 0x6D2B79F5) >>> 0; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };

    // stochastic rounding keeps the average even when the hourly expectation is far below 1
    const stoch = (x, r) => Math.floor(x) + (r < x - Math.floor(x) ? 1 : 0);

    // ---------- simulated history, one series set per manual ----------
    const manuals = () => (typeof manualDataDict !== 'undefined' ? manualDataDict : {});
    const OFFSETS = [0.8, 6, 19, 47, 110], WEIGHTS = [0.26, 0.22, 0.2, 0.18, 0.14];
    // update date (days ago) of the i-th manual: the first five are fixed, the others get distinct dates too
    const offsetOf = i => OFFSETS[i] !== undefined ? OFFSETS[i] : 9 + ((i * 37) % 190) + (i % 3) * 0.3;
    let base = null, baseSig = '';
    function build() {
        const keys = Object.keys(manuals()), sig = keys.join('|');
        if (base && sig === baseSig && Math.floor(Date.now() / HOUR) * HOUR === base.nowHour) return base;
        const nowHour = Math.floor(Date.now() / HOUR) * HOUR, N = 24 * 400, start = nowHour - (N - 1) * HOUR;
        // share of the ticket volume of each manual (normalised, whatever the number of manuals)
        const raw = keys.map((_, i) => WEIGHTS[i % WEIGHTS.length] * (1 - 0.04 * Math.floor(i / WEIGHTS.length))), rawSum = raw.reduce((a, b) => a + b, 0) || 1;
        const out = { start, N, nowHour, keys, w: {}, per: {}, ms: {}, users: new Float32Array(N) };
        keys.forEach((key, i) => { out.w[key] = raw[i] / rawSum; });
        keys.forEach((key, idx) => {
            const list = [], created = parseDay(manuals()[key].created);
            if (created) list.push({ t: created, kind: 'creation', manual: manuals()[key].title || key, text: 'Pubblicazione manuale', key });
            list.push({ t: nowHour - offsetOf(idx) * DAY, kind: 'update', manual: manuals()[key].title || key, text: 'Aggiornamento manuale', key });
            out.ms[key] = list.sort((a, b) => a.t - b.t);
            out.per[key] = { opened: new Float32Array(N), resolved: new Float32Array(N), views: new Float32Array(N) };
        });
        const lam = keys.map(() => new Float32Array(N));
        for (let i = 0; i < N; i++) {
            const t = start + i * HOUR, d = new Date(t), h = d.getHours(), wd = d.getDay(), hourNo = Math.floor(t / HOUR);
            const diurnal = 0.12 + 0.88 * Math.exp(-Math.pow((h - 13) / 4.3, 2)), week = wd === 0 || wd === 6 ? 0.42 : 1;
            const users = (14 + 58 * diurnal * week) * (1 + 0.18 * i / N) + (hrand(hourNo, 3) - 0.5) * 8;
            out.users[i] = Math.max(2, users);
            keys.forEach((key, idx) => {
                const w = out.w[key], upd = out.ms[key].find(m => m.kind === 'update'), s = out.per[key];
                let factor = 1, boost = 0;
                if (t >= upd.t) { factor = Math.max(0.55, 1 - 0.22 * Math.min(1, (t - upd.t) / (3 * DAY))); boost = 0.6 * Math.exp(-(t - upd.t) / (5 * DAY)); }
                const l = 1.05 * (keys.length / 5) * w * diurnal * week * factor; lam[idx][i] = l;   // total volume grows with the number of manuals
                const k = idx * 10;
                s.opened[i] = stoch(l * (0.7 + 0.6 * hrand(hourNo, 1 + k)), hrand(hourNo, 5 + k));
                const lag = i >= 6 ? lam[idx][i - 6] : l;
                s.resolved[i] = stoch(0.9 * lag * (0.7 + 0.6 * hrand(hourNo, 2 + k)), hrand(hourNo, 6 + k));
                s.views[i] = Math.max(0, users * 0.45 * w * (1 + boost) * 1.6 + (hrand(hourNo, 4 + k) - 0.5) * 2);
            });
        }
        base = out; baseSig = sig;
        return out;
    }

    function buckets(gran) {
        const now = new Date(), y = now.getFullYear(), mo = now.getMonth(), d = now.getDate(), out = [];
        if (gran === 'hour') { const end = Math.floor(now.getTime() / HOUR) * HOUR; for (let i = 47; i >= 0; i--) out.push({ t0: end - i * HOUR, t1: end - i * HOUR + HOUR }); }
        else if (gran === 'day') { for (let i = 29; i >= 0; i--) out.push({ t0: new Date(y, mo, d - i).getTime(), t1: new Date(y, mo, d - i + 1).getTime() }); }
        else { for (let i = 11; i >= 0; i--) out.push({ t0: new Date(y, mo - i, 1).getTime(), t1: new Date(y, mo - i + 1, 1).getTime() }); }
        return out;
    }
    function compute(gran, scope) {
        const data = build(), B = buckets(gran), keys = scope !== 'all' && data.per[scope] ? [scope] : data.keys;
        B.forEach(b => {
            const a = Math.max(0, Math.floor((b.t0 - data.start) / HOUR)), z = Math.min(data.N, Math.ceil((b.t1 - data.start) / HOUR));
            let o = 0, r = 0, v = 0, u = 0, n = 0;
            for (let i = a; i < z; i++) { keys.forEach(k => { o += data.per[k].opened[i]; r += data.per[k].resolved[i]; v += data.per[k].views[i]; }); u += data.users[i]; n++; }
            const share = keys.length === data.keys.length ? 1 : 0.35 + 0.65 * Math.min(1, data.w[keys[0]] * 2.5);
            b.partial = b.t1 > Date.now(); b.opened = o; b.resolved = r; b.views = Math.round(v); b.users = n ? Math.round(u / n * USER_FACTOR[gran] * share) : 0;
        });
        const ms = keys.flatMap(k => data.ms[k]).sort((a, b) => a.t - b.t).map(m => ({ ...m, idx: B.findIndex(b => m.t >= b.t0 && m.t < b.t1) })).filter(m => m.idx >= 0);
        const w = { hour: 24, day: 7, month: 2 }[gran];
        ms.forEach(m => {
            if (m.kind !== 'update') return;
            const before = B.slice(Math.max(0, m.idx - w), m.idx), after = B.slice(m.idx + 1, m.idx + 1 + w).filter(b => !b.partial);
            if (!before.length || !after.length) return;
            const avg = list => list.reduce((s, b) => s + b.opened, 0) / list.length;
            m.before = avg(before); m.after = avg(after); m.pct = m.before ? (m.after - m.before) / m.before * 100 : 0;
        });
        return { B, ms };
    }

    // ---------- styles (every rule is prefixed so it wins over the dashboards' generic button reset) ----------
    const S = ':is(#dash, #tkdash) ';
    const css = `
${S}.cmb { margin-top: 12px; padding: 12px 14px; border: 1px solid #e2e8f0; border-radius: 12px; background: #fff; display: flex; flex-direction: column; gap: 10px; min-width: 0; }
${S}.cmb-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 12px; }
${S}.cmb-title { font-weight: 600; color: #64748b; }
${S}.cmb-title small { margin-left: 8px; font-weight: 400; color: #94a3b8; }
${S}.cmb-ctrl { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
${S}.cmb-seg { display: inline-flex; overflow: hidden; border: 1px solid #cbd5e1; border-radius: 8px; }
${S}.cmb-seg button { padding: 4px 12px; background: #fff; color: #475569; font-weight: 600; text-align: center; }
${S}.cmb-seg button + button { border-left: 1px solid #cbd5e1; }
${S}.cmb-seg button[aria-pressed="true"] { background: #0d9488; color: #fff; }
${S}.cmb-close { width: 28px; height: 28px; display: inline-flex; align-items: center; justify-content: center; padding: 0; border: 1px solid #cbd5e1; border-radius: 7px; background: #fff; color: #64748b; }
${S}.cmb-close:hover { background: #f1f5f9; color: #0f172a; }
${S}.cmb-close:focus-visible { outline: 2px solid #0d9488; outline-offset: 2px; }
${S}.cmb select { padding: 4px 8px; border: 1px solid #cbd5e1; border-radius: 8px; background: #fff; font: inherit; color: #334155; }
${S}.cmb-kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }
${S}.cmb-kpi { min-width: 0; padding: 6px 10px; border: 1px solid #e2e8f0; border-radius: 8px; background: #f8fafc; }
${S}.cmb-kpi span { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #64748b; font-size: 10px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
${S}.cmb-kpi b { font-size: 17px; line-height: 1.25; }
${S}.cmb-kpi small { margin-left: 6px; color: #64748b; font-size: 11px; font-weight: 600; }
${S}.cmb-kpi .is-down { color: #0f766e; }
${S}.cmb-kpi .is-up { color: #be123c; }
${S}.cmb-wrap { position: relative; height: 300px; }
${S}.cmb-chart { position: absolute; inset: 0; }
${S}.cmb-chart svg { display: block; width: 100%; height: 100%; }
${S}.cmb-chart svg:focus-visible { outline: 2px solid #0d9488; outline-offset: 2px; border-radius: 6px; }
${S}.cmb-tip { position: absolute; z-index: 3; min-width: 190px; max-width: 300px; padding: 8px 10px; border-radius: 8px; background: #0f172a; color: #fff; font-size: 11.5px; line-height: 1.5; box-shadow: 0 6px 18px rgb(15 23 42 / .3); pointer-events: none; }
${S}.cmb-tip[hidden] { display: none; }
${S}.cmb-tip strong { display: block; margin-bottom: 2px; font-size: 12px; }
${S}.cmb-tip .cmb-r { display: flex; align-items: center; justify-content: space-between; gap: 14px; }
${S}.cmb-tip .cmb-r i { display: inline-block; width: 9px; height: 9px; margin-right: 6px; border-radius: 2px; }
${S}.cmb-tip .cmb-ms { margin-top: 6px; padding-top: 6px; border-top: 1px solid rgb(255 255 255 / .2); }
${S}.cmb-tip em { display: block; color: #cbd5e1; font-style: normal; }
${S}.cmb-tip .cmb-good { color: #5eead4; }
${S}.cmb-tip .cmb-bad { color: #fda4af; }
${S}.cmb-legend { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
${S}.cmb-lg { display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px; border: 1px solid #cbd5e1; border-radius: 999px; background: #fff; color: #334155; font-weight: 600; }
${S}.cmb-lg[aria-pressed="false"] { color: #94a3b8; text-decoration: line-through; background: #f8fafc; }
${S}.cmb-lg[aria-pressed="false"] i { opacity: .35; }
${S}.cmb-lg i { display: inline-block; width: 10px; height: 10px; border-radius: 2px; }
${S}.cmb-lg i.line { height: 3px; }
${S}.cmb-lg i.dash { height: 0; border-top: 2px dashed currentColor; border-radius: 0; background: none; }
${S}.cmb-lg i.dia { width: 9px; height: 9px; border-radius: 1px; transform: rotate(45deg); }
${S}.cmb-note { margin-left: auto; color: #94a3b8; font-size: 10.5px; }
`;
    function injectCss() { if (document.getElementById('cmb-css')) return; const el = document.createElement('style'); el.id = 'cmb-css'; el.textContent = css; document.head.appendChild(el); }

    // ---------- one mounted panel ----------
    const panels = [];
    function mount(host, options) {
        options = options || {};
        injectCss();
        const state = { gran: 'day', active: -1, show: { opened: true, resolved: true, users: true, views: false, updates: true }, scope: 'all' };
        const uid = 'cmb' + panels.length;
        host.innerHTML = `<div class="cmb">
            <div class="cmb-head">
                <div class="cmb-title">${esc(options.title || 'Ticket, utenti e aggiornamenti dei manuali')}<small data-sub></small></div>
                <div class="cmb-ctrl">
                    ${options.scopeSelect ? `<label style="display:inline-flex;align-items:center;gap:6px;color:#64748b">Manuale <select data-scope aria-label="Manuale"></select></label>` : ''}
                    <div class="cmb-seg" role="group" aria-label="Intervallo di tempo">
                        <button type="button" data-gran="hour" aria-pressed="false">Ore</button>
                        <button type="button" data-gran="day" aria-pressed="true">Giorni</button>
                        <button type="button" data-gran="month" aria-pressed="false">Mesi</button>
                    </div>
                    ${options.closeButton ? `<button type="button" class="cmb-close" data-cmb-close aria-label="Chiudi grafico esteso" title="Chiudi grafico esteso"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>` : ''}
                </div>
            </div>
            <div class="cmb-kpis" data-kpis aria-live="polite"></div>
            <div class="cmb-wrap"><div class="cmb-chart" data-chart></div><div class="cmb-tip" data-tip hidden></div></div>
            <div class="cmb-legend" data-legend role="group" aria-label="Serie visibili"></div>
        </div>`;
        const q = s => host.querySelector(s);
        const chartBox = q('[data-chart]'), tip = q('[data-tip]'), kpiBox = q('[data-kpis]'), legendBox = q('[data-legend]'), sub = q('[data-sub]'), select = q('[data-scope]');
        let model = null, geo = null;

        const scopeKey = () => options.scope ? options.scope() : state.scope;
        function fillSelect() {
            if (!select) return;
            const keys = Object.keys(manuals()), current = select.value || 'all';
            select.innerHTML = '<option value="all">Tutti i manuali</option>' + keys.map(k => `<option value="${esc(k)}">${esc(manuals()[k].title || k)}</option>`).join('');
            select.value = keys.includes(current) ? current : 'all'; state.scope = select.value;
        }
        function render() {
            fillSelect();
            model = compute(state.gran, scopeKey());
            const scope = scopeKey(), name = scope !== 'all' && manuals()[scope] ? (manuals()[scope].title || scope) : 'tutti i manuali';
            sub.textContent = `${{ hour: 'ultime 48 ore', day: 'ultimi 30 giorni', month: 'ultimi 12 mesi' }[state.gran]} · ${name}`;
            renderKpis(); renderLegend(); drawChart();
        }
        function renderKpis() {
            const { B, ms } = model, sum = k => B.reduce((t, b) => t + b[k], 0), opened = sum('opened'), resolved = sum('resolved'), users = B.reduce((t, b) => t + b.users, 0) / B.length;
            const updates = ms.filter(m => m.kind === 'update' && m.pct !== undefined), impact = updates.length ? updates.reduce((t, m) => t + m.pct, 0) / updates.length : null;
            const card = (label, value, extra) => `<div class="cmb-kpi"><span>${label}</span><b>${value}</b>${extra || ''}</div>`;
            let html = card('Ticket aperti', nf.format(opened)) + card('Ticket risolti', nf.format(resolved), `<small>${opened ? Math.round(resolved / opened * 100) : 0}% degli aperti</small>`)
                + card(`Utenti attivi / ${UNIT[state.gran]}`, nf.format(Math.round(users)))
                + card('Impatto aggiornamenti', impact === null ? '—' : `<span class="${impact <= 0 ? 'is-down' : 'is-up'}" style="display:inline;font-size:17px;letter-spacing:0;text-transform:none">${impact > 0 ? '+' : '−'}${nf.format(Math.abs(impact))}%</span>`, `<small>ticket aperti dopo vs prima (${updates.length} agg.)</small>`);
            if (options.real) { const r = options.real(); if (r) html += card('Attività nel sistema', `${nf.format(r.shown)}`, `<small>di ${nf.format(r.total)} · segue i filtri</small>`); }
            kpiBox.innerHTML = html;
        }
        function renderLegend() {
            legendBox.innerHTML = SERIES.map(s => `<button type="button" class="cmb-lg" data-series="${s.key}" aria-pressed="${state.show[s.key]}"><i class="${s.cls}" style="${s.cls === 'dash' ? `color:${C[s.key]}` : `background:${C[s.key]}`}"></i>${s.label}</button>`).join('')
                + '<span class="cmb-note" title="Le serie storiche sono simulate: nel sistema non esiste ancora uno storico di utenti, visualizzazioni e ticket.">Dati dimostrativi</span>';
        }
        function tickLabel(b) {
            const d = new Date(b.t0);
            if (state.gran === 'hour') return d.getHours() === 0 ? `${pad(d.getDate())}/${pad(d.getMonth() + 1)}` : `${pad(d.getHours())}:00`;
            if (state.gran === 'day') return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
            return `${MONTH_SHORT[d.getMonth()]} ${String(d.getFullYear()).slice(2)}`;
        }
        function longLabel(b) {
            if (state.gran === 'hour') return `${fmt({ weekday: 'short', day: 'numeric', month: 'short' }, b.t0)}, ${pad(new Date(b.t0).getHours())}:00–${pad(new Date(b.t1).getHours())}:00`;
            if (state.gran === 'day') return fmt({ weekday: 'long', day: 'numeric', month: 'long' }, b.t0);
            return fmt({ month: 'long', year: 'numeric' }, b.t0);
        }
        function drawChart() {
            const W = chartBox.clientWidth, H = chartBox.clientHeight;
            if (!model || W < 220 || H < 110) { chartBox.innerHTML = ''; return; }
            const { B, ms } = model, n = B.length, show = state.show;
            const mg = { l: 40, r: 44, t: 26, b: 24 }, iw = W - mg.l - mg.r, ih = H - mg.t - mg.b, bw = iw / n;
            const lv = [1, ...(show.opened ? B.map(b => b.opened) : []), ...(show.resolved ? B.map(b => b.resolved) : [])];
            const rv = [1, ...(show.users ? B.map(b => b.users) : []), ...(show.views ? B.map(b => b.views) : [])];
            const stepL = niceStep(Math.max(...lv) / 4), stepR = niceStep(Math.max(...rv) / 4), maxL = stepL * 4, maxR = stepR * 4;
            const yL = v => mg.t + ih - v / maxL * ih, yR = v => mg.t + ih - v / maxR * ih, cx = i => mg.l + bw * (i + 0.5);
            geo = { mg, bw, n, iw, ih };
            let g = '';
            for (let k = 0; k <= 4; k++) {
                const y = mg.t + ih - ih * k / 4;
                g += `<line x1="${mg.l}" x2="${W - mg.r}" y1="${y}" y2="${y}" stroke="${k ? '#e2e8f0' : '#94a3b8'}"/>`
                    + `<text x="${mg.l - 6}" y="${y + 3.5}" text-anchor="end" fill="#64748b" font-size="10.5">${nf.format(stepL * k)}</text>`
                    + `<text x="${W - mg.r + 6}" y="${y + 3.5}" fill="${C.users}" font-size="10.5">${nf.format(stepR * k)}</text>`;
            }
            const rightName = [show.users ? 'Utenti' : '', show.views ? 'Visualizz.' : ''].filter(Boolean).join(' / ');
            g += `<text x="${mg.l - 6}" y="${mg.t - 12}" text-anchor="end" fill="${C.opened}" font-size="10.5" font-weight="700">Ticket</text>`
                + (rightName ? `<text x="${W - 4}" y="${mg.t - 12}" text-anchor="end" fill="${C.users}" font-size="10.5" font-weight="700">${rightName}</text>` : '');
            const every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(iw / 58))));
            B.forEach((b, i) => { if (i % every === (n - 1) % every) g += `<text x="${cx(i)}" y="${H - 7}" text-anchor="middle" fill="#64748b" font-size="10.5">${tickLabel(b)}</text>`; });
            g += `<rect data-hi x="0" y="${mg.t}" width="${bw}" height="${ih}" fill="#0097a7" opacity="0"/>`;
            const both = show.opened && show.resolved, colW = Math.max(2, Math.min(bw * (both ? 0.36 : 0.62), 26)), y0 = mg.t + ih;
            B.forEach((b, i) => {
                const x = cx(i);
                if (show.opened) g += `<rect x="${both ? x - colW - 0.5 : x - colW / 2}" y="${yL(b.opened)}" width="${colW}" height="${Math.max(0, y0 - yL(b.opened))}" rx="2" fill="${C.opened}"/>`;
                if (show.resolved) g += `<rect x="${both ? x + 0.5 : x - colW / 2}" y="${yL(b.resolved)}" width="${colW}" height="${Math.max(0, y0 - yL(b.resolved))}" rx="2" fill="${C.resolved}"/>`;
            });
            const line = (key, dash) => {
                const pts = B.map((b, i) => `${i ? 'L' : 'M'}${cx(i).toFixed(1)},${yR(b[key]).toFixed(1)}`).join('');
                const dots = n <= 31 ? B.map((b, i) => `<circle cx="${cx(i)}" cy="${yR(b[key])}" r="2.6" fill="#fff" stroke="${C[key]}" stroke-width="1.6"/>`).join('') : '';
                return `<path d="${pts}" fill="none" stroke="${C[key]}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"${dash ? ' stroke-dasharray="6 4"' : ''}/>${dots}`;
            };
            if (show.users) g += line('users', false);
            if (show.views) g += line('views', true);
            if (show.updates) ms.forEach(m => {
                const x = cx(m.idx), filled = m.kind === 'update';
                g += `<line x1="${x}" x2="${x}" y1="${mg.t - 4}" y2="${y0}" stroke="${C.updates}" stroke-width="1.2" stroke-dasharray="3 3" opacity=".55"/>`
                    + `<path d="M${x} ${mg.t - 15}l5.5 5.5L${x} ${mg.t - 4}l-5.5-5.5z" fill="${filled ? C.updates : '#fff'}" stroke="${C.updates}" stroke-width="1.6"/>`;
            });
            g += `<rect data-hit x="${mg.l}" y="0" width="${iw}" height="${H}" fill="transparent"/>`;
            const total = k => B.reduce((t, b) => t + b[k], 0);
            chartBox.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" tabindex="0" aria-label="Grafico combinato: ticket aperti ${total('opened')} e risolti ${total('resolved')} (colonne), utenti attivi (linea), aggiornamenti dei manuali (indicatori). Usa le frecce per scorrere gli intervalli." font-family="inherit">${g}</svg>`;
            if (state.active >= 0 && state.active < n) setActive(state.active); else hideTip();
        }
        function hideTip() { tip.hidden = true; const hi = chartBox.querySelector('[data-hi]'); if (hi) hi.setAttribute('opacity', '0'); }
        function setActive(i) {
            if (!model || !geo) return;
            i = Math.max(0, Math.min(geo.n - 1, i)); state.active = i;
            const b = model.B[i], { mg, bw } = geo, x = mg.l + bw * i, show = state.show;
            const hi = chartBox.querySelector('[data-hi]'); if (hi) { hi.setAttribute('x', x); hi.setAttribute('opacity', '.09'); }
            const row = (key, label, value) => show[key] ? `<div class="cmb-r"><span><i style="background:${C[key]}"></i>${label}</span><b>${nf.format(value)}</b></div>` : '';
            let html = `<strong>${esc(longLabel(b))}${b.partial ? ' <span style="font-weight:500;color:#cbd5e1">(in corso)</span>' : ''}</strong>` + row('opened', 'Ticket aperti', b.opened) + row('resolved', 'Ticket risolti', b.resolved) + row('users', 'Utenti attivi', b.users) + row('views', 'Visualizzazioni manuali', b.views);
            if (show.updates) model.ms.filter(m => m.idx === i).forEach(m => {
                html += `<div class="cmb-ms"><b>◆ ${esc(m.manual)}</b><em>${esc(m.text)} · ${esc(fmt({ day: 'numeric', month: 'short', year: 'numeric' }, m.t))}</em>`;
                if (m.kind === 'update') html += m.pct === undefined ? '<em>Dati insufficienti per il confronto</em>'
                    : `<em>Ticket aperti per ${UNIT[state.gran]}: ${nf.format(m.before)} → ${nf.format(m.after)} <span class="${m.pct <= 0 ? 'cmb-good' : 'cmb-bad'}">(${m.pct > 0 ? '+' : '−'}${nf.format(Math.abs(m.pct))}%)</span></em>`;
                html += '</div>';
            });
            tip.innerHTML = html; tip.hidden = false;
            const wrap = tip.parentElement, left = x + bw / 2 + 12, tw = tip.offsetWidth;
            tip.style.left = Math.max(4, left + tw > wrap.clientWidth - 4 ? x + bw / 2 - 12 - tw : left) + 'px';
            tip.style.top = Math.max(4, Math.min(mg.t, wrap.clientHeight - tip.offsetHeight - 4)) + 'px';
        }
        chartBox.addEventListener('pointermove', e => { if (!e.target.closest('[data-hit]') || !geo) return; setActive(Math.floor((e.clientX - chartBox.getBoundingClientRect().left - geo.mg.l) / geo.bw)); });
        chartBox.addEventListener('pointerleave', () => { state.active = -1; hideTip(); });
        chartBox.addEventListener('keydown', e => {
            if (!geo || !['ArrowLeft', 'ArrowRight', 'Home', 'End', 'Escape'].includes(e.key)) return;
            e.preventDefault();
            if (e.key === 'Escape') { state.active = -1; hideTip(); return; }
            setActive(e.key === 'Home' ? 0 : e.key === 'End' ? geo.n - 1 : (state.active < 0 ? geo.n - 1 : state.active + (e.key === 'ArrowRight' ? 1 : -1)));
        });
        host.querySelectorAll('[data-gran]').forEach(btn => btn.addEventListener('click', () => {
            state.gran = btn.dataset.gran; state.active = -1;
            host.querySelectorAll('[data-gran]').forEach(o => o.setAttribute('aria-pressed', String(o === btn)));
            render();
        }));
        if (select) select.addEventListener('change', () => { state.scope = select.value; state.active = -1; render(); });
        legendBox.addEventListener('click', e => {
            const btn = e.target.closest('[data-series]'); if (!btn) return;
            const key = btn.dataset.series; state.show[key] = !state.show[key];
            if (!Object.values(state.show).some(Boolean)) state.show[key] = true;   // never leave the chart empty
            renderLegend(); drawChart();
        });
        if (window.ResizeObserver) new ResizeObserver(() => drawChart()).observe(chartBox);   // also fires when a hidden dashboard is revealed

        const panel = { render, host };
        panels.push(panel);
        render();
        return panel;
    }

    window.ComboDash = { mount, refresh: () => panels.forEach(p => p.render()) };

    function init() {
        // manuals dashboard ("Mostra dashboard" above the manuals table): all manuals, or the one picked in the select
        const manualHost = document.getElementById('manualCombo');
        if (manualHost) mount(manualHost, { scopeSelect: true, title: 'Ticket, utenti e aggiornamenti dei manuali' });
        // ticket dashboard ("Mostra grafici"): follows the manual / filters the ticket table is showing
        const ticketHost = document.getElementById('ticketCombo');
        if (ticketHost) {
            const TK = () => (window.TK && window.TK.active && window.TK.active()) ? window.TK : null;
            mount(ticketHost, {
                title: 'Ticket, utenti e aggiornamenti dei manuali',
                closeButton: true,
                // one manual left by the table filters -> chart of that manual, otherwise all of them
                scope: () => { const T = TK(); if (!T) return 'all'; const keys = new Set(T.rows().map(t => t.manual)); return keys.size === 1 ? [...keys][0] : 'all'; },
                real: () => { const T = TK(); return T ? { shown: T.rows().length, total: T.scoped().length } : null; }
            });
        }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
