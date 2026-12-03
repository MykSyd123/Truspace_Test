(function () {
    const q = id => document.getElementById(id);
    const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    // Sets one column filter and keeps the funnel radios in sync
    window.setColFilter = function (col, val, noApply) {
        activeColumnFilters[col] = (val || '').toUpperCase();
        document.querySelectorAll('input[name="filter-' + col + '-radio"]').forEach(r => { r.checked = r.value.toUpperCase() === activeColumnFilters[col]; });
        if (!noApply) { closeAllColFilterMenus(); applyAllFilters(); }
    };

    // ---------------- DEFAULT preset ----------------
    const KEY = 'truspace.manuals.preset.DEFAULT';
    const GROUPS = [
        { k: 'status', t: 'Stato' },
        { k: 'category', t: 'Categoria' },
        { k: 'author', t: 'Autore' }
    ];
    const blank = () => { const o = {}; GROUPS.forEach(g => o[g.k] = []); return o; };
    let saved = blank();
    try { const j = JSON.parse(localStorage.getItem(KEY) || 'null'); if (j) GROUPS.forEach(g => { saved[g.k] = Array.isArray(j[g.k]) ? j[g.k] : []; }); } catch (e) { }
    let draft = blank();
    window.presetFilters = saved;   // set at parse time, before the first applyAllFilters()

    const hasAny = o => GROUPS.some(g => o[g.k].length);
    const pretty = v => String(v).toLowerCase().replace(/(^|\s)\S/g, c => c.toUpperCase());
    const rowValues = (row, key) => key === 'team'
        ? (row.dataset.team || '').split('|').map(value => value.trim().toUpperCase()).filter(Boolean)
        : key === 'category'
            ? (row.dataset.categories !== undefined ? row.dataset.categories : row.dataset.category || '').split(',').map(value => window.manualCategoryCode(value.trim())).filter(Boolean)
            : [String(row.dataset[key] || '').trim().toUpperCase()].filter(Boolean);
    const optionsFor = key => Array.from(new Set(Array.from(document.querySelectorAll('#manualsRowsContainer .manual-row')).flatMap(row => rowValues(row, key)))).sort((a, b) => a.localeCompare(b));
    const lab = (key, v) => key === 'status' ? window.statusLabel(v) : pretty(v);
    const chipsHtml = key => draft[key].map(value => `<button type="button" class="inline-flex items-center gap-1 pl-2 pr-1.5 py-1 rounded-md border border-teal-300 bg-teal-50 text-teal-800 font-medium" data-remove-pg="${key}" data-value="${esc(value)}" title="Rimuovi ${esc(lab(key, value))}">${esc(lab(key, value))}<span aria-hidden="true" class="text-teal-600 font-bold">\u2715</span></button>`).join('');
    function renderOptions(key, query) {
        const list = document.querySelector(`#presetGroups [data-plist="${key}"]`);
        if (!list) return;
        const matched = optionsFor(key).filter(value => lab(key, value).toLowerCase().includes(query.toLowerCase()));
        list.innerHTML = matched.map(value => `<li><button type="button" role="option" aria-selected="${draft[key].includes(value)}" data-pick-pg="${key}" data-value="${esc(value)}" class="w-full text-left px-2 py-1.5 rounded hover:bg-teal-50 ${draft[key].includes(value) ? 'font-semibold text-teal-700' : 'text-slate-700'}">${esc(lab(key, value))}${draft[key].includes(value) ? ' \u2713' : ''}</button></li>`).join('') ||
            '<li class="px-2 py-1.5 text-slate-500">Nessun valore trovato</li>';
        list.classList.remove('hidden');
        const box = list.parentElement && list.parentElement.querySelector('[data-psearch]');
        if (box) box.setAttribute('aria-expanded', 'true');
    }
    // Folds a search box's option list back up (and keeps the combobox state in sync)
    function hideOptions(key) {
        const sel = key ? `[data-plist="${key}"]` : '[data-plist]';
        document.querySelectorAll('#presetGroups ' + sel).forEach(list => {
            list.classList.add('hidden');
            const input = list.parentElement && list.parentElement.querySelector('[data-psearch]');
            if (input) input.setAttribute('aria-expanded', 'false');
        });
    }
    function paintGroups() {
        q('presetGroups').innerHTML = GROUPS.map(g =>
            `<fieldset class="mb-3"><legend class="font-bold text-slate-800 uppercase tracking-wide text-[11px] mb-1">${g.t}</legend><div class="relative"><input type="search" data-psearch="${g.k}" role="combobox" aria-expanded="false" aria-autocomplete="list" autocomplete="off" placeholder="Cerca ${g.t.toLowerCase()}..." class="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#0ea5ae] focus:border-[#0ea5ae]"><ul data-plist="${g.k}" role="listbox" class="hidden absolute left-0 right-0 mt-1 max-h-40 overflow-auto bg-white border border-slate-200 rounded-md shadow-lg z-40 text-xs"></ul></div><div data-pchips="${g.k}" class="flex flex-wrap gap-1.5 mt-2">${chipsHtml(g.k)}</div></fieldset>`
        ).join('');
    }
    function paintDot() { const d = q('presetDot'); if (d) d.classList.toggle('hidden', !hasAny(window.presetFilters)); }
    function setPanel(open) {
        q('presetPanel').classList.toggle('hidden', !open);
        q('presetChevron').classList.toggle('rotate-180', open);
        q('presetBtn').setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) { closeAllColFilterMenus(); draft = Object.fromEntries(GROUPS.map(g => [g.k, [...saved[g.k]]])); paintGroups(); }
    }
    function readDraft() { return Object.fromEntries(GROUPS.map(g => [g.k, [...draft[g.k]]])); }

    // Empties the preset (and the saved copy) - used by "AZZERA TUTTI I FILTRI"
    window.resetPreset = function () {
        saved = blank(); draft = blank(); window.presetFilters = saved;
        try { localStorage.removeItem(KEY); } catch (e) { }
        paintDot();
        if (!q('presetPanel').classList.contains('hidden')) paintGroups();
    };

    // ---------------- Per Categoria (manual item) / Per Autore (manuali): drill-down dashboards ----------------
    const DRILLS = {
        author: {
            box: 'manualDashAuthors', drill: 'manualDashAuthorDrill', pass: 'passAuthor', color: '#0d9488', columns: false,
            codes: row => rowValues(row, 'author'), label: code => pretty(code),
            hint: 'Clicca un autore per vedere i manuali.'
        }
    };
    // Per Categoria counts the MANUAL ITEMS (activities/tickets) that live inside the manuals
    const ITEM_DRILLS = {
        category: {
            box: 'manualDashCategories', drill: 'manualDashCategoryDrill', pass: 'passCategory', color: '#f59e0b', columns: true,
            code: t => window.manualCategoryCode(t.category), label: code => window.manualCategoryLabel(code),
            hint: 'Clicca una categoria per vedere i manual item contenuti in ogni manuale.'
        }
    };
    function allTickets(rows) {
        let list = [];
        try { if (typeof window.manualActivityRows === 'function') list = window.manualActivityRows(); } catch (e) { list = []; }
        if (list.length) return list;
        // tickets module not ready: fall back to the manuals' own activities
        const byKey = new Map(rows.map(r => [r.dataset.key, r]));
        return Object.entries(manualDataDict).flatMap(([key, manual]) => (manual.activities || []).map(a => ({
            manual: key, manualTitle: manual.title, activity: a.name, title: a.name, status: a.state || 'ACTIVE', due: a.to || '',
            author: a.author && a.author !== 'AUTHOR' ? a.author : manual.author || '',
            category: window.manualCategoryLabel(a.categoria || (byKey.get(key) && byKey.get(key).dataset.category) || '')
        })));
    }
    function ticketDrill(field, rows, tickets) {
        const cfg = ITEM_DRILLS[field], box = q(cfg.box); if (!box) return;
        const passing = new Set(rows.filter(r => r.dataset[cfg.pass] === '1').map(r => r.dataset.key));
        const groups = {};
        tickets.forEach(t => {
            if (!passing.has(t.manual)) return;
            const code = cfg.code(t);
            if (code) (groups[code] = groups[code] || []).push(t);
        });
        const codes = Object.keys(groups).sort((a, b) => a.localeCompare(b));
        const active = (activeColumnFilters[field] || '').toUpperCase();
        const max = Math.max(1, ...codes.map(c => groups[c].length));
        const manualsIn = c => new Set(groups[c].map(t => t.manual)).size;
        box.innerHTML = codes.map(code => {
            const n = groups[code].length, lab = cfg.label(code), tip = `${esc(lab)}: ${n} ${n === 1 ? 'manual item' : 'manual item'} in ${manualsIn(code)} ${manualsIn(code) === 1 ? 'manuale' : 'manuali'}`;
            if (cfg.columns) {
                const h = Math.max(2, Math.round(n / max * 145));
                return `<button type="button" class="col category-column${active === code ? ' sel' : ''}" data-dash-filter="${field}" data-v="${esc(code)}" aria-pressed="${active === code}" title="${tip}"><span class="v">${n}</span><span class="stk" style="height:150px;margin-top:auto"><i style="height:${h}px;background:${cfg.color}"></i></span><span class="dl">${esc(lab)}</span></button>`;
            }
            return `<button type="button" class="hb${active === code ? ' sel' : ''}" data-dash-filter="${field}" data-v="${esc(code)}" aria-pressed="${active === code}" title="${tip}"><span class="l"><span>${esc(lab)}</span><span>${n}</span></span><span class="t"><i style="width:${n / max * 100}%;background:${cfg.color}"></i></span></button>`;
        }).join('') || '<div style="padding:8px;color:#64748b">Nessun ticket con questi filtri.</div>';

        const drill = q(cfg.drill); if (!drill) return;
        if (!active || !groups[active]) { drill.innerHTML = `<div style="color:#64748b;padding:6px 2px">${cfg.hint}</div>`; return; }
        const zone = t => { try { return window.TK ? window.TK.zone(t) : 'none'; } catch (e) { return 'none'; } };
        const ZC = { red: '#e11d48', yellow: '#facc15', green: '#10b981', none: '#cbd5e1' };
        const byManual = {};
        groups[active].forEach(t => (byManual[t.manual] = byManual[t.manual] || []).push(t));
        drill.innerHTML = `<div style="font-weight:600;margin-bottom:6px">${esc(cfg.label(active))} \u00b7 ${groups[active].length} manual item in ${Object.keys(byManual).length} ${Object.keys(byManual).length === 1 ? 'manuale' : 'manuali'}</div>` +
            Object.keys(byManual).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).map(key => {
                const ts = byManual[key], title = ts[0].manualTitle || (manualDataDict[key] && manualDataDict[key].title) || key;
                return `<div style="border:1px solid #e2e8f0;border-radius:8px;margin-bottom:6px;overflow:hidden"><div style="display:flex;justify-content:space-between;gap:8px;background:#f8fafc;padding:4px 8px;font-weight:600"><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(title)}</span><span style="flex:none;color:#64748b">${ts.length} ticket</span></div>` +
                    ts.map(t => `<button type="button" data-drill-ticket data-manual="${esc(t.manual)}" data-activity="${esc(t.activity)}" title="Apri il ticket" style="display:flex;align-items:center;gap:8px;width:100%;padding:5px 8px;border-top:1px solid #f1f5f9"><i style="flex:none;width:9px;height:9px;border-radius:50%;background:${ZC[zone(t)]}"></i><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(t.title || t.activity)}</span><span style="flex:none;color:#64748b">${esc(t.status || '')}</span><span style="flex:none;color:#94a3b8">${esc(t.due || '')}</span></button>`).join('') + '</div>';
            }).join('');
    }
    function manualDrill(field, rows) {
        const cfg = DRILLS[field], box = q(cfg.box); if (!box) return;
        const groups = {};
        rows.filter(r => r.dataset[cfg.pass] === '1').forEach(row => cfg.codes(row).forEach(code => (groups[code] = groups[code] || []).push(row)));
        const codes = Object.keys(groups).sort((a, b) => a.localeCompare(b));
        const active = (activeColumnFilters[field] || '').toUpperCase();
        const max = Math.max(1, ...codes.map(c => groups[c].length));
        box.innerHTML = codes.map(code => {
            const n = groups[code].length, lab = cfg.label(code), tip = `${esc(lab)}: ${n} ${n === 1 ? 'manuale' : 'manuali'}`;
            if (cfg.columns) {
                const h = Math.max(2, Math.round(n / max * 145));
                return `<button type="button" class="col category-column${active === code ? ' sel' : ''}" data-dash-filter="${field}" data-v="${esc(code)}" aria-pressed="${active === code}" title="${tip}"><span class="v">${n}</span><span class="stk" style="height:150px;margin-top:auto"><i style="height:${h}px;background:${cfg.color}"></i></span><span class="dl">${esc(lab)}</span></button>`;
            }
            return `<button type="button" class="hb${active === code ? ' sel' : ''}" data-dash-filter="${field}" data-v="${esc(code)}" aria-pressed="${active === code}" title="${tip}"><span class="l"><span>${esc(lab)}</span><span>${n}</span></span><span class="t"><i style="width:${n / max * 100}%;background:${cfg.color}"></i></span></button>`;
        }).join('') || '<div style="padding:8px;color:#64748b">Nessun manuale con questi filtri.</div>';

        const drill = q(cfg.drill); if (!drill) return;
        if (!active || !groups[active]) { drill.innerHTML = `<div style="color:#64748b;padding:6px 2px">${cfg.hint}</div>`; return; }
        const list = groups[active].slice().sort((a, b) => String(a.dataset.id).localeCompare(String(b.dataset.id), undefined, { numeric: true }));
        drill.innerHTML = `<div style="font-weight:600;margin-bottom:6px">${esc(cfg.label(active))} \u00b7 ${list.length} ${list.length === 1 ? 'manuale' : 'manuali'}</div>` +
            list.map(row => `<button type="button" data-drill-manual="${esc(row.dataset.key)}" title="Apri il manuale" style="display:flex;align-items:center;gap:8px;width:100%;padding:6px 8px;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:6px"><span style="flex:none;color:#64748b;font-family:monospace">${esc(row.dataset.id || '')}</span><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;text-align:left">${esc(row.dataset.title || '')}</span><span style="flex:none;color:#64748b">${esc(pretty(row.dataset.author || ''))}</span><span style="flex:none;color:#94a3b8">${esc(window.statusLabel(row.dataset.status || ''))}</span></button>`).join('');
    }
    function manualDrills(rows) {
        Object.keys(DRILLS).forEach(field => manualDrill(field, rows));
        const items = allTickets(rows);
        Object.keys(ITEM_DRILLS).forEach(field => ticketDrill(field, rows, items));
    }

    // ---------------- KPI cards ----------------
    window.refreshKpis = function () {
        const box = q('d-kpm'); if (!box) return;
        const rows = Array.from(document.querySelectorAll('#manualsRowsContainer .manual-row'));
        const pass = rows.filter(r => r.dataset.passNs === '1');
        const by = v => pass.filter(r => (r.dataset.status || '').toUpperCase() === v).length;
        const fs = activeColumnFilters.status;
        const anyManualFilter = Object.values(activeColumnFilters).some(Boolean);
        const card = (c, label, big, sub, data, act) => `<button type="button" class="kp${act ? ' act' : ''}" style="--c:${c}" ${data} aria-pressed="${!!act}"><span class="l">${label}</span>${big}<span>${sub}</span></button>`;
        box.innerHTML =
            card('#CBD5E1', 'N. MANUALI', `<b>${pass.length}</b>`, 'manuali', 'data-k="all"', !anyManualFilter) +
            card('#e11d48', 'CHIUSI', `<b>${by('CLOSED')}</b>`, 'manuali', 'data-k="status" data-v="CLOSED"', fs === 'CLOSED') +
            card('#64748b', 'SOSPESI', `<b>${by('SUSPENDED')}</b>`, 'manuali', 'data-k="status" data-v="SUSPENDED"', fs === 'SUSPENDED') +
            card('#facc15', 'IN CORSO', `<b>${by('IN PROGRESS')}</b>`, 'manuali', 'data-k="status" data-v="IN PROGRESS"', fs === 'IN PROGRESS') +
            card('#10b981', 'NUOVI', `<b>${by('NEW')}</b>`, 'manuali', 'data-k="status" data-v="NEW"', fs === 'NEW');

        const chart = (id, passKey, field, color, label, columns = false) => {
            const chartRows = rows.filter(r => r.dataset[passKey] === '1');
            const values = Array.from(new Set(chartRows.flatMap(row => rowValues(row, field))))
                .sort((a, b) => a.localeCompare(b));
            const max = Math.max(1, ...values.map(value => chartRows.filter(row => rowValues(row, field).includes(value)).length));
            const active = (activeColumnFilters[field] || '').toUpperCase();
            const chartBox = q(id);
            if (!chartBox) return;
            chartBox.innerHTML = values.map(value => {
                const count = chartRows.filter(row => rowValues(row, field).includes(value)).length;
                if (columns) {
                    const height = count ? Math.max(2, Math.round(count / max * 145)) : 0;
                    return `<button type="button" class="col category-column${active === value ? ' sel' : ''}" data-dash-filter="${field}" data-v="${esc(value)}" aria-pressed="${active === value}" title="${esc(label(value))}: ${count} manuali"><span class="v">${count}</span><span class="stk" style="height:150px;margin-top:auto">${count ? `<i style="height:${height}px;background:${color}"></i>` : ''}</span><span class="dl">${esc(label(value))}</span></button>`;
                }
                return `<button type="button" class="hb${active === value ? ' sel' : ''}" data-dash-filter="${field}" data-v="${esc(value)}" aria-pressed="${active === value}" title="${esc(label(value))}: ${count} manuali"><span class="l"><span>${esc(label(value))}</span><span>${count}</span></span><span class="t"><i style="width:${count / max * 100}%;background:${color}"></i></span></button>`;
            }).join('') || '<div style="padding:8px;color:#64748b">Nessun manuale con questi filtri.</div>';
        };
        manualDrills(rows);
        chart('manualDashPriorities', 'passPriority', 'priority', '#e11d48', value => ({ LOW: 'Bassa', MEDIUM: 'Media', HIGH: 'Alta' })[value] || value);
    };
    window.ManualDash = { refresh: () => window.refreshKpis() };

    const statusOptions = [['NEW', 'Nuovo'], ['IN PROGRESS', 'In corso'], ['CLOSED', 'Chiuso'], ['SUSPENDED', 'Sospeso']];
    function updateManualCategories(row) {
        const data = manualDataDict[row.dataset.key];
        const activities = data?.activities || [];
        const categoryOptions = window.manualCategoryCodeOptions.map(([code]) => window.manualCategoryCode(code));
        const assignedCategories = new Set(activities
            .map(activity => activity.categoria && window.manualCategoryCode(activity.categoria))
            .filter(Boolean));
        activities.forEach(activity => {
            if (activity.categoria || !categoryOptions.length) return;
            const unusedCategories = categoryOptions.filter(category => !assignedCategories.has(category));
            const choices = unusedCategories.length ? unusedCategories : categoryOptions;
            const category = choices[Math.floor(Math.random() * choices.length)];
            activity.categoria = category;
            assignedCategories.add(category);
        });
        const values = activities.map(activity => activity.categoria).filter(Boolean);
        const categories = Array.from(new Set(values.map(window.manualCategoryCode)));
        row.dataset.categories = categories.join(',');
        const categoryLabels = categories.map(window.manualCategoryLabel).join(', ');
        const categoryCell = row.querySelector('.manual-card')?.children[3];
        if (categoryCell) categoryCell.textContent = categoryLabels || '—';
        return categories;
    }
    window.refreshManualCategoryDisplay = key => {
        const row = document.querySelector(`#manualsRowsContainer .manual-row[data-key="${key}"]`);
        if (!row) return;
        updateManualCategories(row);
        applyAllFilters();
    };
    function decorateManualRow(row) {
        if (row.querySelector('.manual-select')) return;
        const selection = document.createElement('label');
        selection.className = 'manual-actions flex flex-none items-center justify-center w-10 border-y-2 border-l-2 border-slate-300 bg-white cursor-pointer';
        selection.innerHTML = `<input type="checkbox" class="manual-select rounded text-teal-600 focus:ring-teal-500" aria-label="Seleziona manuale ${esc(row.dataset.title)}">`;
        row.insertBefore(selection, row.firstChild);
    }

    function selectedManualRows() {
        return Array.from(document.querySelectorAll('#manualsRowsContainer .manual-select:checked'))
            .map(input => input.closest('.manual-row'))
            .filter(Boolean);
    }

    function updateManualSelection() {
        const selected = selectedManualRows();
        const rows = Array.from(document.querySelectorAll('#manualsRowsContainer .manual-row'));
        const modify = q('modifyManualBtn'), remove = q('deleteManualBtn'), count = q('manualSelectionCount');
        if (modify) modify.disabled = selected.length !== 1;
        if (remove) remove.disabled = selected.length === 0;
        if (count) count.textContent = selected.length ? `${selected.length} selezionati` : '';
        const selectAll = q('manualsSelectAll');
        if (selectAll) {
            selectAll.checked = rows.length > 0 && selected.length === rows.length;
            selectAll.indeterminate = selected.length > 0 && selected.length < rows.length;
        }
    }

    function editManual(row) {
        const key = row.dataset.key, data = manualDataDict[key];
        if (!data) return;
        updateManualCategories(row);
        const fields = [
            { name: 'title', label: 'Titolo manuale', required: true, value: data.title },
            { name: 'author', label: 'Autore', required: true, value: data.author || '' },
            { name: 'status', label: 'Stato', type: 'select', options: statusOptions, value: row.dataset.status || 'NEW' },
            { name: 'description', label: 'Descrizione', type: 'textarea', value: data.subtext || '' }
        ];
        window.openForm({
            title: 'Modifica manuale', submit: 'Salva modifiche', layout: 'grid', fields,
            onSubmit: values => {
                const title = values.title.trim().toUpperCase();
                const duplicate = Array.from(document.querySelectorAll('#manualsRowsContainer .manual-row'))
                    .some(other => other !== row && other.dataset.title.toUpperCase() === title);
                if (duplicate) return 'Esiste già un manuale con questo titolo.';

                const oldTitle = data.title, oldDescription = data.subtext;
                const description = values.description.trim() || 'Procedura per ' + title.toLowerCase() + '.';
                data.title = title;
                data.subtext = description;
                data.author = values.author.trim();
                delete data.categories;
                row.dataset.title = title;
                row.dataset.desc = description;
                row.dataset.author = values.author.trim().toUpperCase();
                row.dataset.status = values.status;
                const card = row.querySelector('.manual-card');
                if (card) {
                    const cells = card.children;
                    if (cells[1]) cells[1].textContent = title;
                    if (cells[2]) cells[2].textContent = values.author.trim();
                    if (cells[4]) cells[4].textContent = window.statusLabel(values.status);
                    card.setAttribute('aria-label', 'Apri manuale ' + title);
                }
                row.querySelector('.manual-select')?.setAttribute('aria-label', 'Seleziona manuale ' + title);

                data.activities.forEach(activity => {
                    activity.author = values.author.trim();
                    if (activity.desc === oldTitle || activity.desc === oldDescription) activity.desc = description;
                    if (window.syncActivityTicket) window.syncActivityTicket(key, activity);
                });
                updateManualCategories(row);
                if (window.currentManualKey === key) selectManualItem(key);
                applyAllFilters();
                updateManualSelection();
                return '';
            }
        });
    }

    function deleteSelectedManuals() {
        const rows = selectedManualRows();
        if (!rows.length) return;
        const names = rows.map(row => manualDataDict[row.dataset.key]?.title).filter(Boolean);
        const confirmation = names.length === 1
            ? `Eliminare il manuale "${names[0]}" e tutti i suoi ticket?`
            : `Eliminare ${names.length} manuali selezionati e tutti i loro ticket?`;
        if (!window.confirm(confirmation)) return;

        const keys = new Set(rows.map(row => row.dataset.key));
        const survivors = Array.from(document.querySelectorAll('#manualsRowsContainer .manual-row'))
            .filter(row => !keys.has(row.dataset.key));
        const currentManualDeleted = keys.has(window.currentManualKey);
        if (currentManualDeleted && survivors.length) selectManualItem(survivors[0].dataset.key);
        rows.forEach(row => {
            const key = row.dataset.key;
            row.remove();
            delete manualDataDict[key];
            if (window.removeManualTickets) window.removeManualTickets(key);
        });
        if (currentManualDeleted && !survivors.length) window.currentManualKey = null;
        updateManualSelection();
        applyAllFilters();
        if (window.switchView) window.switchView('panel-manuals');
    }

    function addManual() {
        const categoryOptions = window.manualCategoryCodeOptions;
        const teamOptions = window.manualTeamOptions;
        const fields = [
            { name: 'title', label: 'Titolo manuale', required: true, placeholder: 'es. CONTROLLO IMPIANTO' },
            { name: 'author', label: 'Autore', required: true, value: '' },
            { name: 'category', label: 'Categoria', type: 'select', options: categoryOptions, value: 'MANUTENZIONE' },
            { name: 'team', label: 'Team', type: 'select', options: teamOptions, value: 'Manutentori' },
            { name: 'priority', label: 'Priorità', type: 'select', options: [['HIGH', 'Alta'], ['MEDIUM', 'Media'], ['LOW', 'Bassa']], value: 'MEDIUM' },
            { name: 'status', label: 'Stato', type: 'select', options: statusOptions, value: 'NEW' },
            { name: 'description', label: 'Descrizione', type: 'textarea', value: '' },
            { name: 'activity', label: 'Prima attività / ticket', required: true, placeholder: 'es. ISPEZIONE INIZIALE' }
        ];
        window.openForm({
            title: 'Aggiungi manuale', submit: 'Crea manuale', layout: 'grid', fields,
            onSubmit: values => {
                const title = values.title.trim().toUpperCase();
                const activityName = values.activity.trim().toUpperCase();
                let key = title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, '');
                if (!key) return 'Inserisci un titolo valido per il manuale.';
                const existingTitles = Array.from(document.querySelectorAll('#manualsRowsContainer .manual-row')).map(row => (row.dataset.title || '').toUpperCase());
                if (existingTitles.includes(title)) return 'Esiste già un manuale con questo titolo.';
                const baseKey = key;
                let suffix = 2;
                while (manualDataDict[key]) key = baseKey + '_' + suffix++;
                if (manualDataDict[key]) return 'Non è possibile generare una chiave univoca per il manuale.';

                const now = new Date(), iso = date => date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
                const due = new Date(now); due.setDate(due.getDate() + 30);
                const deadlineTier = 'YELLOW';
                const category = values.category;
                const priorityClass = { HIGH: 'bg-rose-100 border-rose-300 text-rose-800', MEDIUM: 'bg-amber-100 border-amber-300 text-amber-800', LOW: 'bg-slate-200 border-slate-300 text-slate-600' }[values.priority];
                const activity = {
                    name: activityName, desc: values.description.trim() || activityName, author: values.author.trim(),
                    categoria: category, team: values.team, prio: values.priority, priorita: values.priority,
                    statusColor: 'border-emerald-500 bg-emerald-50 border-emerald-300 text-emerald-800',
                    prioColor: priorityClass
                };
                const manualId = String(Math.max(110, ...Array.from(document.querySelectorAll('#manualsRowsContainer .manual-row'), row => Number(row.dataset.id) || 0)) + 1);
                const description = values.description.trim() || 'Procedura per ' + title.toLowerCase() + '.';
                manualDataDict[key] = {
                    id: manualId, title, badge: 'ITEM #' + manualId, subtext: description,
                    created: now.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }),
                    author: values.author.trim(), planned: 'true', plannedClass: 'bg-emerald-50 text-emerald-600 border-emerald-200',
                    tags: [], commentAuthor: values.author.trim(),
                    commentTime: '09:00:00.0', commentDate: iso(now), commentText: description,
                    diagramSvg: '<div class="w-32 h-32 flex items-center justify-center text-teal-700 text-4xl font-bold" aria-hidden="true">+</div><div class="mt-2 text-center"><span class="inline-block px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-mono text-[10px] font-bold">NUOVO MANUALE</span></div>',
                    checklist: [activityName], activities: [activity]
                };

                const row = document.createElement('div');
                row.className = 'manual-row flex items-stretch';
                Object.assign(row.dataset, {
                    author: values.author.trim().toUpperCase(), team: values.team, daysRemaining: '30',
                    deadline: 'GIALLO ' + iso(due), deadlineTier, desc: description,
                    priority: values.priority, status: values.status, title, category, key, snapshot: '', id: manualId
                });
                row.innerHTML = `<div class="py-2 grid mn-grid border-2 border-slate-300 overflow-hidden shadow-xs divide-x-2 divide-slate-300 bg-white text-xs text-slate-900 text-center items-center transition-colors flex-1 min-w-0 manual-card cursor-pointer hover:bg-slate-50" tabindex="0" role="link" aria-label="Apri manuale ${esc(title)}"><div class="p-3 flex items-center justify-center font-mono font-semibold tabular-nums">${esc(manualId)}</div><div class="p-3 tracking-wider flex items-center justify-center">${esc(title)}</div><div class="p-3 flex items-center justify-center">${esc(values.author.trim())}</div><div class="p-3 flex items-center justify-center">${esc(window.manualCategoryLabel(category))}</div><div class="p-3 flex items-center justify-center">${esc(window.statusLabel(values.status))}</div></div><button type="button" class="manual-snap cursor-zoom-in flex-none w-[76px] self-stretch min-h-[76px] border-2 border-slate-300 overflow-hidden bg-slate-100 hover:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500 transition" title="Ingrandisci snapshot del modello edificio" aria-label="Ingrandisci snapshot di ${esc(title)}"></button>`;
                const snap = row.querySelector('.manual-snap');
                if (snap && window.buildingSvg) snap.innerHTML = window.buildingSvg(title);
                q('manualsRowsContainer').appendChild(row);
                updateManualCategories(row);
                decorateManualRow(row);
                if (window.ensureActivityTicket) window.ensureActivityTicket(key, activity);
                sortManualRowsById();
                applyAllFilters();
                if (window.switchView) window.switchView('panel-manuals');
                return '';
            }
        });
    }

    // ---------------- Snapshot thumbnails + lightbox ----------------
    function bsvg(seed) {
        let h = 0; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
        const fl = 3 + h % 4, co = 3 + (h >> 3) % 3, bw = co * 24 + 8, bh = fl * 18 + 8, x = (160 - bw) / 2, y = 112 - bh; let w = '';
        for (let r = 0; r < fl; r++) for (let c = 0; c < co; c++) w += `<rect x="${x + 8 + c * 24}" y="${y + 8 + r * 18}" width="14" height="10" rx="1.5" fill="#ecfeff" stroke="#0d9488" stroke-width=".8"/>`;
        return `<svg viewBox="0 0 160 120" style="display:block;width:100%;height:100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Snapshot modello edificio"><rect width="160" height="120" fill="#e2f4f2"/><rect y="112" width="160" height="8" fill="#94a3b8"/><rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="#5eead4" stroke="#0f766e" stroke-width="1.5"/><rect x="${x - 3}" y="${y - 5}" width="${bw + 6}" height="6" fill="#0f766e"/>${w}<rect x="74" y="104" width="12" height="8" fill="#0f766e"/></svg>`;
    }
    const snapImg = (row, cls) => row.dataset.snapshot ? `<img src="${esc(row.dataset.snapshot)}" alt="Snapshot ${esc(row.dataset.title)}" class="${cls}">` : '';
    let lastBtn = null;
    // One lightbox for every snapshot (Manuals table, Tickets grid ...). url = real image, otherwise the placeholder drawing.
    function showSnapshot(title, url, seed, trigger) {
        lastBtn = trigger || null;
        q('snapTitle').textContent = title || '';
        q('snapBody').innerHTML = url ? `<img src="${esc(url)}" alt="Snapshot ${esc(title)}" class="max-h-[60vh] w-auto rounded-lg">` : `<div style="width:100%;max-width:640px;aspect-ratio:4/3">${bsvg(seed || title || '')}</div>`;
        q('snapModal').classList.remove('hidden'); q('snapClose').focus();
    }
    function openSnap(btn) { const row = btn.closest('.manual-row'); showSnapshot(row.dataset.title, row.dataset.snapshot, row.dataset.title, btn); }
    window.showSnapshot = showSnapshot; window.buildingSvg = bsvg;
    function closeSnap() { q('snapModal').classList.add('hidden'); if (lastBtn) lastBtn.focus(); }

    document.addEventListener('click', e => {
        let x;
        if (e.target.closest('#addManualBtn')) { addManual(); return; }
        if (e.target.closest('#modifyManualBtn')) { const rows = selectedManualRows(); if (rows.length === 1) editManual(rows[0]); return; }
        if (e.target.closest('#deleteManualBtn')) { deleteSelectedManuals(); return; }
        if (e.target.closest('#manualDashToggle')) {
            const button = e.target.closest('#manualDashToggle'), body = q('manualDashBody');
            const open = body.classList.toggle('hidden') === false;
            button.setAttribute('aria-expanded', String(open));
            button.textContent = open ? 'Nascondi dashboard' : 'Mostra dashboard';
            return;
        }
        if (x = e.target.closest('#manualDashBody [data-drill-ticket]')) { window.openTickets(x.dataset.manual, x.dataset.activity); return; }
        if (x = e.target.closest('#manualDashBody [data-drill-manual]')) {
            const row = document.querySelector(`#manualsRowsContainer .manual-row[data-key="${x.dataset.drillManual}"]`), card = row && row.querySelector('.manual-card');
            if (card) card.click();
            return;
        }
        if (x = e.target.closest('#manualDashBody [data-dash-filter]')) {
            const col = x.dataset.dashFilter, value = x.dataset.v;
            setColFilter(col, activeColumnFilters[col] === value ? '' : value);
            return;
        }
        if (x = e.target.closest('#d-kpm [data-k]')) {
            const v = x.dataset.v || '', k = x.dataset.k;
            if (k === 'all') { setColFilter('status', '', true); setColFilter('title', ''); }
            else if (k === 'status') setColFilter('status', activeColumnFilters.status === v ? '' : v);
            else if (k === 'closest') setColFilter('title', activeColumnFilters.title === v ? '' : v);
            return;
        }
        if (e.target.closest('#presetBtn')) { setPanel(q('presetPanel').classList.contains('hidden')); return; }
        if (e.target.closest('#presetSave')) {
            window.presetFilters = saved = readDraft();
            try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (err) { }
            paintDot(); setPanel(false); applyAllFilters();
            const l = q('presetLabel'); l.textContent = 'SALVATO \u2713'; setTimeout(() => { l.textContent = 'DEFAULT'; }, 1200); return;
        }
        if (e.target.closest('#presetCancel')) { setPanel(false); return; }
        if (x = e.target.closest('#presetGroups [data-pick-pg]')) {
            const key = x.dataset.pickPg, value = x.dataset.value;
            draft[key] = draft[key].includes(value) ? draft[key].filter(item => item !== value) : [...draft[key], value];
            const chips = document.querySelector(`#presetGroups [data-pchips="${key}"]`);
            if (chips) chips.innerHTML = chipsHtml(key);
            const input = document.querySelector(`#presetGroups [data-psearch="${key}"]`);
            if (input) { input.value = ''; hideOptions(key); }
            return;
        }
        if (x = e.target.closest('#presetGroups [data-remove-pg]')) {
            const key = x.dataset.removePg;
            draft[key] = draft[key].filter(value => value !== x.dataset.value);
            const chips = document.querySelector(`#presetGroups [data-pchips="${key}"]`);
            if (chips) chips.innerHTML = chipsHtml(key);
            return;
        }
        if (e.target.closest('#presetClear')) { draft = blank(); paintGroups(); return; }
        if (!e.target.closest('#filterDropdownContainer') && !e.target.closest('#filterDropdownContainerer') && !q('presetPanel').classList.contains('hidden')) setPanel(false);
        if (x = e.target.closest('.manual-snap')) { openSnap(x); return; }
        if (e.target.closest('#snapClose') || e.target === q('snapModal')) closeSnap();
    });
    document.addEventListener('change', e => {
        if (e.target.matches('#manualsSelectAll')) {
            document.querySelectorAll('#manualsRowsContainer .manual-select').forEach(input => {
                input.checked = e.target.checked;
            });
            updateManualSelection();
        } else if (e.target.matches('#manualsRowsContainer .manual-select')) updateManualSelection();
    });
    document.addEventListener('focusin', e => {
        if (!e.target.matches('#presetGroups [data-psearch]')) return;
        hideOptions();
        if (e.target.value.trim()) renderOptions(e.target.dataset.psearch, e.target.value.trim());
    });
    document.addEventListener('mousedown', e => {
        if (!e.target.closest('#presetGroups .relative')) hideOptions();
    });
    document.addEventListener('input', e => {
        if (!e.target.matches('#presetGroups [data-psearch]')) return;
        renderOptions(e.target.dataset.psearch, e.target.value.trim());
    });
    document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        if (document.querySelector('#presetGroups [data-plist]:not(.hidden)')) { hideOptions(); e.stopPropagation(); return; }
        if (!q('snapModal').classList.contains('hidden')) { closeSnap(); e._snapClosed = true; } else if (!q('presetPanel').classList.contains('hidden')) setPanel(false);
    });

    document.addEventListener('DOMContentLoaded', () => {
        document.querySelectorAll('.manual-row').forEach(r => { const b = r.querySelector('.manual-snap'); if (b) b.innerHTML = r.dataset.snapshot ? snapImg(r, 'w-full h-full object-cover') : bsvg(r.dataset.title || ''); decorateManualRow(r); updateManualCategories(r); });
        paintDot(); applyAllFilters(); updateManualSelection();
    });
})();

