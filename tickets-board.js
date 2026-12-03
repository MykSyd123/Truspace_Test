(function () {
    // Backing records keep activity comments, history, and execution details.
    // { id:557, manual:'FINESTRA', activity:'CHIUDI FINESTRA', title:'METTERE FINESTRA', assignee:'', author:'Sisto Tavano',
    //   status:'NEW', result:'', type:'Planned', category:'Pulizie', team:'Pulizie', snapshot:'https://.../img.png', due:'2026-10-20' }
    window.TICKETS = window.TICKETS || [];

    // Build the activity detail records from the Manual Items.
    const BUILD_ACTIVITY_RECORDS = true;
    // Ticket sets: an item (activity) carries `ticketSet: 1 | 2 | 3`; every set has its own number of tickets.
    const SET_SIZES = { 1: 12, 2: 1, 3: 4 };
    window.TICKET_SET_SIZES = SET_SIZES;
    const addDays = (date, n) => { const d = new Date(date); d.setDate(d.getDate() + n); return d; };
    const ticketTitle = (ticket, activityName) => ticket.seqTotal > 1 ? `${activityName} (${ticket.seq}/${ticket.seqTotal})` : activityName;
    window.ticketDisplayTitle = ticketTitle;
    // the tickets of a multi-ticket item are spread evenly between the item's start and end dates
    function occurrenceDates(activity, k, n) {
        const from = parseLocalDate(activity.from), to = parseLocalDate(activity.to);
        if (n <= 1 || !from || !to) return { scheduled: activity.from, due: activity.to };
        const span = Math.max(0, Math.round((to - from) / 864e5)), step = span / n;
        const start = Math.floor((k - 1) * step), end = k === n ? span : Math.max(start, Math.floor(k * step) - 1);
        return { scheduled: formatLocalDate(addDays(from, start)), due: formatLocalDate(addDays(from, end)) };
    }
    function createItemTickets(key, activity, nextId) {
        ensureActivityDates(activity);
        const n = SET_SIZES[activity.ticketSet] || 1;
        if (n > 1) {   // enough days for the tickets not to pile up on the same date
            const from = parseLocalDate(activity.from), to = parseLocalDate(activity.to);
            if (Math.round((to - from) / 864e5) < n * 4) activity.to = formatLocalDate(addDays(from, n * 4));
        }
        const list = [];
        for (let k = 1; k <= n; k++) {
            const ticket = createActivityTicket(key, activity, nextId());
            if (n > 1) {
                const d = occurrenceDates(activity, k, n);
                Object.assign(ticket, { seq: k, seqTotal: n, scheduled: d.scheduled, due: d.due });
                ticket.title = ticketTitle(ticket, activity.name);
            }
            list.push(ticket);
        }
        activity.ticketId = list[0].id;
        return list;
    }
    function build() {
        let id = 540;
        const out = [];
        Object.keys(manualDataDict).forEach(key => {
            (manualDataDict[key].activities || []).forEach(activity => {
                out.push(...createItemTickets(key, activity, () => ++id));
            });
        });
        window.TICKETS = out;
    }
    const CURRENT_USER = 'Mykhailo Sydorenko';
    const ASSIGNEES = [CURRENT_USER, 'Sisto Tavano', 'Alice', 'MYKSYD'];
    const randomAssignee = () => ASSIGNEES[Math.floor(Math.random() * ASSIGNEES.length)];
    const COLS = [
        { k: 'due', l: 'SCADENZA', w: 170 }, { k: 'snap', l: 'SNAPSHOT', w: 150, nosort: 1 }, { k: 'id', l: 'N. Item', w: 136 }, { k: 'title', l: 'ATTIVITÀ', w: 220 },
        { k: 'type', l: 'Item MANUALE', w: 210 }, { k: 'author', l: 'AUTORE', w: 150 }, { k: 'assignee', l: 'ASSEGNATARIO', w: 180 }, { k: 'status', l: 'STATO', w: 140 }, { k: 'reportStatus', l: 'STATO RAPPORTO', w: 150 }, { k: 'result', l: 'DESCRIZIONE', w: 260 },
        { k: 'category', l: 'CATEGORIA', w: 160 }, { k: 'team', l: 'TEAM', w: 150 }, { k: 'priority', l: 'PRIORITÀ', w: 120 }
    ];
    const $ = id => document.getElementById(id);
    const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const parseLocalDate = value => {
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '');
        return match ? new Date(+match[1], +match[2] - 1, +match[3]) : null;
    };
    const formatLocalDate = date => date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
    const randomDateBetween = (start, end) => {
        const first = new Date(start.getFullYear(), start.getMonth(), start.getDate());
        const last = new Date(end.getFullYear(), end.getMonth(), end.getDate());
        const min = first <= last ? first : last, max = first <= last ? last : first;
        const span = Math.round((max - min) / 864e5);
        min.setDate(min.getDate() + Math.floor(Math.random() * (span + 1)));
        return min;
    };
    function ensureActivityDates(activity) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const horizon = new Date(today);
        horizon.setDate(horizon.getDate() + 84);
        let from = parseLocalDate(activity.from), to = parseLocalDate(activity.to);
        if (!from && !to) {
            from = randomDateBetween(today, horizon);
            to = randomDateBetween(from, horizon);
        } else if (!from) {
            const earliest = new Date(to);
            earliest.setDate(earliest.getDate() - 84);
            from = randomDateBetween(earliest, to);
        } else if (!to) {
            to = randomDateBetween(from, from > horizon ? from : horizon);
        } else if (from > to) {
            const earliest = new Date(to);
            earliest.setDate(earliest.getDate() - 84);
            from = randomDateBetween(earliest, to);
        }
        activity.from = formatLocalDate(from);
        activity.to = formatLocalDate(to);
    }
    function refreshManualActivityDates(manualKey) {
        if (window.currentManualKey !== manualKey) return;
        if (window.renderActivities) window.renderActivities(manualKey);
        if (window.refreshVoce) window.refreshVoce();
    }
    const ico = (d, w) => `<svg width="${w || 14}" height="${w || 14}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const valueLabel = (k, v) => (k === 'status' || k === 'reportStatus') ? window.statusLabel(v) : k === 'priority' ? window.priorityLabel(v) : v;
    const FL = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>';
    const CALENDAR_ICON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></svg>';
    const USER = c => `<svg width="16" height="16" viewBox="0 0 24 24" fill="${c}" aria-hidden="true"><circle cx="12" cy="7" r="4.5"/><path d="M3.5 21a8.5 8.5 0 0117 0z"/></svg>`;
    const TICKET_PRESET_KEY = 'truspace.tickets.preset.DEFAULT';
    const PRESET_FIELDS = [
        { key: 'author', label: 'Autore' },
        { key: 'type', label: 'Item manuale' },
        { key: 'team', label: 'Team' },
        { key: 'activity', label: 'Attività' }
    ];
    const emptyPreset = () => Object.fromEntries(PRESET_FIELDS.map(f => [f.key, []]));
    const clonePreset = preset => Object.fromEntries(PRESET_FIELDS.map(f => [f.key, [...(preset[f.key] || [])]]));
    let savedTicketPreset = emptyPreset();
    try {
        const stored = JSON.parse(localStorage.getItem(TICKET_PRESET_KEY) || 'null');
        if (stored && typeof stored === 'object') {
            PRESET_FIELDS.forEach(f => {
                if (Array.isArray(stored[f.key])) savedTicketPreset[f.key] = stored[f.key].filter(v => typeof v === 'string');
            });
        }
    } catch (error) {
        console.warn('Impossibile leggere il preset ticket salvato: uso quello predefinito.', error);
    }
    let ticketPresetDraft = null;
    const fresh = () => ({
        q: '', filters: {}, mine: false, sort: { k: 'id', dir: -1 }, page: 1,
        size: +$('tkxSize').value || 48, hidden: {}, sel: new Set(),
        preset: clonePreset(savedTicketPreset), defaultDueOrder: false
    });
    let ctx = null, st = null, lastFocus = null, toastTimer = null, popFor = null;
    window.ticketsTabVisible = false;

    const get = (t, k) => k === 'snap' ? '' : k === 'id' ? (t.itemId || t.id) : k === 'reportStatus' ? reportStatusOf(t) : t[k];
    const reportStatusOf = ticket => {
        const report = ticket.executionReport;
        if (!report) return 'NOT STARTED';
        return report.status || (ticket.status === 'CLOSED' ? 'COMPLETED' : 'SAVED');
    };
    const isNum = v => v !== '' && v != null && isFinite(Number(v));
    function tier(t) {
        if (!t.due) return ['#cbd5e1', 'Nessuna scadenza'];
        const d = Math.ceil((new Date(t.due + 'T00:00:00') - new Date(new Date().toDateString())) / 864e5);
        return [d < 20 ? '#e11d48' : d <= 40 ? '#facc15' : '#10b981', d < 0 ? 'Scaduto da ' + (-d) + ' gg' : 'Scade tra ' + d + ' gg'];
    }
    // days left to the due date (null when the ticket has no due date) and its urgency zone (same tiers as the Manuals table)
    const daysLeft = t => t.due ? Math.ceil((new Date(t.due + 'T00:00:00') - new Date(new Date().toDateString())) / 864e5) : null;
    const zoneOf = t => { const d = daysLeft(t); return d === null ? 'none' : d < 20 ? 'red' : d <= 40 ? 'yellow' : 'green'; };
    const ticketPresetHasFilters = preset => PRESET_FIELDS.some(f => (preset[f.key] || []).length > 0);
    const updatePresetIndicator = () => {
        const dot = $('tkPresetDot');
        if (dot) dot.classList.toggle('hidden', !ticketPresetHasFilters(savedTicketPreset));
    };
    const scoped = () => {
        if (!ctx) return [];
        if (ctx.all) return allTicketRows();

        return window.TICKETS.filter(t =>
            t.manual === ctx.key &&
            (!ctx.activity || t.activity === ctx.activity)
        );
    };
    // perTicket=false: one row per item (used by the manuals dashboard); perTicket=true: one row per ticket
    function activityRows(perTicket) {
        return Object.entries(manualDataDict).flatMap(([key, manual]) =>
            (manual.activities || []).flatMap((activity, index) => {
                const primary = window.ensureActivityTicket(key, activity);
                if (!primary) return [];
                window.syncActivityTicket(key, activity);
                const row = document.querySelector('.manual-row[data-key="' + key + '"]');
                const category = activity.categoria || (row && row.dataset.category) || '';
                const tickets = perTicket ? window.TICKETS.filter(t => t.manual === key && t.activity === activity.name) : [primary];
                return tickets.map(ticket => ({
                    ...ticket,
                    itemId: activity.itemId || `${manual.id}-${index + 1}`,
                    manualTitle: manual.title,
                    title: ticket.seqTotal > 1 ? (ticket.own && ticket.own.title ? ticket.title : ticketTitle(ticket, activity.name)) : (ticket === primary ? activity.name : (ticket.title || activity.name)),
                    description: ticket.own && ticket.own.description ? ticket.description : activity.desc || activity.name,
                    author: activity.author && activity.author !== 'AUTHOR' ? activity.author : manual.author || '',
                    status: ticket.status === 'CLOSED' ? 'CLOSED' : activity.state || 'ACTIVE',
                    due: ticket.due || '',
                    result: activity.desc || '',
                    type: manual.title,
                    category: window.manualCategoryLabel(category),
                    team: activity.team || window.manualTeamForCategory(category),
                    priority: ticket.own && ticket.own.priority ? ticket.priority : activity.priorita || activity.prio || '',
                    snapshot: ticket.own && ticket.own.snapshot ? ticket.snapshot : activity.snapshot || ''
                }));
            })
        );
    }
    const allActivityRows = () => activityRows(false);
    const allTicketRows = () => activityRows(true);
    function filtered(list, skip) {
        const q = st.q.trim().toLowerCase();
        const preset = st.preset || emptyPreset();
        return list.filter(t => (!q || [t.title, t.description, t.manual, t.manualTitle, t.activity, t.author, t.assignee, t.status, reportStatusOf(t), t.team, t.category, t.type, t.priority, get(t, 'id')]
            .some(v => String(v == null ? '' : v).toLowerCase().includes(q))) && (!st.mine || t.assignee === CURRENT_USER) &&
            PRESET_FIELDS.every(f => !preset[f.key].length || preset[f.key].includes(String(t[f.key] == null ? '' : t[f.key]))) &&
            COLS.every(c => c.k === skip || !st.filters[c.k] || !st.filters[c.k].size || st.filters[c.k].has(String(get(t, c.k) == null ? '' : get(t, c.k)))));
    }
    function sorted(list) {
        if (ctx && ctx.all && st.defaultDueOrder) {
            return list.slice().sort((a, b) => {
                const aClosed = ['CLOSED', 'DELETED'].includes(a.status), bClosed = ['CLOSED', 'DELETED'].includes(b.status);
                if (aClosed !== bClosed) return aClosed ? 1 : -1;
                const ad = daysLeft(a), bd = daysLeft(b);
                if (ad === null || bd === null) return ad === bd ? Number(b.id) - Number(a.id) : ad === null ? 1 : -1;
                return ad - bd || Number(b.id) - Number(a.id);
            });
        }
        const { k, dir } = st.sort;
        return list.slice().sort((a, b) => {
            const x = get(a, k), y = get(b, k);
            return (isNum(x) && isNum(y) ? Number(x) - Number(y) : String(x == null ? '' : x).localeCompare(String(y == null ? '' : y), undefined, { numeric: true })) * dir;
        });
    }
    const activeKeys = () => COLS.filter(c => st.filters[c.k] && st.filters[c.k].size).map(c => c.k).concat(st.mine ? ['my'] : []);
    const stamp = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); $('tkxTime').textContent = d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds()); };

    function paintTicketPreset() {
        const box = $('tkPresetGroups');
        if (!box || !ticketPresetDraft) return;
        box.innerHTML = PRESET_FIELDS.map(field =>
            `<fieldset class="mb-3"><legend class="mb-1 text-[11px] font-bold uppercase tracking-wide text-slate-800">${field.label}</legend><div class="relative"><input type="search" data-preset-search="${field.key}" role="combobox" aria-expanded="false" aria-autocomplete="list" autocomplete="off" placeholder="Cerca ${field.label.toLowerCase()}..." class="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs focus:border-[#0ea5ae] focus:outline-none focus:ring-2 focus:ring-[#0ea5ae]"><ul data-preset-list="${field.key}" role="listbox" class="absolute left-0 right-0 z-40 mt-1 hidden max-h-40 overflow-auto rounded-md border border-slate-200 bg-white text-xs shadow-lg"></ul></div><div data-preset-chips="${field.key}" class="mt-2 flex flex-wrap gap-1.5">${ticketPresetChips(field.key)}</div></fieldset>`
        ).join('');
    }
    const ticketPresetLabel = (field, value) => value || (field === 'assignee' ? '(non assegnato)' : '(vuoto)');
    function ticketPresetChips(key) {
        return ticketPresetDraft[key].map(value =>
            `<button type="button" class="inline-flex items-center gap-1 rounded-md border border-teal-300 bg-teal-50 py-1 pl-2 pr-1.5 font-medium text-teal-800" data-preset-remove="${key}" data-value="${esc(value)}" title="Rimuovi ${esc(ticketPresetLabel(key, value))}">${esc(ticketPresetLabel(key, value))}<span aria-hidden="true" class="font-bold text-teal-600">\u2715</span></button>`
        ).join('');
    }
    function renderTicketPresetOptions(key, query) {
        const list = document.querySelector(`#tkPresetGroups [data-preset-list="${key}"]`);
        if (!list) return;
        const values = Array.from(new Set(scoped().map(ticket => String(ticket[key] == null ? '' : ticket[key]))))
            .filter(value => ticketPresetLabel(key, value).toLowerCase().includes(query.toLowerCase()))
            .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
        list.innerHTML = values.map(value => {
            const label = ticketPresetLabel(key, value), selected = ticketPresetDraft[key].includes(value);
            return `<li><button type="button" role="option" aria-selected="${selected}" data-preset-option="${key}" data-value="${esc(value)}" class="w-full rounded px-2 py-1.5 text-left hover:bg-teal-50 ${selected ? 'font-semibold text-teal-700' : 'text-slate-700'}">${esc(label)}${selected ? ' \u2713' : ''}</button></li>`;
        }).join('') || '<li class="px-2 py-1.5 text-slate-500">Nessun valore trovato</li>';
        list.classList.remove('hidden');
        const input = document.querySelector(`#tkPresetGroups [data-preset-search="${key}"]`);
        if (input) input.setAttribute('aria-expanded', 'true');
    }
    // folds a search box's option list back up (all of them when no key is given)
    function hideTicketPresetOptions(key) {
        const sel = key ? `[data-preset-list="${key}"]` : '[data-preset-list]';
        document.querySelectorAll('#tkPresetGroups ' + sel).forEach(list => {
            list.classList.add('hidden');
            const input = list.parentElement && list.parentElement.querySelector('[data-preset-search]');
            if (input) input.setAttribute('aria-expanded', 'false');
        });
    }
    // same as "Svuota" in the preset: wipe it (and the saved copy) - used by the reset buttons, like in the Manuals
    function wipeTicketPreset() {
        savedTicketPreset = emptyPreset();
        ticketPresetDraft = emptyPreset();
        try { localStorage.removeItem(TICKET_PRESET_KEY); } catch (error) { }
        if (st) st.preset = emptyPreset();
        updatePresetIndicator();
        const panel = $('tkPresetPanel');
        if (panel && !panel.classList.contains('hidden')) paintTicketPreset();
    }
    function setTicketPresetPanel(open) {
        const panel = $('tkPresetPanel');
        if (!panel) return;
        panel.classList.toggle('hidden', !open);
        $('tkPresetChevron').classList.toggle('rotate-180', open);
        $('tkPresetBtn').setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) {
            ticketPresetDraft = clonePreset(savedTicketPreset);
            paintTicketPreset();
            closePop();
        }
    }
    function saveTicketPreset() {
        savedTicketPreset = clonePreset(ticketPresetDraft || emptyPreset());
        if (st) st.preset = clonePreset(savedTicketPreset);
        try {
            localStorage.setItem(TICKET_PRESET_KEY, JSON.stringify(savedTicketPreset));
        } catch (error) {
            toast('Preset applicato, ma non è stato possibile salvarlo in questo browser.');
            console.error('Impossibile salvare il preset ticket.', error);
        }
        updatePresetIndicator();
        setTicketPresetPanel(false);
        if (st) { st.page = 1; render(); }
        const presetLabel = $('tkPresetLabel');
        if (presetLabel) { presetLabel.textContent = 'SALVATO \u2713'; setTimeout(() => { presetLabel.textContent = 'DEFAULT'; }, 1200); }
    }
    function resetTicketFilters() {
        wipeTicketPreset();
        st = fresh();
        st.preset = clonePreset(savedTicketPreset);
        st.defaultDueOrder = Boolean(ctx && ctx.all);
        $('tkSearch').value = '';
        $('tkPresetPanel').classList.add('hidden');
        $('tkPresetBtn').setAttribute('aria-expanded', 'false');
        $('tkPresetChevron').classList.remove('rotate-180');
        closePop();
        render();
        const icon = $('tkRefreshIcon');
        if (icon) { icon.classList.remove('spinning'); void icon.offsetWidth; icon.classList.add('spinning'); setTimeout(() => icon.classList.remove('spinning'), 600); }
    }

    function cell(t, c) {
        if (c.k === 'due') {      // Scadenza: date + urgency badge (replaces the coloured bar that used to sit on the left)
            const [col, tip] = tier(t), z = zoneOf(t);
            return `<td title="${esc(tip)}"><div class="due"><span class="tk-num dd">${esc(t.due || '-')}</span><span class="dbg" style="background:${col};color:${z === 'yellow' || z === 'none' ? '#0f172a' : '#fff'}">${esc(tip)}</span></div></td>`;
        }
        if (c.k === 'reportStatus') {
            const status = reportStatusOf(t);
            const style = status === 'COMPLETED' ? 'background:#dcfce7;color:#166534' : status === 'SAVED' ? 'background:#fef3c7;color:#92400e' : 'background:#f1f5f9;color:#475569';
            return `<td title="Stato rapporto: ${esc(window.statusLabel(status))}"><span style="display:inline-block;border-radius:9999px;padding:2px 8px;font-size:11px;font-weight:600;${style}">${esc(window.statusLabel(status))}</span></td>`;
        }
        if (c.k === 'assignee') return `<td title="${esc(t.assignee || '(non assegnato)')}">${esc(t.assignee || '(non assegnato)')}</td>`;
        if (c.k === 'snap') return `<td><button type="button" class="snapbtn" data-tsnap="${esc(t.id)}" title="Ingrandisci snapshot" aria-label="Ingrandisci snapshot dell'attività ${esc(t.title)}">${t.snapshot ? `<img class="snap" src="${esc(t.snapshot)}" alt="">` : (window.buildingSvg ? window.buildingSvg(String(t.manual) + t.id) : '<span class="snap"></span>')}</button></td>`;
        {
            const cl = [c.k === 'id' ? 'tk-num' : '', c.k === 'title' ? 't-title' : '', c.k === 'status' ? 'st-' + String(t.status).replace(/\s+/g, '_') : ''].filter(Boolean).join(' ');
            const shown = c.k === 'status' ? window.statusLabel(get(t, c.k)) : c.k === 'priority' ? window.priorityLabel(get(t, c.k)) : get(t, c.k);
            return `<td title="${esc(shown)}"${cl ? ' class="' + cl + '"' : ''}>${esc(shown)}</td>`;
        }
    }
    function render() {
        if (!ctx) return;
        updatePresetIndicator();
        const all = scoped(), list = sorted(filtered(all)), pages = Math.max(1, Math.ceil(list.length / st.size)); st.page = Math.min(st.page, pages);
        const vis = COLS.filter(c => !st.hidden[c.k]), act = activeKeys();
        const mineButton = $('tkxMine');
        if (mineButton) {
            mineButton.setAttribute('aria-pressed', String(st.mine));
            mineButton.style.color = st.mine ? '#e11d48' : '';
            mineButton.title = st.mine ? 'Mostra tutti i ticket' : 'Mostra i ticket assegnati a me';
        }
        const head = vis.map(c => `<th style="width:${c.w}px"${st.sort.k === c.k ? ` aria-sort="${st.sort.dir < 0 ? 'descending' : 'ascending'}"` : ''}><div class="th"><span class="l"><button type="button" class="sortb" ${c.nosort ? 'tabindex="-1" style="cursor:default"' : `data-sort="${c.k}" aria-label="Ordina per ${c.l}${st.sort.k === c.k ? st.sort.dir < 0 ? ', decrescente' : ', crescente' : ''}"`}>${c.l}</button>${st.sort.k === c.k ? `<span class="arr" aria-hidden="true">${st.sort.dir < 0 ? '\u2193' : '\u2191'}</span>` : ''}${c.k === 'due' ? `<button type="button" class="tkx-calendar-filter${st.filters.due && st.filters.due.size ? ' on' : ''}" data-date-pop="due" aria-label="Filtra per data pianificata" aria-pressed="${Boolean(st.filters.due && st.filters.due.size)}" title="Scegli una data">${CALENDAR_ICON}</button>` : ''}</span>${c.nosort ? '' : `<button type="button" class="fl${act.includes(c.k) ? ' on' : ''}" data-fl="${c.k}" aria-label="Filtra ${c.l}">${FL}</button>`}</div></th>`).join('');
        const rows = list.slice((st.page - 1) * st.size, st.page * st.size).map(t => {
            const del = t.status === 'DELETED';
            return `<tr data-tk="${esc(t.id)}" data-manual="${esc(t.manual)}" data-activity="${esc(t.activity)}" tabindex="0" class="${del ? 'del' : ''}" title="Apri attività ${esc(t.title)}">${vis.map(c => cell(t, c)).join('')}</tr>`;
        }).join('') ||
            `<tr><td class="none" colspan="${vis.length}">Nessuna attività per questa selezione.</td></tr>`;
        const g = $('tkxGrid'); g.style.width = vis.reduce((n, c) => n + c.w, 0) + 'px';
        g.innerHTML = `<colgroup>${vis.map(c => `<col style="width:${c.w}px">`).join('')}</colgroup><thead><tr>${head}</tr></thead><tbody>${rows}</tbody>`;
        $('tkxInfo').textContent = `Elementi totali: ${all.length} - pagina ${st.page} di ${pages} (${list.length} elementi filtrati)`;
        const nums = []; for (let p = Math.max(1, st.page - 2); p <= Math.min(pages, Math.max(1, st.page - 2) + 4); p++) nums.push(p);
        const b = (go, d, dis, lab) => `<button type="button" data-pg="${go}" ${dis ? 'disabled' : ''} aria-label="${lab}">${d}</button>`;
        $('tkxPager').innerHTML = b(1, '|\u2039', st.page === 1, 'Prima pagina') + b(st.page - 1, '\u2039', st.page === 1, 'Pagina precedente') +
            nums.map(p => `<button type="button" data-pg="${p}" class="${p === st.page ? 'cur' : ''}" aria-label="Pagina${p}"${p === st.page ? ' aria-current="page"' : ''}>${p}</button>`).join('') +
            b(st.page + 1, '\u203a', st.page === pages, 'Pagina successiva') + b(pages, '\u203a|', st.page === pages, 'Ultima pagina');
        $('tkxActive').style.color = act.length ? 'var(--acc)' : ''; syncSel();
        if (window.Dash && Dash.refresh) Dash.refresh();     // the dashboard above the table follows what the table shows
    }

    // ---- popovers (column filter, column chooser, active filters, settings) ----
    function closePop() { const p = $('tkxPop'); if (p) { p.classList.add('hidden'); popFor = null; } }
    function openPop(anchor, id, html) {
        const p = $('tkxPop'); if (popFor === id) { closePop(); return; }
        popFor = id; p.innerHTML = html; p.classList.remove('hidden');
        // keep the popover inside the window: below the button if it fits, else above, else scroll inside it
        const r = anchor.getBoundingClientRect(); p.style.maxHeight = ''; p.style.overflowY = '';
        p.style.left = Math.max(8, Math.min(r.left, innerWidth - 262)) + 'px';
        const h = p.offsetHeight, below = innerHeight - r.bottom - 14, above = r.top - 14;
        if (h <= below) p.style.top = (r.bottom + 6) + 'px';
        else if (h <= above) p.style.top = (r.top - 6 - h) + 'px';
        else { const room = Math.max(below, above); p.style.maxHeight = Math.max(140, room) + 'px'; p.style.overflowY = 'auto'; p.style.top = (below >= above ? r.bottom + 6 : Math.max(8, r.top - 6 - Math.max(140, room))) + 'px'; }
    }
    function filterPop(k, anchor) {
        const c = COLS.find(x => x.k === k), cur = st.filters[k] || new Set();
        const vals = Array.from(new Set(scoped().map(t => String(get(t, k) == null ? '' : get(t, k))))).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
        openPop(anchor, 'f:' + k, `<div class="pt">${c.l}</div><input type="text" id="tkxPs" placeholder="Cerca valore..." aria-label="Cerca valore" autocomplete="off"><div class="pl">` +
            (vals.map(v => `<label><input type="checkbox" data-fv="${esc(v)}" data-fk="${k}"${cur.has(v) ? ' checked' : ''}><span>${esc(valueLabel(k, v)) || '(vuoto)'}</span></label>`).join('') || '<div style="color:#6b7280;padding:4px 2px">Nessun valore</div>') + `</div><button type="button" class="pc" data-clearcol="${k}">Azzera filtro</button>`);
        const ps = $('tkxPs'); if (ps) ps.focus();
    }
    function datePop(anchor) {
        const cur = st.filters.due || new Set();
        openPop(anchor, 'date:due', `<div class="pt">Data pianificata</div><label class="tkx-date-choice" for="tkxDateFilter">Scegli una data</label><input type="date" id="tkxDateFilter" data-date-filter="due" value="${cur.size === 1 ? esc(Array.from(cur)[0]) : ''}" aria-label="Scegli una data pianificata"><button type="button" class="pc" data-clearcol="due">Azzera filtro</button>`);
    }
    function activePop(anchor) {
        const act = activeKeys(), name = k => k === 'my' ? 'Assegnati a me' : (COLS.find(c => c.k === k) || {}).l || k;
        openPop(anchor, 'active', `<div class="pt">Filtri attivi</div>` + (act.length ? act.map(k => `<label style="justify-content:space-between"><span><b>${name(k)}</b>${k === 'my' ? '' : ': ' + esc(Array.from(st.filters[k]).map(v => valueLabel(k, v) || '(vuoto)').join(', '))}</span><button type="button" data-clearcol="${k}" aria-label="Rimuovi filtro ${name(k)}" style="width:auto;color:#6b7280">\u2715</button></label>`).join('') +
            '<button type="button" class="pc" id="tkxClearAll">Azzera tutti</button>' : '<div style="color:#6b7280">Nessun filtro attivo.</div>') + (st.q ? `<div style="margin-top:8px;color:#6b7280">Ricerca titolo: \u201c${esc(st.q)}\u201d</div>` : ''));
    }
    function clearAll() {
        wipeTicketPreset();
        st.q = '';
        $('tkSearch').value = '';
        st.filters = {};
        st.mine = false;
        st.preset = clonePreset(savedTicketPreset);
        st.defaultDueOrder = Boolean(ctx && ctx.all);
        st.sort = st.defaultDueOrder ? { k: 'due', dir: 1 } : { k: 'id', dir: -1 };
        st.page = 1;
        closePop();
        render();
    }

    // ---- hooks used by dashboard-logic.js (the dashboard reads the table's rows and writes its clicks back as filters) ----
    window.TK = {
        active: () => !!ctx, ctx: () => ctx,
        scoped: () => ctx ? scoped() : [],
        rows: skip => ctx ? filtered(scoped(), skip) : [],            // what the table shows (skip = one filter to leave out)
        filters: () => (st && st.filters) || {},
        pick(k, v) { if (!st) return; const s = st.filters[k]; if (s && s.size === 1 && s.has(String(v))) delete st.filters[k]; else st.filters[k] = new Set([String(v)]); st.page = 1; render(); },
        set(k, vals) { if (!st) return; const a = Array.from(vals).map(String); if (a.length) st.filters[k] = new Set(a); else delete st.filters[k]; st.page = 1; render(); },
        clear(k) { if (!st) return; delete st.filters[k]; st.page = 1; render(); },
        clearAll() { if (st) clearAll(); },
        resetFilters() { if (st) resetTicketFilters(); },
        open: id => {
            if (!ctx) return;
            const activity = scoped().find(item => String(item.id) === String(id));
            if (activity) { backTo = 'list'; openDrawer(id, null); }
        },
        zone: zoneOf, days: daysLeft
    };

    // where the ticket page was opened from: 'list' (ticket list) or 'manual' (a manual's activity)
    let backTo = 'manual';

    // every activity/ticket of every manual (used by the manuals dashboard to drill down by category)
    window.manualActivityRows = () => allActivityRows();

    // Ticket navigation always uses the shared all-manuals list.
    window.openTickets = function (key, activityName) {
        if (!manualDataDict[key]) return;
        const activity = (manualDataDict[key].activities || []).find(item => item.name === activityName);
        const ticket = activity && window.ensureActivityTicket(key, activity);
        window.openAllActivities();
        backTo = 'manual';
        if (ticket) openDrawer(ticket.id, null);
    };

    window.openTicketPage = function (id, from) {
        const t = window.TICKETS.find(x => String(x.id) === String(id));
        if (!t) return;
        window.openAllActivities();
        backTo = from === 'list' ? 'list' : 'manual';   // 'manual' = back to the Voce it belongs to
        openDrawer(t.id, null);
    };

    window.openAllActivities = function () {
        ctx = { key: null, activity: null, all: true };
        st = fresh();
        st.defaultDueOrder = true;

        $('tkSearch').value = '';
        closePop();
        setTicketPresetPanel(false);
        stamp();

        window.ticketsTabVisible = true;

        const tab = $('tab-btn-tickets');
        if (tab) tab.classList.remove('hidden');

        $('tab3Label').textContent = 'Ticket';

        setMode('list');
        render();
        switchView('panel-tickets');
    };
    window.openAllTickets = window.openAllActivities;

    window.resetTicketsIfOther = function (key) {
        if (!ctx || ctx.key === key) return;
        ctx = null; window.ticketsTabVisible = false; setMode('list'); closePop();
        const b = $('tab-btn-tickets'); if (b) b.classList.add('hidden');
        if (!$('panel-tickets').classList.contains('hidden')) switchView('panel-items');
    };
    window.removeManualTickets = function (key) {
        window.TICKETS = window.TICKETS.filter(ticket => ticket.manual !== key);
        if (ctx && ctx.key === key) {
            ctx = null;
            window.ticketsTabVisible = false;
            setMode('list');
            closePop();
            const tab = $('tab-btn-tickets');
            if (tab) tab.classList.add('hidden');
            if (!$('panel-tickets').classList.contains('hidden')) switchView('panel-manuals');
        } else if (ctx && ctx.all) {
            render();
        }
    };
    function toast(msg) { const t = $('tkToast'); t.textContent = msg; t.classList.remove('hidden'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add('hidden'), 3200); }

    // ---- drawer: ticket detail + execution form ----
    // ---- ticket page ----
    const dueProgressOf = t => {
        const days = daysLeft(t);
        return days === null ? 0 : Math.max(0, Math.min(100, Math.round((84 - days) / 84 * 100)));
    };
    function longDate(txt) { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(txt || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString('it-IT', { day: '2-digit', month: 'long', year: 'numeric' }) : '-'; }
    const ICON_EDIT = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.1 2.1 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>';
    const ICON_CLIP = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.4 11.1l-9.2 9.2a6 6 0 01-8.5-8.5l9.2-9.2a4 4 0 015.7 5.7l-9.2 9.2a2 2 0 01-2.8-2.8l8.5-8.5"/><path d="M5 3v4M3 5h4"/></svg>';
    const plannedOf = t => String(t.planned == null ? (manualDataDict[t.manual] && manualDataDict[t.manual].planned) || 'false' : t.planned).toLowerCase() === 'true' ? 'true' : 'false';
    function setMode(m) {
        $('panel-tickets').dataset.mode = m;
        if (m === 'list' && ctx) {
            $('tab3Label').textContent = ctx.all
                ? 'Ticket'
                : 'Attività (' + manualDataDict[ctx.key].title +
                (ctx.activity ? ' › ' + ctx.activity : '') + ')';
        }
    }
    function renderDetails() {
        const t = curT; if (!t) return;
        const manual = manualDataDict[t.manual];
        const activity = (manual?.activities || []).find(item => item.name === t.activity);
        const planning = t.planning || (activity && activity.planning) || 'MANUAL';
        const frequency = t.frequenza || (activity && activity.frequenza) || '';
        const tags = Array.isArray(manual?.tags) ? manual.tags : [];
        const deadlineZone = zoneOf(t);
        const progressColor = { red: 'bg-rose-500', yellow: 'bg-amber-400', green: 'bg-emerald-500', none: 'bg-slate-400' }[deadlineZone];
        const prog = dueProgressOf(t), cell = (k, v) => `<div><dt class="font-bold text-slate-500 uppercase text-xs">${k}</dt><dd class="mt-1 font-medium text-slate-800 break-words">${v}</dd></div>`;
        const stCls = t.status === 'ADDED' ? 'text-teal-700 font-bold' : t.status === 'DELETED' ? 'text-rose-700 font-bold' : '';
        const atts = t.attachments || [];
        $('tkPane-details').innerHTML = `<div class="bg-[#0097a7] text-white px-5 py-2.5 font-bold tracking-wider text-base uppercase flex justify-between items-center gap-3"><span>Dettagli ticket</span></div>` +
            `<div class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 bg-white">` +
            `<div class="lg:col-span-3 p-5 flex flex-col items-center justify-center schematic-box"><button type="button" id="tkvImg" class="block w-full max-w-56 aspect-[4/3] overflow-hidden rounded-lg border border-slate-200 bg-slate-100 cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-teal-500" title="Ingrandisci snapshot" aria-label="Ingrandisci snapshot del ticket ${esc(t.id)}">${t.snapshot ? `<img src="${esc(t.snapshot)}" alt="" class="w-full h-full object-cover">` : (window.buildingSvg ? window.buildingSvg(String(t.manual) + t.id) : '')}</button><span class="mt-2 inline-block px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-mono text-[10px] font-bold">SNAPSHOT MODELLO</span></div>` +
            `<div class="lg:col-span-5 p-5 text-sm"><div class="flex items-center justify-between gap-2 mb-4"><h3 class="font-bold text-xs uppercase tracking-wider text-slate-800">Dati ticket</h3><button type="button" id="tkvEditDetails" class="tkv-ic" aria-label="Modifica i dettagli" title="Modifica">${ICON_EDIT}</button></div>` +
            `<dl class="grid grid-cols-2 gap-y-4 gap-x-3">${cell('ID ticket', '#' + esc(t.id))}${cell('Stato', `<span class="${stCls}">${esc(window.statusLabel(t.status))}</span>`)}${cell('Creato', esc(longDate(t.created || (t.history && t.history[0] && t.history[0].at))))}${cell('Pianificato', `<span class="inline-flex items-center gap-1">${esc(longDate(t.scheduled))}</span>`)}${cell('Programmata', esc(plannedOf(t) === 'true' ? 'Sì' : 'No'))}${cell('Pianificazione', esc(planning === 'AUTOMATIC' ? 'Automatica' : 'Manuale'))}${cell('Frequenza (giorni)', esc(frequency || '-'))}${cell('Categoria', esc(t.category || '-'))}${cell('Team', esc(t.team || '-'))}${cell('Priorità', esc(window.priorityLabel(t.priority) || '-'))}${cell('Scadenza', esc(longDate(t.due)))}</dl>` +
            `<div class="mt-4"><div class="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">Tag assegnati:</div><div class="flex flex-wrap gap-2">${tags.length ? tags.map((tag, index) => `<span class="rounded px-2 py-0.5 text-xs font-medium ${index ? 'border border-teal-100 bg-teal-50 text-teal-700' : 'bg-slate-100 text-slate-700'}">${esc(tag)}</span>`).join('') : '<span class="text-sm text-slate-500">-</span>'}</div></div>` +
            `<div class="mt-5 pt-4 border-t border-slate-100"><div class="flex items-center justify-between gap-3 mb-2"><span class="text-xs font-bold uppercase tracking-wider text-slate-500">Avanzamento</span><span class="text-xs font-mono font-bold text-slate-700">${prog}%</span></div><div class="h-2.5 rounded-full bg-slate-200 overflow-hidden" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${prog}" aria-label="Avanzamento calcolato sulla scadenza"><div class="h-full ${progressColor}" style="width:${prog}%"></div></div></div></div>` +
            `<div class="lg:col-span-4 p-4 flex flex-col gap-5"><section><h3 class="pb-2 border-b border-slate-100 font-bold text-xs uppercase tracking-wider text-slate-800">Descrizione</h3><p class="pt-3 text-sm text-slate-700 whitespace-pre-wrap break-words">${esc(t.description || t.title || '-')}</p></section>` +
            `<section><div class="flex items-center justify-between gap-2 pb-2 border-b border-slate-100"><h3 class="font-bold text-xs uppercase tracking-wider text-slate-800">Allegati</h3><button type="button" id="tkvAttach" class="tkv-ic" aria-label="Aggiungi allegato" title="Aggiungi allegato">${ICON_CLIP}</button><input type="file" id="tkvFile" multiple class="sr-only" tabindex="-1" aria-hidden="true"></div>` +
            `<ul class="pt-2 text-sm text-slate-700 space-y-1">${atts.length ? atts.map((f, i) => `<li class="flex items-center gap-2"><span class="min-w-0 flex-1 truncate">${esc(f.name)}</span><span class="text-xs text-slate-400">${f.size ? Math.max(1, Math.round(f.size / 1024)) + ' KB' : ''}</span><button type="button" class="tkv-ic !w-6 !h-6" data-rmatt="${i}" aria-label="Rimuovi ${esc(f.name)}" title="Rimuovi">\u2715</button></li>`).join('') : '<li class="text-slate-400">Nessun allegato.</li>'}</ul></section></div>` +
            `</div>`;
    }
    //unused buttons
    // <button type="button" id="tkvEditDetails" class="tkv-ic" aria-label="Modifica i dettagli" title="Modifica">${ICON_EDIT}</button>
    // <button type="button" id="tkvEditSched" class="tkv-ic !w-6 !h-6" aria-label="Modifica la data pianificata" title="Modifica">${ICON_EDIT}</button>

    function openDrawer(id, btn) {      // (name kept: grid rows call it) -> opens the ticket page
        const t = window.TICKETS.find(x => String(x.id) === String(id)); if (!t) return;
        const data = manualDataDict[t.manual];
        lastFocus = btn; curT = t;
        $('tkvBadge').textContent = 'TICKET #' + t.id; $('tkvCtx').textContent = data.title + ' \u203a ' + (t.activity || '');
        $('tkvTitle').textContent = t.title || ('Ticket #' + t.id);
        $('tab3Label').textContent = 'Ticket #' + t.id + ' (' + (t.title || '') + ')';
        const backBtn = $('tkvBack');      // the Back button says where it goes
        if (backBtn) { const tn = Array.from(backBtn.childNodes).filter(n => n.nodeType === 3 && n.textContent.trim()).pop(); if (tn) tn.textContent = backTo === 'list' ? ' Torna ai Ticket ' : ' Torna alla Item '; }
        renderDetails(); renderPanes(); setMode('detail'); setTab('exec'); window.scrollTo({ top: 0 }); $('tkTab-exec').focus();
        renderExecutionChecklist(t);
        renderExecutionReport(t);
    }
    function closeTicketPage() { setMode('list'); if (lastFocus && document.body.contains(lastFocus)) lastFocus.focus(); }
    const plannedOpts = [['true', 'true'], ['false', 'false']], catOpts = window.manualCategoryOptions;
    const teamOpts = () => (typeof ACT_TEAMS !== 'undefined' ? ACT_TEAMS : [['Pulitori', 'Pulitori'], ['Manutentori', 'Manutentori']]);
    const prioOpts = [['HIGH', 'Alta'], ['MEDIUM', 'Media'], ['LOW', 'Bassa']];
    // photo + checklist chosen in the "Modifica dettagli ticket" form
    function applyPhotoAndChecklist(t, v, activity, ownOnly) {
        const photo = v.snapshot || '';
        if (photo !== (t.snapshot || '')) {
            t.snapshot = photo;
            if (ownOnly) { t.own = t.own || {}; t.own.snapshot = true; } else if (activity) activity.snapshot = photo;
            logT(t, photo ? 'Foto aggiornata' : 'Foto rimossa');
        }
        const before = ensureTicketChecklist(t), byId = new Map(before.map(item => [item.id, item]));
        const next = (v.checklist || []).map((item, index) => ({ id: byId.has(item.id) ? item.id : `check-${t.id}-${Date.now()}-${index}`, text: item.text, done: byId.has(item.id) ? byId.get(item.id).done : false }));
        before.filter(item => !next.some(n => n.id === item.id)).forEach(item => logT(t, `Voce checklist rimossa: ${item.text}`));
        next.forEach(item => {
            const old = byId.get(item.id);
            if (!old) logT(t, `Voce checklist aggiunta: ${item.text}`);
            else if (old.text !== item.text) logT(t, `Voce checklist modificata: ${old.text} \u2192 ${item.text}`);
        });
        t.checklist = next;
    }
    function editDetails(ticket, afterSave) {
        const t = ticket || curT; if (!t) return;
        if (t.seqTotal > 1) return editSetTicket(t, afterSave);
        const activity = (manualDataDict[t.manual].activities || []).find(item => item.name === t.activity);
        const done = () => { if (afterSave) afterSave(); else { openDrawer(t.id, lastFocus); render(); } };
        openForm({
            title: 'Modifica dettagli ticket', submit: 'Salva', fields: [
                { name: 'title', label: 'Titolo', required: true, value: t.title || '' }, { name: 'description', label: 'Descrizione', type: 'textarea', value: t.description || t.title || '' },
                { name: 'planned', label: 'Programmata', type: 'select', options: plannedOpts, value: plannedOf(t) }, { name: 'category', label: 'Categoria', type: 'select', options: catOpts, value: t.category || 'Pulizie' },
                { name: 'team', label: 'Team', type: 'select', options: teamOpts(), value: t.team || teamOpts()[0][0] }, { name: 'priority', label: 'Priorità', type: 'select', options: prioOpts, value: t.priority || 'LOW' },
                { name: 'planning', label: 'Pianificazione', type: 'radio', options: [['AUTOMATIC', 'Automatica'], ['MANUAL', 'Manuale']], value: t.planning || (activity && activity.planning) || 'MANUAL' },
                {
                    name: 'frequenza', label: 'Frequenza (giorni)', type: 'text', inputmode: 'numeric', placeholder: 'es. 30', hint: 'Ogni quanti giorni si ripete (solo numeri).', value: t.frequenza || (activity && activity.frequenza) || '',
                    validate: (value, values) => {
                        const frequency = String(value).trim();
                        if (frequency && !/^\d+$/.test(frequency)) return 'Frequenza: inserisci un numero intero di giorni.';
                        if (values.planning === 'AUTOMATIC' && !frequency) return 'Con pianificazione Automatica indica la frequenza in giorni.';
                        return '';
                    }
                },
                { name: 'due', label: 'Scadenza', type: 'date', value: t.due || '', validate: value => t.scheduled && value && value < t.scheduled ? 'La scadenza precede la data pianificata.' : '' },
                { name: 'snapshot', label: 'Foto', type: 'image', value: t.snapshot || '' },
                { name: 'checklist', label: 'Checklist', type: 'checklist', value: ensureTicketChecklist(t) }], onSubmit: v => {
                    const title = v.title.trim().toUpperCase();
                    if (activity && manualDataDict[t.manual].activities.some(item => item !== activity && item.name === title)) return 'Esiste già un’attività con questo nome.';
                    Object.assign(t, { title, description: v.description.trim(), planned: v.planned, category: v.category, team: v.team, priority: v.priority, planning: v.planning, frequenza: v.frequenza.trim(), due: v.due });
                    if (activity) {
                        const oldName = activity.name;
                        Object.assign(activity, {
                            name: t.title,
                            desc: t.description,
                            categoria: window.manualCategoryCode(v.category),
                            team: v.team,
                            priorita: v.priority,
                            prio: v.priority,
                            planning: v.planning,
                            frequenza: v.frequenza.trim(),
                            from: t.scheduled || activity.from,
                            to: v.due
                        });
                        t.activity = activity.name;
                        if (window.syncActivityTicket) window.syncActivityTicket(t.manual, activity, oldName);
                        t.scheduled = activity.from;
                        t.due = activity.to;
                        refreshManualActivityDates(t.manual);
                    }
                    applyPhotoAndChecklist(t, v, activity, false);
                    logT(t, 'Dettagli modificati'); done();
                }
        });
    }
    // one ticket of a multi-ticket item: only this ticket changes, the item and its other tickets are left alone
    function editSetTicket(t, afterSave) {
        const assignees = [''].concat(ASSIGNEES.includes(t.assignee) || !t.assignee ? ASSIGNEES : ASSIGNEES.concat(t.assignee));
        openForm({
            title: `Modifica dettagli ticket #${t.id}`, submit: 'Salva', layout: 'grid', fields: [
                { name: 'title', label: 'Titolo', required: true, value: t.title || '' },
                { name: 'assignee', label: 'Assegnatario', type: 'select', options: assignees.map(a => [a, a || 'Non assegnato']), value: t.assignee || '' },
                { name: 'description', label: 'Descrizione', type: 'textarea', value: t.description || t.title || '' },
                { name: 'priority', label: 'Priorità', type: 'select', options: prioOpts, value: t.priority || 'LOW' },
                { name: 'scheduled', label: 'Data pianificata', type: 'date', value: t.scheduled || '' },
                { name: 'due', label: 'Scadenza', type: 'date', value: t.due || '', validate: (value, values) => values.scheduled && value && value < values.scheduled ? 'La scadenza precede la data pianificata.' : '' },
                { name: 'snapshot', label: 'Foto', type: 'image', value: t.snapshot || '' },
                { name: 'checklist', label: 'Checklist', type: 'checklist', value: ensureTicketChecklist(t) }
            ], onSubmit: v => {
                const next = { title: v.title.trim(), description: v.description.trim(), priority: v.priority, scheduled: v.scheduled, due: v.due };
                t.own = t.own || {};
                Object.keys(next).forEach(k => { if (next[k] !== (t[k] || '')) { t[k] = next[k]; t.own[k] = true; } });
                if ((v.assignee || '') !== (t.assignee || '')) { t.own.assignee = true; setTicketAssignee(t, v.assignee || ''); }
                applyPhotoAndChecklist(t, v, null, true);
                logT(t, 'Dettagli modificati');
                if (afterSave) afterSave(); else { openDrawer(t.id, lastFocus); render(); }
            }
        });
    }
    window.editTicketDetails = function (id, afterSave) {
        const t = window.TICKETS.find(x => String(x.id) === String(id)); if (t) editDetails(t, afterSave);
    };
    function editScheduled() {
        const t = curT; if (!t) return;
        openForm({
            title: 'Data pianificata', submit: 'Salva', fields: [{ name: 'scheduled', label: 'Data pianificata', type: 'date', value: t.scheduled || '', validate: value => t.due && value && value > t.due ? 'La data pianificata supera la scadenza.' : '' }], onSubmit: v => {
                t.scheduled = v.scheduled;
                const activity = (manualDataDict[t.manual]?.activities || []).find(item => item.name === t.activity);
                if (activity) {
                    activity.from = v.scheduled;
                    activity.to = t.due;
                    if (window.syncActivityTicket) window.syncActivityTicket(t.manual, activity);
                    t.scheduled = activity.from;
                    t.due = activity.to;
                    refreshManualActivityDates(t.manual);
                }
                logT(t, 'Data pianificata: ' + (v.scheduled || '-')); renderDetails(); renderPanes();
            }
        });
    }
    document.addEventListener('click', e => {
        if (!curT) return; const T = s => e.target.closest(s); let x;
        if (T('#tkvBack')) {
            const manualKey = curT.manual;
            if (backTo === 'list') {
                closeTicketPage();
            } else if (manualDataDict[manualKey]) {
                setMode('list');
                window.openManualActivity(manualKey, curT.activity);
            } else {
                window.openAllTickets();
            }
        }
        else if (T('#tkvEditDetails')) editDetails();
        else if (T('#tkvEditSched')) editScheduled();
        else if (T('#tkvAttach')) $('tkvFile').click();
        else if (T('#tkvImg')) { if (window.showSnapshot) showSnapshot('Ticket #' + curT.id + ' \u00b7 ' + (curT.title || ''), curT.snapshot, String(curT.manual) + curT.id, T('#tkvImg')); }
        else if (x = T('[data-rmatt]')) { const f = (curT.attachments || []).splice(+x.dataset.rmatt, 1)[0]; if (f) { logT(curT, 'Allegato rimosso: ' + f.name); renderDetails(); renderPanes(); } }
    });
    document.addEventListener('change', e => {
        if (e.target.id !== 'tkvFile' || !curT) return;
        const files = Array.from(e.target.files || []); if (!files.length) return;
        (curT.attachments = curT.attachments || []).push(...files.map(f => ({ name: f.name, size: f.size })));
        logT(curT, 'Allegato aggiunto: ' + files.map(f => f.name).join(', ')); renderDetails(); renderPanes();
    });
    function closeDrawer() { /* the ticket opens as a page now, nothing to close with Esc */ }


    // ---- drawer tabs: Execution | Comments | History | Users ----
    // Optional fields on a ticket:  comments:[{at,user,text}]  history:[{at,user,text}]  users:[{name,role}]   (at = 'YYYY-MM-DD HH:MM')
    const TABS = ['exec', 'comments', 'history', 'users'];
    let curT = null;
    const ini = n => String(n || '?').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
    const nowStr = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); };
    function createActivityTicket(key, activity, id) {
        const manual = manualDataDict[key], row = document.querySelector('.manual-row[data-key="' + key + '"]');
        ensureActivityDates(activity);
        const category = activity.categoria || (row && row.dataset.category) || 'PULIZIE';
        const author = activity.author && activity.author !== 'AUTHOR' ? activity.author : manual.author || CURRENT_USER;
        const activityStatus = activity.state || 'ACTIVE';
        const assignee = activity.assignee !== undefined ? activity.assignee : randomAssignee();
        const ticket = {
            id, manual: key, activity: activity.name, title: activity.name, description: activity.desc || activity.name,
            assignee, author, status: activityStatus, result: '',
            type: manual.title, planned: activity.planned == null ? manual.planned || 'false' : activity.planned, category: window.manualCategoryLabel(category),
            team: activity.team || window.manualTeamForCategory(category),
            priority: activity.priorita || activity.prio || '', planning: activity.planning || 'MANUAL', frequenza: activity.frequenza || '', snapshot: activity.snapshot || '', due: activity.to,
            history: [{ at: nowStr(), user: author, text: 'Attività caricata dalla Item Manuale' }],
            comments: [], users: [{ name: author, role: 'Autore' }].concat(assignee && assignee !== author ? [{ name: assignee, role: 'Assegnatario' }] : []), created: nowStr().slice(0, 10),
            scheduled: activity.from, element: '', attachments: []
        };
        activity.ticketId = ticket.id;
        if (activityStatus === 'DELETED') {
            ticket.prevStatus = ticket.status;
            ticket.status = 'DELETED';
            ticket.activityDeleted = true;
        }
        return ticket;
    }
    window.ensureActivityTicket = function (key, activity) {
        if (!manualDataDict[key] || !activity) return null;
        let ticket = window.TICKETS.find(item => item.manual === key && item.activity === activity.name);
        if (!ticket) {
            let id = window.TICKETS.reduce((max, item) => Math.max(max, Number(item.id) || 0), 539);
            const created = createItemTickets(key, activity, () => ++id);   // the item's whole ticket set (1 ticket when it has no set)
            window.TICKETS.push(...created);
            ticket = created[0];
        }
        activity.ticketId = ticket.id;
        return ticket;
    };
    window.syncActivityTicket = function (key, activity, oldName) {
        const siblings = window.TICKETS.filter(item => item.manual === key && item.activity === (oldName || activity.name));
        if (!siblings.length) return window.ensureActivityTicket(key, activity);
        ensureActivityDates(activity);
        const firstPlain = siblings.find(t => !t.seq);   // tickets created by hand keep their own title and dates
        siblings.forEach(t => syncOneTicket(key, activity, t, !!t.seq || t === firstPlain));
        activity.ticketId = siblings[0].id;
        return siblings[0];
    };
    function setTicketAssignee(ticket, wanted) {
        if (wanted === ticket.assignee) return;
        ticket.assignee = wanted;
        const users = (ticket.users || []).map(u => ({ ...u, role: String(u.role || '').split(' · ').filter(r => r && r !== 'Assegnatario').join(' · ') })).filter(u => u.role);
        if (wanted) { const ex = users.find(u => u.name === wanted); if (ex) ex.role = [ex.role, 'Assegnatario'].join(' · '); else users.push({ name: wanted, role: 'Assegnatario' }); }
        ticket.users = users;
        if (ticket.history) logT(ticket, wanted ? `Assegnato a ${wanted}` : 'Assegnatario rimosso');
    }
    function syncOneTicket(key, activity, ticket, full) {
        ticket.activity = activity.name;
        const own = ticket.own || {};   // fields edited on this ticket alone (multi-ticket items) stay as edited
        if (full) {
            const row = document.querySelector('.manual-row[data-key="' + key + '"]');
            const category = activity.categoria || (row && row.dataset.category) || 'PULIZIE';
            if (!own.description) ticket.description = activity.desc || activity.name;
            ticket.author = activity.author && activity.author !== 'AUTHOR' ? activity.author : manualDataDict[key].author || CURRENT_USER;
            if (ticket.planned == null) ticket.planned = activity.planned == null ? manualDataDict[key].planned || 'false' : activity.planned;
            ticket.category = window.manualCategoryLabel(category);
            ticket.type = manualDataDict[key].title;
            ticket.team = activity.team || window.manualTeamForCategory(category);
            if (!own.priority) ticket.priority = activity.priorita || activity.prio || '';
            ticket.planning = activity.planning || 'MANUAL';
            ticket.frequenza = activity.frequenza || '';
            if (ticket.seq) {
                const d = occurrenceDates(activity, ticket.seq, ticket.seqTotal);
                if (!own.title) ticket.title = ticketTitle(ticket, activity.name);
                if (!own.due) ticket.due = d.due;
                if (!own.scheduled) ticket.scheduled = d.scheduled;
            } else {
                ticket.title = activity.name; ticket.due = activity.to; ticket.scheduled = activity.from;
            }
            if (!own.assignee) {   // the assignee chosen on the activity wins; the ticket's people list follows it
                const wanted = activity.assignee !== undefined ? activity.assignee : (ticket.assignee || randomAssignee());
                setTicketAssignee(ticket, wanted);
            }
            ticket.result = activity.desc || '';
            if (!own.snapshot) ticket.snapshot = activity.snapshot || '';
        }
        const activityStatus = activity.state || 'ACTIVE';
        if (activityStatus === 'DELETED' && ticket.status !== 'DELETED') {
            ticket.prevStatus = ticket.status;
            ticket.status = 'DELETED';
            ticket.activityDeleted = true;
        } else if (activityStatus !== 'DELETED') {
            if (ticket.status !== 'CLOSED' || activityStatus !== 'ACTIVE') ticket.status = activityStatus;
            delete ticket.prevStatus;
            delete ticket.activityDeleted;
        }
        return ticket;
    }
    function usersOf(t) {
        if (t.users && t.users.length) return t.users;
        const l = []; if (t.author) l.push({ name: t.author, role: 'Autore' }); if (t.assignee && t.assignee !== t.author) l.push({ name: t.assignee, role: 'Assegnatario' }); return l;
    }
    function setTab(k, focus) {
        TABS.forEach(n => {
            const b = $('tkTab-' + n), p = $('tkPane-' + n), on = n === k;
            b.setAttribute('aria-selected', on ? 'true' : 'false');
            b.tabIndex = on ? 0 : -1;
            if (n !== 'details') p.hidden = !on;
            if (on && focus) b.focus();
        });
        $('tkvBody').hidden = false;
    }
    function renderPanes() {
        const t = curT; if (!t) return;
        const cm = t.comments || [], hs = (t.history || []).slice().sort((a, b) => String(b.at).localeCompare(String(a.at))), us = usersOf(t);
        $('tkCnt-comments').textContent = cm.length; $('tkCnt-history').textContent = hs.length; $('tkCnt-users').textContent = us.length;
        const av = n => `<span class="tk-av" aria-hidden="true">${esc(ini(n))}</span>`;
        $('tkPane-comments').innerHTML = `<div class="tkd-pad"><div id="tkCmList" aria-live="polite">` +
            (cm.length ? cm.map(c => `<article class="tkd-cm">${av(c.user)}<div><div class="tkd-meta"><b>${esc(c.user)}</b><span class="tk-num">${esc(c.at)}</span></div><p>${esc(c.text)}</p></div></article>`).join('') : '<p class="tkd-empty">Nessun commento. Scrivi il primo qui sotto.</p>') +
            `</div><label class="tkd-lab" for="tkCmText">Aggiungi un commento</label><textarea id="tkCmText" rows="3" placeholder="Scrivi un commento..."></textarea><div class="tkd-act"><button type="button" id="tkCmSend" class="tkd-send" disabled>Invia Commento</button></div></div>`;
        $('tkPane-history').innerHTML = `<div class="tkd-pad">` + (hs.length ? '<ol class="tkd-tl">' + hs.map(h => `<li><span class="dot"></span><div class="tkd-meta"><b>${esc(h.text)}</b></div><div class="tkd-sub"><span class="tk-num">${esc(h.at)}</span>${h.user ? ' \u00b7 ' + esc(h.user) : ''}</div></li>`).join('') + '</ol>' : '<p class="tkd-empty">Nessuna attivit\u00e0 registrata.</p>') + '</div>';
        $('tkPane-users').innerHTML = `<div class="tkd-pad space-y-5"><section aria-labelledby="tkAssigneeHeading"><h3 id="tkAssigneeHeading" class="text-sm font-bold text-slate-800">Assegnatario</h3><p class="mt-1 text-xs text-slate-500">Assegna questo ticket a un utente.</p><div class="mt-3 flex flex-col sm:flex-row gap-2"><label class="sr-only" for="tkAssigneeSelect">Seleziona assegnatario</label><select id="tkAssigneeSelect" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"><option value="">(Non assegnato)</option>${ASSIGNEES.map(name => `<option value="${esc(name)}"${t.assignee === name ? ' selected' : ''}>${esc(name)}</option>`).join('')}</select><button type="button" id="tkAssigneeSave" class="rounded-lg px-4 py-2 text-sm font-semibold text-white border-[#00b8b1] hover:border-[#009d98] bg-[#00b8b1] hover:bg-[#009d98] focus:outline-none focus:ring-2 focus:ring-[#00b8b1] focus:ring-offset-1">Salva assegnazione</button></div></section><section aria-labelledby="tkUsersHeading"><h3 id="tkUsersHeading" class="mb-2 text-sm font-bold text-slate-800">Utenti collegati</h3>` + (us.length ? us.map(u => `<div class="tkd-user">${av(u.name)}<div><div><b style="font-weight:600">${esc(u.name)}</b>${u.name === CURRENT_USER ? '<span class="tkd-me">Tu</span>' : ''}</div><div class="tkd-sub">${esc(u.role || '')}</div></div></div>`).join('') : '<p class="tkd-empty">Nessun utente collegato.</p>') + '</section></div>';
    }
    function assignTicket(ticket, assignee) {
        const name = String(assignee || '');
        ticket.assignee = name;
        const users = usersOf(ticket).map(user => {
            const roles = String(user.role || '').split(' · ').filter(role => role && role !== 'Assegnatario');
            return { ...user, role: roles.join(' · ') };
        }).filter(user => user.role);
        if (name) {
            const existing = users.find(user => user.name === name);
            if (existing) existing.role = [existing.role, 'Assegnatario'].filter(Boolean).join(' · ');
            else users.push({ name, role: 'Assegnatario' });
        }
        ticket.users = users;
        logT(ticket, name ? `Assegnato a ${name}` : 'Assegnatario rimosso');
        renderPanes();
        render();
        toast(name ? `Ticket assegnato a ${name}.` : 'Assegnatario rimosso.');
    }
    function sendComment() {
        const ta = $('tkCmText'), txt = ta ? ta.value.trim() : ''; if (!txt || !curT) return;
        const at = nowStr();
        (curT.comments = curT.comments || []).push({ at, user: CURRENT_USER, text: txt });
        (curT.history = curT.history || []).push({ at, user: CURRENT_USER, text: 'Commento aggiunto' });
        renderPanes(); $('tkCmText').focus();
    }
    document.addEventListener('click', e => {
        let x;
        if (x = e.target.closest('#tkTabs [data-tktab]')) setTab(x.dataset.tktab);
        else if (e.target.closest('#tkCmSend')) sendComment();
    });
    document.addEventListener('keydown', e => {
        if (e.target.closest && e.target.closest('#tkTabs') && ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
            e.preventDefault(); const cur = TABS.findIndex(n => $('tkTab-' + n).getAttribute('aria-selected') === 'true');
            const nxt = e.key === 'Home' ? 0 : e.key === 'End' ? TABS.length - 1 : (cur + (['ArrowRight', 'ArrowDown'].includes(e.key) ? 1 : -1) + TABS.length) % TABS.length; setTab(TABS[nxt], true);
        } else if (e.target.id === 'tkCmText' && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); sendComment(); }
    });
    document.addEventListener('input', e => { if (e.target.id === 'tkCmText') $('tkCmSend').disabled = !e.target.value.trim(); });

    // ---- selection, add and remove (Status column follows) ----
    const curList = () => ctx ? sorted(filtered(scoped())) : [];
    function syncSel() {
        const list = curList(), picked = list.filter(t => st.sel.has(String(t.id))), n = picked.length, all = $('tkxAll');
        if (all) { all.checked = list.length > 0 && n === list.length; all.indeterminate = n > 0 && n < list.length; }
        $('tkxSelInfo').textContent = n ? n + (n === 1 ? ' selezionato' : ' selezionati') : '';
        const live = picked.filter(t => t.status !== 'DELETED').length, rm = $('tkxRemove');
        rm.textContent = n && live === 0 ? 'Ripristina' : 'Rimuovi'; rm.disabled = n === 0;
        $('tkxSelAll').textContent = list.length && n === list.length ? 'Deseleziona tutto' : 'Seleziona tutto';
    }
    function paintSel() {
        document.querySelectorAll('#tkxGrid tbody tr[data-tk]').forEach(r => { const on = st.sel.has(r.dataset.tk); r.classList.toggle('sel', on); const c = r.querySelector('.chk'); if (c) c.checked = on; });
        syncSel();
    }
    const logT = (t, text) => (t.history = t.history || []).push({ at: nowStr(), user: CURRENT_USER, text });
    function deleteCurrentTicket() {
        if (!curT || curT.status === 'DELETED') return;
        if (!window.confirm(`Eliminare il ticket #${curT.id}? Potrà essere ripristinato dalla lista ticket.`)) return;
        curT.prevStatus = curT.status;
        logT(curT, `Stato: ${window.statusLabel(curT.status)} → ${window.statusLabel('DELETED')}`);
        curT.status = 'DELETED';
        render();
        toast('Ticket eliminato. Puoi ripristinarlo dalla lista ticket.');
        window.openAllTickets();
    }
    function removeOrRestore() {
        const picked = curList().filter(t => st.sel.has(String(t.id))); if (!picked.length) return;
        const live = picked.filter(t => t.status !== 'DELETED');
        if (live.length === 0) picked.forEach(t => { const back = t.prevStatus || 'NEW'; logT(t, 'Stato: DELETED \u2192 ' + back); t.status = back; delete t.prevStatus; });
        else live.forEach(t => { logT(t, 'Stato: ' + t.status + ' \u2192 DELETED'); t.prevStatus = t.status; t.status = 'DELETED'; });
        st.sel.clear(); render();
    }
    function addTicket() {
        const data = manualDataDict[ctx.key], acts = (data.activities || []).filter(a => a.state !== 'DELETED');
        const row = document.querySelector('.manual-row[data-key="' + ctx.key + '"]'), cat = row ? row.dataset.category : 'PULIZIE';
        const A0 = acts.find(a => a.name === ctx.activity) || acts[0] || {}, catV = window.manualCategoryLabel(A0.categoria || cat);
        const fields = [];
        if (!ctx.activity) fields.push({ name: 'activity', label: 'Attività', type: 'select', options: acts.length ? acts.map(a => [a.name, a.name]) : [['', '(nessuna attività)']], value: acts[0] ? acts[0].name : '' });
        fields.push({ name: 'title', label: 'Titolo', required: true },
            { name: 'assignee', label: 'Assegnatario', type: 'select', options: [['', '(non assegnato)'], [CURRENT_USER, CURRENT_USER], ['Sisto Tavano', 'Sisto Tavano'], ['Alice', 'Alice'], ['MYKSYD', 'MYKSYD']], value: '' },
            { name: 'author', label: 'Autore', value: CURRENT_USER },
            { name: 'planned', label: 'Programmata', type: 'select', options: plannedOpts, value: data.planned || 'true' },
            { name: 'category', label: 'Categoria', type: 'select', options: catOpts, value: catV },
            { name: 'team', label: 'Team', type: 'select', options: teamOpts(), value: A0.team || window.manualTeamForCategory(A0.categoria || cat) },
            { name: 'priority', label: 'Priorità', type: 'select', options: prioOpts, value: A0.priorita || A0.prio || 'LOW' },
            { name: 'due', label: 'Scadenza', type: 'date', required: true });
        openForm({
            title: 'Nuovo ticket', submit: 'Aggiungi', fields, onSubmit: v => {
                const who = v.author.trim() || CURRENT_USER, title = v.title.trim().toUpperCase();
                const t = {
                    id: window.TICKETS.reduce((m, x) => Math.max(m, Number(x.id) || 0), 539) + 1, manual: ctx.key, activity: ctx.activity || v.activity || null, title, description: title,
                    assignee: v.assignee, author: who, status: 'ADDED', result: '', type: data.title, planned: v.planned, category: v.category, team: v.team, priority: v.priority, snapshot: '', due: v.due,
                    created: nowStr().slice(0, 10), scheduled: '', element: '', attachments: [],
                    history: [{ at: nowStr(), user: CURRENT_USER, text: 'Ticket creato' }], comments: [], users: [{ name: who, role: 'Autore' }].concat(v.assignee ? [{ name: v.assignee, role: 'Assegnatario' }] : [])
                };
                window.TICKETS.push(t); st.sort = { k: 'id', dir: -1 }; st.page = 1;
                if (!filtered(scoped()).includes(t)) { st.q = ''; $('tkSearch').value = ''; st.filters = {}; st.mine = false; toast('Filtri azzerati per mostrare il nuovo ticket.'); }
                render();
            }
        });
    }

    function checklistSourceForTicket(ticket) {
        const manual = manualDataDict[ticket.manual];
        const activity = manual && (manual.activities || []).find(a => a.name === ticket.activity);
        const source = (activity && activity.checklist) || (manual && manual.checklist) || [];
        const items = Array.isArray(source)
            ? source.map(item => typeof item === 'string' ? item : item.text || item.label || item.name || '').filter(Boolean)
            : [];
        return items.length ? items : ['APRIRE FINESTRA', 'CHIUDI FINESTRA'];
    }

    function ensureTicketChecklist(ticket) {
        if (!Array.isArray(ticket.checklist)) {
            ticket.checklist = checklistSourceForTicket(ticket).map((text, index) => ({
                id: `check-${ticket.id}-${index}-${Date.now()}`,
                text,
                done: false
            }));
        }
        return ticket.checklist;
    }

    function renderExecutionChecklist(ticket) {
        const container = $('executionChecklistContainer');
        if (!ticket || !container) return;

        const checklist = ensureTicketChecklist(ticket);
        const staticItems = Array.from(container.querySelectorAll(':scope > label'));
        staticItems.forEach((label, index) => {
            const item = checklist[index];
            const checkbox = label.querySelector('input[type="checkbox"]');
            const span = label.querySelector('span');
            label.style.display = item ? '' : 'none';
            if (!item) return;
            checkbox.checked = Boolean(item.done);
            checkbox.dataset.checkId = item.id;
            checkbox.dataset.ticketId = ticket.id;
            span.textContent = item.text;
            span.removeAttribute('id');
        });

        const extraContainer = $('extraChecklistItems');
        if (!extraContainer) return;
        extraContainer.replaceChildren();
        checklist.slice(staticItems.length).forEach(item => {
            const label = document.createElement('label');
            label.className = 'flex items-center gap-3 text-slate-800 font-medium text-sm tracking-wide uppercase cursor-pointer select-none group';
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = Boolean(item.done);
            checkbox.className = 'w-4 h-4 rounded text-[#0ea5ae] focus:ring-[#0ea5ae] border-slate-700 cursor-pointer';
            checkbox.dataset.checkId = item.id;
            checkbox.dataset.ticketId = ticket.id;
            const span = document.createElement('span');
            span.className = 'group-hover:text-teal-700 transition';
            span.textContent = item.text;
            label.append(checkbox, span);
            extraContainer.appendChild(label);
        });
    }

    function renderExecutionReport(ticket) {
        if (!ticket) return;
        const report = ticket.executionReport || {};
        const now = new Date(), pad = n => String(n).padStart(2, '0');
        const dateInput = $('reportDateInput'), timeInput = $('reportTimeInput');
        if (dateInput) dateInput.value = report.date || now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
        if (timeInput) timeInput.value = report.time || pad(now.getHours()) + ':' + pad(now.getMinutes());
        const deleteButton = $('executionDeleteBtn');
        if (deleteButton) deleteButton.hidden = ticket.status === 'DELETED';
        if ($('executionNotesInput')) $('executionNotesInput').value = report.notes || '';
        const result = report.result || (ticket.result === 'PASSED' ? 'up' : ticket.result === 'FAILED' ? 'down' : '');
        if (window.setExecutionResult) window.setExecutionResult(result);
        const attachment = $('attachmentName');
        if (attachment) {
            attachment.textContent = report.attachment ? report.attachment.name : 'Nessun file selezionato';
            attachment.className = report.attachment ? 'text-xs text-teal-700 font-semibold ml-2' : 'text-xs text-slate-400 ml-2';
        }
        const input = $('hiddenFileInput');
        if (input) input.value = '';
    }

    function clearExecutionValidation() {
        const message = $('executionValidationMessage');
        if (message) {
            message.textContent = '';
            message.classList.add('hidden');
        }
        ['reportDateInput', 'reportTimeInput', 'thumbUpBtn', 'thumbDownBtn'].forEach(id => {
            const field = $(id);
            if (field) {
                field.removeAttribute('aria-invalid');
                field.classList.remove('ring-2', 'ring-rose-500');
            }
        });
    }

    function showExecutionValidation(missing, action) {
        const message = $('executionValidationMessage');
        if (message) {
            message.textContent = `Compila i campi obbligatori prima di ${action}: ${missing.map(item => item.label).join(', ')}.`;
            message.classList.remove('hidden');
        }
        missing.forEach(item => item.fields.forEach(field => {
            field.setAttribute('aria-invalid', 'true');
            field.classList.add('ring-2', 'ring-rose-500');
        }));
        missing[0].fields[0].focus();
    }

    function saveExecutionReport(complete) {
        if (!curT) { toast('Seleziona prima un ticket'); return; }
        clearExecutionValidation();
        const date = $('reportDateInput').value, time = $('reportTimeInput').value;
        const result = $('resultStatusLabel').dataset.result || '';
        const missing = [];
        if (!date) missing.push({ label: 'Data', fields: [$('reportDateInput')] });
        if (!time) missing.push({ label: 'Ora', fields: [$('reportTimeInput')] });
        if (complete && !result) missing.push({ label: 'Esito finale', fields: [$('thumbUpBtn'), $('thumbDownBtn')] });
        if (missing.length) {
            showExecutionValidation(missing, complete ? 'confermare il ticket' : 'salvare il rapporto');
            return;
        }
        const file = $('hiddenFileInput').files && $('hiddenFileInput').files[0];
        const previous = curT.executionReport || {};
        const attachment = file ? { name: file.name, size: file.size, type: file.type, lastModified: file.lastModified } : previous.attachment || null;
        curT.executionReport = {
            date,
            time,
            result,
            notes: $('executionNotesInput').value.trim(),
            attachment,
            status: complete ? 'COMPLETED' : 'SAVED'
        };
        if (result) curT.result = result === 'up' ? 'PASSED' : 'FAILED';
        if (file) {
            curT.attachments = curT.attachments || [];
            const existing = curT.attachments.findIndex(item => item.name === file.name);
            const metadata = { name: file.name, size: file.size, type: file.type };
            if (existing >= 0) curT.attachments[existing] = metadata;
            else curT.attachments.push(metadata);
        }
        if (complete) {
            const oldStatus = curT.status;
            curT.status = 'CLOSED';
            logT(curT, oldStatus === 'CLOSED' ? 'Rapporto di esecuzione confermato' : `Stato: ${window.statusLabel(oldStatus)} → ${window.statusLabel('CLOSED')}`);
        } else {
            logT(curT, 'Rapporto di esecuzione salvato');
        }
        renderDetails();
        renderPanes();
        render();
        toast(complete ? 'Ticket completato e rapporto salvato.' : 'Rapporto di esecuzione salvato.');
        if (complete) window.openAllTickets();
    }
    window.saveExecutionReport = () => saveExecutionReport(false);
    window.ExitExecutionReport = () => saveExecutionReport(true);

    function addCheckList() {
        if (!curT) { toast('Seleziona prima un ticket'); return; }
        const ticket = curT;
        const checklist = ensureTicketChecklist(ticket);
        window.openForm({
            title: 'Aggiungi voce alla checklist',
            submit: 'Aggiungi',
            fields: [{ name: 'text', label: 'Voce della checklist', type: 'text', required: true, placeholder: 'Inserisci la voce della checklist' }],
            onSubmit: values => {
                const text = String(values.text || '').trim();
                if (!text) return 'Inserisci una voce della checklist';
                checklist.push({ id: `check-${ticket.id}-${Date.now()}-${checklist.length}`, text, done: false });
                logT(ticket, `Voce checklist aggiunta: ${text}`);
                renderExecutionChecklist(ticket);
                renderPanes();
                toast('Voce checklist aggiunta');
            }
        });
    }

    function confirmCheckList() {
        if (!curT) { toast('Seleziona prima un ticket'); return; }
        const checklist = ensureTicketChecklist(curT);
        const completed = checklist.filter(item => item.done).length;
        logT(curT, `Checklist confermata: ${completed}/${checklist.length} voci completate`);
        renderPanes();
        toast(`Checklist confermata: ${completed}/${checklist.length}`);
    }

    function removeCheckList() {
        if (!curT) { toast('Seleziona prima un ticket'); return; }
        const checklist = ensureTicketChecklist(curT);
        const remaining = checklist.filter(item => !item.done);
        const removed = checklist.length - remaining.length;
        if (!removed) { toast('Seleziona le voci che vuoi rimuovere'); return; }
        curT.checklist = remaining;
        logT(curT, `Rimosse ${removed} voci della checklist`);
        renderExecutionChecklist(curT);
        renderPanes();
        toast(removed === 1 ? '1 voce della checklist rimossa' : `${removed} voci della checklist rimosse`);
    }

    document.addEventListener('change', e => {
        const t = e.target;
        if (t.matches && t.matches('#reportDateInput, #reportTimeInput')) clearExecutionValidation();
        if (t.matches && t.matches('#executionChecklistContainer input[type="checkbox"][data-check-id]')) {
            const ticket = window.TICKETS.find(x => String(x.id) === t.dataset.ticketId);
            const item = ticket && Array.isArray(ticket.checklist)
                ? ticket.checklist.find(x => String(x.id) === t.dataset.checkId)
                : null;
            if (item) item.done = t.checked;
            return;
        }
        if (!st || !t.matches) return;
        if (t.matches('.chk[data-sel]')) { t.checked ? st.sel.add(t.dataset.sel) : st.sel.delete(t.dataset.sel); t.closest('tr').classList.toggle('sel', t.checked); syncSel(); }
        else if (t.id === 'tkxAll') { curList().forEach(x => t.checked ? st.sel.add(String(x.id)) : st.sel.delete(String(x.id))); paintSel(); }
    });
    document.addEventListener('input', e => {
        if (e.target.matches && e.target.matches('#reportDateInput, #reportTimeInput')) clearExecutionValidation();
    });
    document.addEventListener('keydown', e => {
        if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('#tkxGrid tr[data-tk]')) {
            e.preventDefault();
            closePop();
            backTo = 'list';
            openDrawer(e.target.dataset.tk, e.target);
        }
    });

    document.addEventListener('click', e => {
        let x; const T = s => e.target.closest(s);
        if (T('#thumbUpBtn, #thumbDownBtn')) clearExecutionValidation();
        if (x = T('[data-open-tickets]')) { e.preventDefault(); openTickets(x.dataset.key, x.dataset.act || null); return; }
        if (T('#tkPresetBtn')) { setTicketPresetPanel($('tkPresetPanel').classList.contains('hidden')); return; }
        if (T('#tkPresetSave')) { saveTicketPreset(); return; }
        if (T('#tkPresetCancel')) { setTicketPresetPanel(false); return; }
        if (x = T('#tkPresetGroups [data-preset-option]')) {
            const key = x.dataset.presetOption, value = x.dataset.value;
            ticketPresetDraft[key] = ticketPresetDraft[key].includes(value)
                ? ticketPresetDraft[key].filter(item => item !== value)
                : [...ticketPresetDraft[key], value];
            const chips = document.querySelector(`#tkPresetGroups [data-preset-chips="${key}"]`);
            if (chips) chips.innerHTML = ticketPresetChips(key);
            const input = document.querySelector(`#tkPresetGroups [data-preset-search="${key}"]`);
            if (input) { input.value = ''; hideTicketPresetOptions(key); }
            return;
        }
        if (x = T('#tkPresetGroups [data-preset-remove]')) {
            const key = x.dataset.presetRemove;
            ticketPresetDraft[key] = ticketPresetDraft[key].filter(value => value !== x.dataset.value);
            const chips = document.querySelector(`#tkPresetGroups [data-preset-chips="${key}"]`);
            if (chips) chips.innerHTML = ticketPresetChips(key);
            return;
        }
        if (T('#tkPresetClear')) {
            ticketPresetDraft = emptyPreset();
            paintTicketPreset();
            return;
        }
        if (T('#tkResetToDefault')) { resetTicketFilters(); return; }
        if (T('#navTickets')) {
            e.preventDefault();
            window.openAllActivities();
            return;
        }
        if (T('#navManuals')) { e.preventDefault(); switchView('panel-manuals'); return; }
        if (T('#tkAssigneeSave')) { if (curT) assignTicket(curT, $('tkAssigneeSelect').value); return; }
        if (T('#executionDeleteBtn')) { deleteCurrentTicket(); return; }
        if (T('#tkDrawerClose') || T('#tkBackdrop')) { closeDrawer(); return; }
        if (!ctx) return;
        if (!T('#tkPresetPanel') && !$('tkPresetPanel').classList.contains('hidden')) setTicketPresetPanel(false);
        if (T('#tkxRefresh')) { wipeTicketPreset(); const keepQ = st.q, keepSize = st.size, keepSel = st.sel; st = fresh(); st.q = keepQ; st.size = keepSize; st.sel = keepSel; closePop(); stamp(); render(); const b = $('tkxRefresh'); b.classList.remove('tkx-spin'); void b.offsetWidth; b.classList.add('tkx-spin'); return; }
        if (T('#tkxClear') || T('#tkxClearAll')) { clearAll(); return; }
        if (T('#tkxHelp')) { toast('Clic sul titolo di colonna per ordinare \u00b7 icona filtro per filtrare \u00b7 lente per aprire il ticket.'); return; }
        if (T('#tkxMine')) { st.mine = !st.mine; st.page = 1; closePop(); render(); return; }
        if (x = T('#tkxCols')) { openPop(x, 'cols', '<div class="pt">Colonne</div>' + COLS.map(c => `<label><input type="checkbox" data-col="${c.k}"${st.hidden[c.k] ? '' : ' checked'}><span>${c.l}</span></label>`).join('')); return; }
        if (x = T('#tkxActive')) { activePop(x); return; }
        if (x = T('#tkxGear')) { openPop(x, 'gear', '<div class="pt">Impostazioni</div><button type="button" class="pc" id="tkxReset" style="margin:0">Ripristina vista predefinita</button>'); return; }
        if (T('#tkxReset')) { const sz = st.size; st = fresh(); st.size = sz; $('tkSearch').value = ''; closePop(); render(); return; }
        if (x = T('[data-clearcol]')) { const k = x.dataset.clearcol; if (k === 'my') st.mine = false; else delete st.filters[k]; st.page = 1; closePop(); render(); return; }
        if (x = T('[data-date-pop="due"]')) { datePop(x); return; }
        if (x = T('[data-fl]')) { filterPop(x.dataset.fl, x); return; }
        if (x = T('[data-sort]')) { const k = x.dataset.sort; st.defaultDueOrder = false; st.sort = { k, dir: st.sort.k === k ? -st.sort.dir : 1 }; st.page = 1; render(); return; }
        if (x = T('[data-pg]')) { if (!x.disabled) { st.page = +x.dataset.pg; render(); } return; }
        if (x = T('[data-tsnap]')) { const t = window.TICKETS.find(v => String(v.id) === x.dataset.tsnap); if (t && window.showSnapshot) showSnapshot('Ticket #' + t.id + ' \u00b7 ' + (t.title || ''), t.snapshot, String(t.manual) + t.id, x); return; }
        if (T('#tkxSelAll')) { const list = curList(), all = list.length > 0 && list.every(t => st.sel.has(String(t.id))); list.forEach(t => all ? st.sel.delete(String(t.id)) : st.sel.add(String(t.id))); paintSel(); return; }
        if (T('#tkxAdd')) { closePop(); addTicket(); return; }
        if (T('#ChlAdd')) { closePop(); addCheckList(); return; }
        if (T('#ChlToggle')) { closePop(); confirmCheckList(); return; }
        if (T('#ChlRemove')) { closePop(); removeCheckList(); return; }
        if (T('#tkxRemove')) { removeOrRestore(); return; }
        if (T('.chk')) return;
        if (x = T('#tkxGrid tr[data-tk]')) {
            closePop();
            backTo = 'list';
            openDrawer(x.dataset.tk, x);
            return;
        }
        if (!T('#tkxPop')) closePop();
    });
    document.addEventListener('change', e => {
        const t = e.target;
        if (t.id === 'hiddenFileInput') {
            const file = t.files && t.files[0], label = $('attachmentName');
            if (label) {
                label.textContent = file ? file.name : 'Nessun file selezionato';
                label.className = file ? 'text-xs text-teal-700 font-semibold ml-2' : 'text-xs text-slate-400 ml-2';
            }
            return;
        }
        if (t.matches('#tkxPop [data-fk]')) {
            const k = t.dataset.fk, s = st.filters[k] || (st.filters[k] = new Set());
            t.checked ? s.add(t.dataset.fv) : s.delete(t.dataset.fv);
            if (k === 'due') {
                const dateFilter = $('tkxDateFilter');
                if (dateFilter) dateFilter.value = s.size === 1 ? Array.from(s)[0] : '';
            }
            st.page = 1;
            render();
        }
        else if (t.matches('#tkxPop [data-date-filter="due"]')) {
            if (t.value) st.filters.due = new Set([t.value]);
            else delete st.filters.due;
            st.page = 1;
            render();
        }
        else if (t.matches('#tkxPop [data-col]')) { st.hidden[t.dataset.col] = !t.checked; render(); }
        else if (t.id === 'tkxSize') { if (st) { st.size = +t.value; st.page = 1; render(); } }
    });
    document.addEventListener('input', e => {
        if (e.target.id === 'tkSearch' && st) { st.q = e.target.value; st.page = 1; render(); }
        if (e.target.id === 'tkxPs') { const q = e.target.value.toLowerCase(); document.querySelectorAll('#tkxPop .pl label').forEach(l => { l.style.display = l.textContent.toLowerCase().includes(q) ? '' : 'none'; }); }
        if (e.target.matches && e.target.matches('#tkPresetGroups input[data-preset-search]')) {
            renderTicketPresetOptions(e.target.dataset.presetSearch, e.target.value.trim());
        }
    });
    document.addEventListener('focusin', e => {
        if (!e.target.matches || !e.target.matches('#tkPresetGroups input[data-preset-search]')) return;
        hideTicketPresetOptions();
        if (e.target.value.trim()) renderTicketPresetOptions(e.target.dataset.presetSearch, e.target.value.trim());
    });
    document.addEventListener('mousedown', e => { if (!e.target.closest('#tkPresetGroups .relative')) hideTicketPresetOptions(); });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && document.querySelector('#tkPresetGroups [data-preset-list]:not(.hidden)')) { hideTicketPresetOptions(); e.stopPropagation(); return; }
        if (e.key === 'Escape' && !e._snapClosed) { closeDrawer(); closePop(); }
    });
    document.addEventListener('DOMContentLoaded', () => {
        if (BUILD_ACTIVITY_RECORDS && !window.TICKETS.length) build();
        const ex = $('subtab-content-execution'); if (ex) { ex.classList.remove('hidden'); $('tkPane-exec').appendChild(ex); }
    });
})();
