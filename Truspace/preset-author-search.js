(function () {
    const $ = id => document.getElementById(id);
    const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const pretty = v => String(v).toLowerCase().replace(/(^|\s)\S/g, c => c.toUpperCase());
    const chipHtml = v => `<label class="inline-flex items-center gap-1.5 pl-2 pr-1.5 py-1 rounded-md border border-teal-300 bg-teal-50 text-teal-800 font-medium cursor-pointer" title="Rimuovi"><input type="checkbox" class="sr-only" data-pg="author" value="${esc(v)}" checked>${esc(pretty(v))}<span aria-hidden="true" class="text-teal-600 font-bold">\u2715</span></label>`;
    const names = () => Array.from(new Set(Array.from(document.querySelectorAll('#manualsRowsContainer .manual-row')).map(r => (r.dataset.author || '').toUpperCase()).filter(Boolean).concat(['SISTO TAVANO', 'MYKSYD', 'ALICE']))).sort();
    const picked = () => Array.from(document.querySelectorAll('#pgAuthChips input[data-pg="author"]')).map(i => i.value);
    let opts = [], active = -1;
    function mark() {
        document.querySelectorAll('#pgAuthList [role=option]').forEach((li, i) => { li.classList.toggle('bg-teal-50', i === active); li.setAttribute('aria-selected', i === active ? 'true' : 'false'); });
        const inp = $('pgAuthSearch'); if (inp) { if (active >= 0) inp.setAttribute('aria-activedescendant', 'pgOpt' + active); else inp.removeAttribute('aria-activedescendant'); }
    }
    function hide() { const l = $('pgAuthList'), i = $('pgAuthSearch'); if (l) l.classList.add('hidden'); if (i) i.setAttribute('aria-expanded', 'false'); active = -1; }
    function show() {
        const inp = $('pgAuthSearch'), list = $('pgAuthList'); if (!inp) return;
        const term = inp.value.trim().toLowerCase(); if (!term) { hide(); return; }
        opts = names().filter(n => n.toLowerCase().includes(term) && !picked().includes(n)).slice(0, 6); active = opts.length ? 0 : -1;
        list.innerHTML = opts.length ? opts.map((n, i) => {
            const p = pretty(n), k = p.toLowerCase().indexOf(term);
            return `<li role="option" id="pgOpt${i}" data-v="${esc(n)}" class="px-2.5 py-1.5 cursor-pointer hover:bg-teal-50" aria-selected="false">${esc(p.slice(0, k))}<b class="text-teal-700">${esc(p.slice(k, k + term.length))}</b>${esc(p.slice(k + term.length))}</li>`;
        }).join('')
            : '<li class="px-2.5 py-1.5 text-slate-500" role="presentation">Nessun author trovato</li>';
        list.classList.remove('hidden'); inp.setAttribute('aria-expanded', 'true'); mark();
    }
    function choose(v) {
        if (!picked().includes(v)) $('pgAuthChips').insertAdjacentHTML('beforeend', chipHtml(v));
        const inp = $('pgAuthSearch'); inp.value = ''; hide(); inp.focus();
    }
    document.addEventListener('input', e => { if (e.target.id === 'pgAuthSearch') show(); });
    document.addEventListener('focusin', e => { if (e.target.id === 'pgAuthSearch') show(); });
    document.addEventListener('keydown', e => {
        if (e.target.id !== 'pgAuthSearch') return;
        const open = !$('pgAuthList').classList.contains('hidden');
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { if (!open) show(); else if (opts.length) active = (active + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length; mark(); e.preventDefault(); }
        else if (e.key === 'Enter') { e.preventDefault(); if (open && active >= 0) choose(opts[active]); }
        else if (e.key === 'Escape' && open) { e.stopPropagation(); hide(); }
    }, true);
    document.addEventListener('mousedown', e => { const li = e.target.closest && e.target.closest('#pgAuthList [data-v]'); if (li) { e.preventDefault(); choose(li.dataset.v); } else if (!(e.target.closest && e.target.closest('#pgAuthSearch'))) hide(); });
    document.addEventListener('change', e => { if (e.target.matches && e.target.matches('#pgAuthChips input[data-pg="author"]') && !e.target.checked) e.target.closest('label').remove(); });
})();