// ---------------- Manuals table: every column filter menu gets a search box ----------------
(function () {
    const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const COLS = ['title', 'author', 'category', 'status'];
    const LABEL_CLS = 'flex items-center gap-2 text-slate-700 hover:bg-slate-50 p-1.5 rounded cursor-pointer font-medium';
    const INPUT_CLS = 'rounded text-teal-600 focus:ring-teal-500 col-filter-radio';
    const menuOf = col => document.getElementById('menu-filter-' + col);
    const listOf = col => { const m = menuOf(col); return m && m.querySelector('.space-y-1\\.5'); };

    // title / author lists are rebuilt from the manuals actually on the page, so the search can find all of them
    function rebuildOptions(col) {
        const list = listOf(col); if (!list) return;
        const seen = new Map();
        document.querySelectorAll('#manualsRowsContainer .manual-row').forEach(row => {
            const label = String(row.dataset[col] || '').trim(), code = label.toUpperCase();
            if (code && !seen.has(code)) seen.set(code, label);
        });
        const first = list.querySelector('label');            // "Tutti ..." stays as it is
        list.querySelectorAll('label').forEach(l => { if (l !== first) l.remove(); });
        Array.from(seen.entries()).sort((a, b) => a[0].localeCompare(b[0])).forEach(([code, label]) => {
            const l = document.createElement('label');
            l.className = LABEL_CLS;
            l.innerHTML = `<input class="${INPUT_CLS}" name="filter-${col}-radio" type="radio" value="${esc(code)}"><span class="truncate">${esc(label)}</span>`;
            l.querySelector('input').addEventListener('change', () => applySingleColFilter(col, code));
            list.appendChild(l);
        });
    }
    function syncChecked(col) {
        const cur = (activeColumnFilters[col] || '').toUpperCase();
        document.querySelectorAll(`input[name="filter-${col}-radio"]`).forEach(r => { r.checked = r.value.toUpperCase() === cur; });
    }
    function applySearch(col, term) {
        const list = listOf(col); if (!list) return;
        const t = term.trim().toLowerCase();
        let shown = 0;
        list.querySelectorAll('label').forEach(l => {
            const hit = !t || l.textContent.toLowerCase().includes(t);
            l.style.display = hit ? '' : 'none';
            if (hit) shown++;
        });
        const none = list.parentElement.querySelector('[data-col-none]');
        if (none) none.classList.toggle('hidden', shown > 0);
    }
    function ensureSearch(col) {
        const list = listOf(col); if (!list || list.parentElement.querySelector('[data-col-search]')) return;
        const wrap = document.createElement('div');
        wrap.className = 'mb-2';
        wrap.innerHTML = `<input type="search" data-col-search="${col}" autocomplete="off" placeholder="Cerca..." aria-label="Cerca nel filtro" class="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#0ea5ae] focus:border-[#0ea5ae]">`;
        list.parentElement.insertBefore(wrap, list);
        const none = document.createElement('div');
        none.dataset.colNone = '1';
        none.className = 'hidden px-1.5 py-1 text-slate-500';
        none.textContent = 'Nessun valore trovato';
        list.after(none);
    }
    function onOpen(col) {
        const m = menuOf(col); if (!m || m.classList.contains('hidden')) return;
        if (col === 'title' || col === 'author') rebuildOptions(col);
        syncChecked(col);
        const inp = m.querySelector('[data-col-search]');
        if (inp) { inp.value = ''; applySearch(col, ''); inp.focus(); }
    }
    document.addEventListener('DOMContentLoaded', () => {
        COLS.forEach(ensureSearch);
        const original = window.toggleColFilterMenu;
        if (typeof original === 'function') {
            window.toggleColFilterMenu = function (menuId, event) {
                original.apply(this, arguments);
                onOpen(String(menuId).replace('menu-filter-', ''));
            };
        }
    });
    document.addEventListener('input', e => {
        const inp = e.target.closest && e.target.closest('[data-col-search]');
        if (inp) applySearch(inp.dataset.colSearch, inp.value);
    });
    document.addEventListener('keydown', e => {
        const inp = e.target.closest && e.target.closest('[data-col-search]');
        if (!inp) return;
        if (e.key === 'Enter') {      // pick the first match
            e.preventDefault();
            const hit = Array.from(listOf(inp.dataset.colSearch).querySelectorAll('label')).find(l => l.style.display !== 'none');
            if (hit) hit.querySelector('input').click();
        } else if (e.key === 'Escape') { closeAllColFilterMenus(); }
    });
})();
