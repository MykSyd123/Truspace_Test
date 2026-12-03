(function () {
    const $ = id => document.getElementById(id);
    const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    let onSubmit = null, back = null;
    function multiSearchOptions(field, query) {
        const selected = new Set(field._value);
        const matches = (field.options || []).filter(([value, label]) =>
            String(label).toLowerCase().includes(query.toLowerCase()));
        return matches.map(([value, label]) =>
            `<li><button type="button" role="option" aria-selected="${selected.has(String(value))}" data-multisearch-option="${esc(field.name)}" data-value="${esc(value)}" class="w-full rounded px-2 py-1.5 text-left hover:bg-teal-50 ${selected.has(String(value)) ? 'font-semibold text-teal-700' : 'text-slate-700'}">${esc(label)}${selected.has(String(value)) ? ' \u2713' : ''}</button></li>`
        ).join('') || '<li class="px-2 py-1.5 text-slate-500">Nessun valore trovato</li>';
    }
    function paintMultiSearch(field) {
        const chips = document.querySelector(`#fmFields [data-multisearch-chips="${field.name}"]`);
        if (chips) chips.innerHTML = field._value.map(value => {
            const option = field.options.find(([key]) => String(key) === value);
            const label = option ? option[1] : value;
            return `<button type="button" data-multisearch-remove="${esc(field.name)}" data-value="${esc(value)}" class="inline-flex items-center gap-1 rounded-md border border-teal-300 bg-teal-50 py-1 pl-2 pr-1.5 text-xs font-medium text-teal-800" aria-label="Rimuovi ${esc(label)}">${esc(label)}<span aria-hidden="true" class="font-bold text-teal-600">\u2715</span></button>`;
        }).join('');
        const input = document.querySelector(`#fmFields [data-multisearch="${field.name}"]`);
        const list = document.querySelector(`#fmFields [data-multisearch-list="${field.name}"]`);
        if (input && list) list.innerHTML = multiSearchOptions(field, input.value.trim());
    }
    // ---- image field: import a photo (stored as a downscaled data URL) ----
    function paintImage(field) {
        const box = document.querySelector(`#fmFields [data-image-box="${field.name}"]`); if (!box) return;
        box.innerHTML = field._value ? `<img src="${esc(field._value)}" alt="Anteprima foto" class="h-full w-full object-cover">` : '<span class="px-2 text-center text-xs text-slate-400">Nessuna foto</span>';
        const remove = document.querySelector(`#fmFields [data-image-remove="${field.name}"]`); if (remove) remove.classList.toggle('hidden', !field._value);
        const pick = document.querySelector(`#fmFields [data-image-pick="${field.name}"]`); if (pick) pick.textContent = field._value ? 'Cambia foto' : 'Importa foto';
    }
    function imageMessage(field, text, bad) {
        const el = document.querySelector(`#fmFields [data-image-msg="${field.name}"]`);
        if (el) { el.textContent = text; el.classList.toggle('text-rose-600', !!bad); el.classList.toggle('text-slate-500', !bad); }
    }
    function readPhoto(file, done, fail) {
        if (!/^image\//.test(file.type)) { fail('Il file scelto non è un’immagine.'); return; }
        if (file.size > 15 * 1024 * 1024) { fail('Immagine troppo grande (massimo 15 MB).'); return; }
        const reader = new FileReader();
        reader.onerror = () => fail('Impossibile leggere il file.');
        reader.onload = () => {
            const img = new Image();
            img.onerror = () => fail('Immagine non valida.');
            img.onload = () => {   // keep the stored picture small: longest side 1024px, JPEG
                const scale = Math.min(1, 1024 / Math.max(img.width, img.height)), canvas = document.createElement('canvas');
                canvas.width = Math.max(1, Math.round(img.width * scale)); canvas.height = Math.max(1, Math.round(img.height * scale));
                const ctx = canvas.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                done(canvas.toDataURL('image/jpeg', 0.85));
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);
    }
    // ---- checklist field: add / rename / remove the items ----
    function readChecklistTexts(field) {
        document.querySelectorAll(`#fmFields [data-check-text]`).forEach(input => { const item = field._value[+input.dataset.checkText]; if (item) item.text = input.value; });
    }
    function paintChecklist(field, focusLast) {
        const list = document.querySelector(`#fmFields [data-check-list="${field.name}"]`); if (!list) return;
        list.innerHTML = field._value.length ? field._value.map((item, i) => `<li class="flex items-center gap-2"><input type="text" data-check-text="${i}" value="${esc(item.text)}" maxlength="120" aria-label="Voce ${i + 1} della checklist" placeholder="Voce della checklist" class="w-full flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0ea5ae] focus:border-[#0ea5ae]" autocomplete="off"><button type="button" data-check-remove="${i}" aria-label="Rimuovi la voce ${i + 1}" title="Rimuovi voce" class="flex-none rounded-lg border border-slate-300 p-2 text-slate-500 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-400"><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke-linecap="round" stroke-width="2"/></svg></button></li>`).join('')
            : '<li class="text-xs text-slate-500">Nessuna voce nella checklist.</li>';
        if (focusLast) { const inputs = list.querySelectorAll('[data-check-text]'); if (inputs.length) inputs[inputs.length - 1].focus(); }
    }
    let checkSeq = 0;
    // openForm({ title, submit, fields:[{name,label,type,required,value,options}], onSubmit(values) -> '' | error text })
    window.openForm = function (cfg) {
        back = document.activeElement; onSubmit = cfg.onSubmit;
        $('fmTitle').textContent = cfg.title; $('fmOk').textContent = cfg.submit || 'Salva'; $('fmErr').classList.add('hidden');
        const form = $('fmForm'), fields = $('fmFields'), wide = cfg.layout === 'grid';
        form.classList.toggle('max-w-4xl', wide); form.classList.toggle('max-w-2xl', !wide);
        fields.className = 'px-5 py-4 min-h-0 overflow-y-auto' + (wide ? ' grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3' : ' space-y-3');
        const base = 'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0ea5ae] focus:border-[#0ea5ae]';
        const lab = 'block text-xs font-bold uppercase tracking-wide text-slate-600 mb-1';
        $('fmFields').innerHTML = cfg.fields.map(f => {
            const id = 'fmf-' + f.name, req = f.required ? ' <span class="text-rose-600">*</span>' : '', hint = f.hint ? `<p class="mt-1 text-[11px] text-slate-500">${esc(f.hint)}</p>` : '';
            if (f.type === 'radio') return `<fieldset><legend class="${lab}">${esc(f.label)}${req}</legend><div class="flex flex-wrap gap-5" role="radiogroup">` +
                f.options.map(o => `<label class="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer"><input type="radio" name="${f.name}" value="${esc(o[0])}"${String(o[0]) === String(f.value) ? ' checked' : ''} class="text-[#0ea5ae] focus:ring-[#0ea5ae]">${esc(o[1])}</label>`).join('') + `</div>${hint}</fieldset>`;
            if (f.type === 'image') {
                f._value = f.value || '';
                return `<div class="sm:col-span-2"><span class="${lab}">${esc(f.label)}${req}</span><div class="flex items-center gap-3"><div data-image-box="${esc(f.name)}" class="flex h-24 w-32 flex-none items-center justify-center overflow-hidden rounded-lg border border-slate-300 bg-slate-100"></div><div class="flex flex-col items-start gap-2"><div class="flex flex-wrap gap-2"><button type="button" data-image-pick="${esc(f.name)}" class="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-500">Importa foto</button><button type="button" data-image-remove="${esc(f.name)}" class="hidden rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-sm font-semibold text-rose-700 hover:bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-400">Rimuovi foto</button></div><p data-image-msg="${esc(f.name)}" class="text-[11px] text-slate-500" role="status">JPG, PNG o WebP.</p></div><input id="${id}" type="file" accept="image/*" data-image-input="${esc(f.name)}" class="hidden" tabindex="-1"></div></div>`;
            }
            if (f.type === 'checklist') {
                f._value = (Array.isArray(f.value) ? f.value : []).map(item => ({ ...item }));
                return `<div class="sm:col-span-2"><span class="${lab}">${esc(f.label)}${req}</span><ul data-check-list="${esc(f.name)}" class="space-y-2"></ul><button type="button" data-check-add="${esc(f.name)}" class="mt-2 rounded-lg border border-dashed border-teal-400 px-3 py-1.5 text-sm font-semibold text-teal-700 hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-500">+ Aggiungi voce</button></div>`;
            }
            if (f.type === 'multisearch') {
                f._value = Array.isArray(f.value) ? f.value.map(String) : [];
                return `<div><label for="${id}" class="${lab}">${esc(f.label)}${req}</label><div class="relative"><input id="${id}" type="search" data-multisearch="${esc(f.name)}" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="${id}-list" autocomplete="off" placeholder="${esc(f.placeholder || 'Cerca...')}" class="${base}"><ul id="${id}-list" data-multisearch-list="${esc(f.name)}" role="listbox" aria-multiselectable="true" class="hidden absolute left-0 right-0 z-40 mt-1 max-h-40 overflow-auto rounded-md border border-slate-200 bg-white text-xs shadow-lg"></ul></div><div data-multisearch-chips="${esc(f.name)}" class="mt-2 flex flex-wrap gap-1.5"></div>${hint}</div>`;
            }
            const input = (f.type === 'select' || f.type === 'option') ? `<select id="${id}" name="${f.name}" class="${base}">${(f.options || []).map(o => `<option value="${esc(o[0])}"${String(o[0]) === String(f.value) ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select>`
                : f.type === 'textarea' ? `<textarea id="${id}" name="${f.name}" rows="3" class="${base}">${esc(f.value)}</textarea>`
                    : `<input id="${id}" name="${f.name}" type="${f.type || 'text'}" value="${esc(f.value)}" class="${base}" autocomplete="off"${f.placeholder ? ` placeholder="${esc(f.placeholder)}"` : ''}${f.inputmode ? ` inputmode="${f.inputmode}"` : ''}>`;
            return `<div><label for="${id}" class="${lab}">${esc(f.label)}${req}</label>${input}${hint}</div>`;
        }).join('');
        cfg.fields.forEach(f => { f._req = !!f.required; if (f.type === 'multisearch') paintMultiSearch(f); if (f.type === 'image') paintImage(f); if (f.type === 'checklist') paintChecklist(f); }); $('fmForm')._fields = cfg.fields;
        $('fmDlg').classList.remove('hidden'); const first = $('fmFields').querySelector('input,select,textarea'); if (first) first.focus();
    };
    function close() { $('fmDlg').classList.add('hidden'); onSubmit = null; if (back && back.focus) back.focus(); }
    $('fmForm').addEventListener('submit', e => {
        e.preventDefault(); const v = {}, missing = [];
        $('fmForm')._fields.forEach(f => {
            const el = f.type === 'radio' ? $('fmForm').querySelector('input[name="' + f.name + '"]:checked') : $('fmf-' + f.name);
            if (f.type === 'checklist') readChecklistTexts(f);
            v[f.name] = f.type === 'multisearch' ? [...f._value] : f.type === 'image' ? f._value : f.type === 'checklist' ? f._value.map(item => ({ ...item, text: String(item.text || '').trim() })).filter(item => item.text) : el ? el.value : '';
            if (f._req && (Array.isArray(v[f.name]) ? v[f.name].length === 0 : !v[f.name].trim())) missing.push(f.label);
        });
        const err = $('fmErr');
        if (missing.length) { err.textContent = 'Compila i campi obbligatori: ' + missing.join(', ') + '.'; err.classList.remove('hidden'); return; }
        const bad = $('fmForm')._fields.map(f => f.validate ? f.validate(v[f.name], v) : '').find(Boolean);
        if (bad) { err.textContent = bad; err.classList.remove('hidden'); return; }
        const msg = onSubmit ? onSubmit(v) : ''; if (msg) { err.textContent = msg; err.classList.remove('hidden'); return; }
        close();
    });
    $('fmFields').addEventListener('input', e => {
        const input = e.target.closest('[data-multisearch]');
        if (!input) return;
        const field = $('fmForm')._fields.find(item => item.name === input.dataset.multisearch);
        const list = document.querySelector(`#fmFields [data-multisearch-list="${input.dataset.multisearch}"]`);
        if (!field || !list) return;
        list.innerHTML = multiSearchOptions(field, input.value.trim());
        list.classList.remove('hidden');
        input.setAttribute('aria-expanded', 'true');
    });
    $('fmFields').addEventListener('focusin', e => {
        const input = e.target.closest('[data-multisearch]');
        if (!input) return;
        const field = $('fmForm')._fields.find(item => item.name === input.dataset.multisearch);
        const list = document.querySelector(`#fmFields [data-multisearch-list="${input.dataset.multisearch}"]`);
        if (!field || !list) return;
        list.innerHTML = multiSearchOptions(field, input.value.trim());
        list.classList.remove('hidden');
        input.setAttribute('aria-expanded', 'true');
    });
    $('fmFields').addEventListener('click', e => {
        const option = e.target.closest('[data-multisearch-option]');
        const remove = e.target.closest('[data-multisearch-remove]');
        if (!option && !remove) {
            if (!e.target.closest('[data-multisearch]')) {
                $('fmFields').querySelectorAll('[data-multisearch-list]').forEach(list => list.classList.add('hidden'));
                $('fmFields').querySelectorAll('[data-multisearch]').forEach(input => input.setAttribute('aria-expanded', 'false'));
            }
            return;
        }
        const control = option || remove;
        const field = $('fmForm')._fields.find(item => item.name === control.dataset.multisearchOption || item.name === control.dataset.multisearchRemove);
        if (!field) return;
        const value = control.dataset.value;
        field._value = field._value.includes(value)
            ? field._value.filter(item => item !== value)
            : [...field._value, value];
        paintMultiSearch(field);
        const input = document.querySelector(`#fmFields [data-multisearch="${field.name}"]`);
        if (input) {
            const list = document.querySelector(`#fmFields [data-multisearch-list="${field.name}"]`);
            if (list) list.classList.remove('hidden');
            input.setAttribute('aria-expanded', 'true');
            input.focus();
        }
    });
    $('fmFields').addEventListener('click', e => {
        const field = name => $('fmForm')._fields.find(item => item.name === name);
        let x;
        if (x = e.target.closest('[data-image-pick]')) { const input = document.querySelector(`#fmFields [data-image-input="${x.dataset.imagePick}"]`); if (input) input.click(); }
        else if (x = e.target.closest('[data-image-remove]')) { const f = field(x.dataset.imageRemove); if (f) { f._value = ''; paintImage(f); imageMessage(f, 'Foto rimossa: salva per confermare.'); } }
        else if (x = e.target.closest('[data-check-add]')) { const f = field(x.dataset.checkAdd); if (f) { readChecklistTexts(f); f._value.push({ id: 'check-new-' + Date.now() + '-' + (++checkSeq), text: '', done: false }); paintChecklist(f, true); } }
        else if (x = e.target.closest('[data-check-remove]')) { const list = x.closest('[data-check-list]'), f = list && field(list.dataset.checkList); if (f) { readChecklistTexts(f); f._value.splice(+x.dataset.checkRemove, 1); paintChecklist(f); } }
    });
    $('fmFields').addEventListener('change', e => {
        const input = e.target.closest('[data-image-input]'); if (!input) return;
        const f = $('fmForm')._fields.find(item => item.name === input.dataset.imageInput), file = input.files && input.files[0]; if (!f || !file) return;
        imageMessage(f, 'Caricamento…');
        readPhoto(file, url => { f._value = url; paintImage(f); imageMessage(f, file.name); input.value = ''; }, msg => { imageMessage(f, msg, true); input.value = ''; });
    });
    $('fmFields').addEventListener('keydown', e => {   // Enter in a checklist row adds a new row instead of submitting
        const input = e.target.closest && e.target.closest('[data-check-text]'); if (!input || e.key !== 'Enter') return;
        e.preventDefault(); const list = input.closest('[data-check-list]'), f = $('fmForm')._fields.find(item => item.name === list.dataset.checkList);
        if (f) { readChecklistTexts(f); f._value.push({ id: 'check-new-' + Date.now() + '-' + (++checkSeq), text: '', done: false }); paintChecklist(f, true); }
    });
    $('fmCancel').addEventListener('click', close); $('fmClose').addEventListener('click', close);
    $('fmDlg').addEventListener('mousedown', e => { if (e.target === $('fmDlg')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('fmDlg').classList.contains('hidden')) { e.stopPropagation(); close(); } }, true);
})();