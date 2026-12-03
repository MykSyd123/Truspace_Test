// Manual Item Activities dashboard. It reads activities exposed by tickets-board.js
// and writes its clicks back as filters on the same table.
(function () {
    'use strict';
    const $ = id => document.getElementById(id);
    const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const COLORS = { red: '#e11d48', yellow: '#facc15', green: '#10b981', none: '#cbd5e1' };
    const CATEGORY_COLORS = ['#0d9488', '#6366f1', '#f59e0b', '#e11d48', '#0284c7', '#8b5cf6', '#84cc16', '#ec4899'];
    const colorFor = value => {
        let hash = 0;
        for (const char of String(value || '')) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
        return CATEGORY_COLORS[hash % CATEGORY_COLORS.length];
    };
    const ZONES = ['red', 'yellow', 'green', 'none'];
    const ZNAME = { red: 'Urgenti', yellow: 'In arrivo', green: 'Nei tempi', none: 'Senza scadenza' };
    const KEYNAME = { status: 'Stato', author: 'Autore', team: 'Team', priority: 'Priorità', due: 'Scadenza', type: 'Voce manuale', category: 'Categoria', title: 'Attività', id: 'N. voce', result: 'Descrizione', reportStatus: 'Stato rapporto', assignee: 'Assegnatario' };
    const filterLabel = (k, v) => (k === 'status' || k === 'reportStatus') ? window.statusLabel(v) : k === 'priority' ? window.priorityLabel(v) : v;
    const PRIO = { LOW: 'Bassa', MEDIUM: 'Media', HIGH: 'Alta' };
    const TK = () => (window.TK && window.TK.active()) ? window.TK : null;

    const stack = ts => { const o = { red: 0, yellow: 0, green: 0, none: 0 }; ts.forEach(t => { o[window.TK.zone(t)]++; }); return o; };
    const sum = o => ZONES.reduce((n, z) => n + o[z], 0);
    const brk = o => ZONES.filter(z => o[z]).map(z => ZNAME[z] + ' ' + o[z]).join(' \u00b7 ') || 'nessuna attività';
    const has = (F, k, v) => !!(F[k] && F[k].has(String(v)));
    const bucketOf = d => d < 0 ? 0 : d >= 84 ? 13 : 1 + Math.floor(d / 7);
    const bucketName = w => w === 0 ? 'Scaduti' : w === 13 ? 'Oltre 84 gg' : ((w - 1) * 7) + '-' + ((w - 1) * 7 + 6) + ' gg';
    const set = (id, html) => { const el = $(id); if (el) el.innerHTML = html; };

    function render() {
        const T = TK();
        if (!T) { ['td-kpm', 'td-lph', 'td-hb', 'td-dt', 'td-dn', 'td-vb', 'td-tl', 'td-chips', 'td-bc'].forEach(id => set(id, '')); if ($('td-cnt')) $('td-cnt').textContent = ''; return; }
        const all = T.scoped(), rows = T.rows(), F = T.filters(), ctx = T.ctx();
        const resetButton = $('td-rst');
        if (resetButton) resetButton.style.display = Object.values(F).some(values => values && values.size) ? 'inline-flex' : 'none';
        $('td-cnt').textContent = rows.length + ' di ' + all.length + ' attività';

        // breadcrumb + active filters (the same ones the table has)
        const mt = ctx.all ? 'Tutte le Voci Manuale' : (typeof manualDataDict !== 'undefined' && manualDataDict[ctx.key]) ? manualDataDict[ctx.key].title : ctx.key;
        set('td-bc', `<span style="color:#64748b;font-size:13px">Attività di</span> <b style="font-size:14px">${esc(mt)} \u203a ${esc(ctx.activity || 'Tutte le attivit\u00e0')}</b>`);
        set('td-chips', Object.keys(F).filter(k => F[k] && F[k].size).map(k => {
            const v = Array.from(F[k]).map(x => filterLabel(k, x) || '(vuoto)'), txt = v.length > 2 ? v.length + ' valori' : v.join(', ');
            return `<button type="button" class="chip" data-x="${esc(k)}">${esc(KEYNAME[k] || k)}: ${esc(txt)} \u2715</button>`;
        }).join(''));

        // KPI cards (status counts ignore the status filter itself, so they stay visible)
        const base = T.rows('status'), by = s => base.filter(t => t.status === s).length, fs = F.status;
        const only = s => fs && fs.size === 1 && fs.has(s);
        const next = rows.filter(t => t.due && !['CLOSED', 'INACTIVE', 'DELETED'].includes(t.status)).sort((a, b) => a.due.localeCompare(b.due))[0];
        const card = (c, label, big, sub, data, act) => `<button type="button" class="kp${act ? ' act' : ''}" style="--c:${c}" ${data} aria-pressed="${!!act}"><span class="l">${label}</span>${big}<span>${sub}</span></button>`;
        const nd = next ? T.days(next) : null;
        set('td-kpm',
            card('#0d9488', 'N-Attività', `<b>${base.length}</b>`, '', 'data-k="all"', !fs || !fs.size) +
            card('#e11d48', 'Rimosse', `<b>${by('DELETED')}</b>`, '', 'data-k="status" data-v="DELETED"', only('DELETED')) +
            card('#f59e0b', 'Inattive', `<b>${by('INACTIVE')}</b>`, '', 'data-k="status" data-v="INACTIVE"', only('INACTIVE')) +
            card('#10b981', 'Attive', `<b>${by('ACTIVE')}</b>`, '', 'data-k="status" data-v="ACTIVE"', only('ACTIVE')) +
            card('#6366f1', 'Prossima scadenza', next ? `<span class="big">#${esc(next.itemId || next.id)} ${esc(next.title)}</span>` : '<b>-</b>',
                next ? (nd < 0 ? 'scaduta da ' + '' : ' ' + '') : 'nessuna Data Scadenza', next ? `data-k="next" data-id="${esc(next.id)}"` : 'disabled', false));

        // left: activities by author, stacked by planned-date urgency
        set('td-lph', 'Attività per autore');
        const aRows = T.rows('author'), names = Array.from(new Set(all.map(t => t.author || '')));
        const A = names.map(n => ({ n, u: stack(aRows.filter(t => (t.author || '') === n)) })).filter(x => sum(x.u) || has(F, 'author', x.n)).sort((a, b) => sum(b.u) - sum(a.u));
        const amx = Math.max(1, ...A.map(x => sum(x.u)));
        set('td-hb', A.map(x => `<button type="button" class="hb${has(F, 'author', x.n) ? ' sel' : ''}" data-a="${esc(x.n)}" title="${esc(x.n || '(nessun autore)')}: ${sum(x.u)} attività \u00b7 ${brk(x.u)}"><span class="l"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(x.n || '(nessun autore)')}</span><span style="color:#64748b">${sum(x.u)}</span></span><span class="t"><i style="width:${sum(x.u) / amx * 100}%;background:${colorFor(x.n)}"></i></span></button>`).join('')
            || '<div style="padding:8px;color:#64748b">Nessuna attività con questi filtri.</div>');

        // middle: activities per team
        set('td-dt', 'Per team');
        const tRows = T.rows('team'), teams = Array.from(new Set(all.map(t => t.team || '')));
        const TM = teams.map(n => ({ n, u: stack(tRows.filter(t => (t.team || '') === n)) })).filter(x => sum(x.u) || has(F, 'team', x.n)).sort((a, b) => sum(b.u) - sum(a.u));
        const tmx = Math.max(1, ...TM.map(x => sum(x.u)));
        set('td-dn', TM.map(x => `<button type="button" class="col dc${has(F, 'team', x.n) ? ' sel' : ''}" data-t="${esc(x.n)}" title="${esc(x.n || '(nessun team)')}: ${sum(x.u)} attività \u00b7 ${brk(x.u)}"><span class="v">${sum(x.u)}</span><span class="stk" style="height:150px;margin-top:auto">${sum(x.u) ? `<i style="height:${Math.max(2, Math.round(sum(x.u) / tmx * 150))}px;background:${colorFor(x.n)}"></i>` : ''}</span><span class="dl">${esc(x.n || '(nessun team)')}</span></button>`).join('')
            || '<div style="padding:8px;color:#64748b">Nessuna attività con questi filtri.</div>');

        // right: activities per priority
        const pRows = T.rows('priority'), pk = ['LOW', 'MEDIUM', 'HIGH'];
        const P = pk.map(p => ({ p, u: stack(pRows.filter(t => t.priority === p)) })), pmx = Math.max(1, ...P.map(x => sum(x.u)));
        const priorityColors = { LOW: '#10b981', MEDIUM: '#f59e0b', HIGH: '#e11d48' };
        set('td-vb', P.map(x => `<button type="button" class="col${has(F, 'priority', x.p) ? ' sel' : ''}" data-p="${x.p}" title="${PRIO[x.p]}: ${sum(x.u)} attività \u00b7 ${brk(x.u)}"><span class="v">${sum(x.u)}</span><span class="stk" style="height:170px;margin-top:auto">${sum(x.u) ? `<i style="height:${Math.max(2, Math.round(sum(x.u) / pmx * 170))}px;background:${priorityColors[x.p]}"></i>` : ''}</span><span class="tk">${PRIO[x.p]}</span></button>`).join(''));

        // timeline of due dates (weekly buckets)
        const dRows = T.rows('due').filter(t => t.due), B = []; for (let w = 0; w < 14; w++) B.push({ w, ts: [] });
        dRows.forEach(t => B[bucketOf(T.days(t))].ts.push(t));
        const bmx = Math.max(1, ...B.map(b => b.ts.length)), fd = F.due;
        const same = b => { const d = new Set(b.ts.map(t => t.due)); return !!fd && fd.size > 0 && fd.size === d.size && Array.from(d).every(x => fd.has(x)); };
        set('td-tl', '<div style="position:absolute;left:0;right:0;top:46px;height:2px;background:#cbd5e1"></div><div style="display:flex;gap:3px;position:relative">' + B.map(b => {
            const n = b.ts.length, u = stack(b.ts), dom = ZONES.slice().sort((x, y) => u[y] - u[x])[0], h = n ? Math.max(8, Math.round(n / bmx * 84)) : 0;
            return `<button type="button" class="col${same(b) ? ' sel' : ''}${b.w === 0 ? ' od' : ''}" data-w="${b.w}" title="${bucketName(b.w)}: ${n} attività \u00b7 ${brk(u)}"><span style="height:92px;display:flex;align-items:center;position:relative;z-index:1"><span style="display:block;width:min(100%,26px);min-width:14px;height:${h}px;background:${COLORS[dom]};border-radius:3px;border:1px solid #fff;box-sizing:border-box"></span></span><span class="tk">${b.w === 0 ? '<0' : b.w === 13 ? '84+' : (b.w - 1) * 7}</span></button>`;
        }).join('') +
            '</div><div style="text-align:center;font-size:11px;color:#94a3b8">Giorni dalla data scadenza</div>');
        if (window.ComboDash) window.ComboDash.refresh();   // combined chart: follows the same manual / filters
    }

    document.addEventListener('click', e => {
        if (!e.target.closest('#tkdash')) return;
        const g = s => e.target.closest(s); let x;
        if (g('#td-tg')) {
            const body = $('td-body'), button = $('td-tg');
            body.hidden = !body.hidden;
            const open = !body.hidden;
            button.textContent = open ? 'Nascondi dashboard' : 'Mostra dashboard';
            button.setAttribute('aria-expanded', String(open));
            return;
        }
        if (g('#td-combo-toggle')) {
            const panel = $('td-combo-panel'), button = $('td-combo-toggle');
            panel.hidden = !panel.hidden;
            const open = !panel.hidden;
            button.textContent = open ? 'Nascondi grafico esteso' : 'Mostra grafico esteso';
            button.setAttribute('aria-expanded', String(open));
            if (open && window.ComboDash) window.ComboDash.refresh();
            return;
        }
        if (g('[data-cmb-close]')) {
            const panel = $('td-combo-panel'), button = $('td-combo-toggle');
            panel.hidden = true;
            button.textContent = 'Mostra grafico esteso';
            button.setAttribute('aria-expanded', 'false');
            button.focus();
            return;
        }
        const T = TK(); if (!T) return;
        if (g('#td-rst')) { T.resetFilters(); return; }
        if (x = g('[data-x]')) { T.clear(x.dataset.x); return; }
        if (x = g('[data-k]')) { const k = x.dataset.k; if (k === 'all') T.clear('status'); else if (k === 'status') T.pick('status', x.dataset.v); else if (k === 'next') T.open(x.dataset.id); return; }
        if (x = g('[data-a]')) { T.pick('author', x.dataset.a); return; }
        if (x = g('[data-t]')) { T.pick('team', x.dataset.t); return; }
        if (x = g('[data-p]')) { T.pick('priority', x.dataset.p); return; }
        if (x = g('[data-w]')) {
            const w = +x.dataset.w, dates = Array.from(new Set(T.rows('due').filter(t => t.due && bucketOf(T.days(t)) === w).map(t => t.due))), fd = T.filters().due;
            const same = fd && fd.size === dates.length && dates.every(d => fd.has(d));
            if (same || !dates.length) T.clear('due'); else T.set('due', dates);
        }
    });

    // the rest of the page still calls these two (manuals table filters, activity changes): they just redraw this dashboard
    window.Dash = { refresh: render, rebuild: render };
    document.addEventListener('DOMContentLoaded', render);
})();
