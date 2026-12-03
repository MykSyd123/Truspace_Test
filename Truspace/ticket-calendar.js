// ticket-calendar.js — "Gestione Ticket & Scadenze": dark Outlook-style calendar for the ticket table popups.
// A "Calendario" button expands into the calendar:
//   · header: Mese / Settimana / Giorno / Elenco and "+ Nuovo Ticket"
//   · sidebar: two mini months (with a dot on the days that have tickets), "Aggiungi calendario" (downloads the shown tickets
//     as an .ics file), "I miei calendari" (one checkbox per team), "Mostra tutto", open / expiring ticket counters
//   · top bar: Oggi, previous / next, month picker, search and filters
//   · a click on a day filters the table on that day; a click on a ticket selects its day and highlights its row
//   · keyboard (month grid): arrows move by day / week, PageUp / PageDown by month, Home / End by week, Enter / Space filters the day
// window.TicketCalendar.css   -> styles to add to the document of the popup
// window.TicketCalendar.mount({ host, tickets, info(ticket), onDay(key|null), onPick(id), create, onCreated(ticket, state) })
//   info(ticket) -> { id, title, date: Date | null, closed, inProgress, meta, tag, calendar }
//   create (optional, shows "+ Nuovo Ticket") -> { activities: [names], defaultActivity, people: [names], make(values) -> ticket | null }
//   returns { setDay(key|null), getState() };  window.TicketCalendar.restore = state  -> the next mount starts from that state
(function () {
    'use strict';

    const DOW_FULL = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica'];
    const DOW_SHORT = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'];
    const DOW_MINI = ['L', 'M', 'M', 'G', 'V', 'S', 'D'];
    const pad = n => String(n).padStart(2, '0');
    const keyOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const dayOf = key => { const [y, m, d] = key.split('-').map(Number); return new Date(y, m - 1, d); };
    const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
    const startOfWeek = d => addDays(d, -((d.getDay() + 6) % 7));
    const cap = text => text.charAt(0).toUpperCase() + text.slice(1);
    const fmt = (options, d) => new Intl.DateTimeFormat('it-IT', options).format(d);
    const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    const TONES = ['critical', 'progress', 'open', 'closed'];
    const TONE_LABEL = { critical: 'Critico (< 24h)', progress: 'In corso', open: 'Aperto', closed: 'Completato / Chiuso' };
    const ICON = {
        logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg>',
        calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
        calAdd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h8M16 2v4M8 2v4M3 10h17M19 16v6M16 19h6"/></svg>',
        plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
        up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg>',
        down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
        search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
        sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
        moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
        sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M6 14v6"/></svg>'
    };

    const css = `
.cal { margin: 0 0 1.25rem; }
.cal-bar { display: flex; flex-wrap: wrap; align-items: center; gap: .6rem; }
.cal button, .cal input, .cal select { font: inherit; }
.cal button { cursor: pointer; }
.cal-toggle { display: inline-flex; align-items: center; gap: .5rem; padding: .5rem .9rem; border: 1px solid #99f6e4; border-radius: 10px; background: #f0fdfa; color: #0f766e; font-weight: 700; }
.cal-toggle:hover { background: #ccfbf1; }
.cal-toggle svg { width: 18px; height: 18px; }
.cal-toggle .cal-chev svg { width: 14px; height: 14px; transition: transform .2s; }
.cal-toggle[aria-expanded="true"] .cal-chev svg { transform: rotate(180deg); }
.cal-badge { padding: 0 .5rem; border-radius: 999px; background: #0d9488; color: #fff; font-size: .75rem; line-height: 1.4rem; }
.cal-chip { display: inline-flex; align-items: center; gap: .35rem; padding: .25rem .35rem .25rem .7rem; border: 1px solid #cbd5e1; border-radius: 999px; background: #fff; font-size: .8rem; font-weight: 600; color: #334155; }
.cal-chip[hidden] { display: none; }
.cal-chip button { display: grid; place-items: center; width: 1.4rem; height: 1.4rem; padding: 0; border: 0; border-radius: 50%; background: #e2e8f0; color: #334155; line-height: 1; }
.cal-chip button:hover { background: #fecdd3; color: #9f1239; }
.cal-panel { display: grid; grid-template-rows: 0fr; visibility: hidden; margin-top: 0; transition: grid-template-rows .28s ease, margin-top .28s ease, visibility 0s .28s; }
.cal-panel.open { grid-template-rows: 1fr; visibility: visible; margin-top: .75rem; transition: grid-template-rows .28s ease, margin-top .28s ease, visibility 0s; }
.cal-panel.still, .cal-panel.still.open { transition: none; }
@media (prefers-reduced-motion: reduce) { .cal-panel, .cal-panel.open, .cal-toggle .cal-chev svg { transition: none; } }
.cal-inner { min-height: 0; overflow: hidden; }

/* ---------- themes: every colour of the calendar comes from these variables ---------- */
.cal[data-theme="dark"] {
    --bg: #1b252d; --shell: #1b252d; --side-bg: #18222a; --side-border: #2a3742; --line: #2a3742; --line2: #243139; --frame: #2c3a46;
    --txt: #e8eef2; --strong: #ffffff; --head-txt: #dbe4ea; --mut: #8d9ca8; --faint: #5d6d7a;
    --card: #1f2a33; --card-border: #2e3c48; --card-shadow: none; --card2: #1c2831; --card2-border: #2a3742; --split: #33424e; --mini-line: #2e3c48;
    --head: #1d2831; --cell: #1a242c; --cell-other: #18222a; --cell-hover: #1e2a33; --cell-today: #1d2c34; --today-ring: #a9bccb; --cell-sel: #17302f; --sel-ring: #2dd4bf;
    --chip-bg: #e7edf1; --chip-fg: #1b252d; --mini-today-bg: #e7edf1; --mini-today-fg: #000000; --mini-hover: #2a3945;
    --btn-border: #9aa9b5; --btn-bg: #1b252d; --btn-hover: #263540; --btn-shadow: none;
    --tabs-border: #3a4956; --tabs-bg: transparent; --tab-on-bg: transparent; --tab-on-border: #e8eef2; --tab-on-shadow: none;
    --new-border: #e8eef2; --new-bg: transparent;
    --input-bg: #202c35; --input-border: #33424e; --input-ph: #aebac3; --menu-bg: #25323c; --menu-border: #33424e; --menu-shadow: 0 14px 30px rgb(0 0 0 / .45);
    --accent: #2dd4bf; --green: #3fe0a2; --red: #ff5470; --check-border: #5d6d7a; --check-on: #0f766e; --logo-border: #3a4956;
    --main-bg: transparent; --main-shadow: none; --main-radius: 0; --main-margin: 0;
    --legend-bg: #19232b; --legend-border: #2c3a46; --app-border: #2a3742;
    --modal-back: rgb(8 14 19 / .7); --form-bg: #1f2a33; --form-border: #33424e; --form-input-bg: #17222a; --form-input-border: #3a4956;
    --btn-primary-bg: #0f766e; --btn-primary-border: #2dd4bf;
}
.cal[data-theme="light"] {
    --bg: #ffffff; --shell: #f1f4f5; --side-bg: transparent; --side-border: transparent; --line: #e3e8eb; --line2: #e1e6ea; --frame: #dfe5e9;
    --txt: #1f2933; --strong: #111827; --head-txt: #46545e; --mut: #6b7a85; --faint: #b4bec6;
    --card: #ffffff; --card-border: #edf1f3; --card-shadow: 0 2px 10px rgb(15 23 42 / .07); --card2: #ffffff; --card2-border: #edf1f3; --split: #c9d2d8; --mini-line: #e6ebee;
    --head: #eef3f5; --cell: #ffffff; --cell-other: #f8fafb; --cell-hover: #f1faf9; --cell-today: #ffffff; --today-ring: #4b5563; --cell-sel: #e3f5f3; --sel-ring: #14a39a;
    --chip-bg: #111827; --chip-fg: #ffffff; --mini-today-bg: #111827; --mini-today-fg: #ffffff; --mini-hover: #eef3f5;
    --btn-border: #e3e8eb; --btn-bg: #ffffff; --btn-hover: #f3f6f7; --btn-shadow: 0 1px 4px rgb(15 23 42 / .14);
    --tabs-border: #dfe5e9; --tabs-bg: #f4f6f7; --tab-on-bg: #ffffff; --tab-on-border: transparent; --tab-on-shadow: 0 1px 4px rgb(15 23 42 / .16);
    --new-border: transparent; --new-bg: #ffffff;
    --input-bg: #ffffff; --input-border: #d5dce1; --input-ph: #8a98a3; --menu-bg: #ffffff; --menu-border: #e3e8eb; --menu-shadow: 0 14px 30px rgb(15 23 42 / .18);
    --accent: #0f766e; --green: #0f766e; --red: #c0261f; --check-border: #9aa7b1; --check-on: #0f766e; --logo-border: #dfe5e9;
    --main-bg: #ffffff; --main-shadow: 0 2px 10px rgb(15 23 42 / .08); --main-radius: 16px; --main-margin: 1rem 1rem 1rem 0;
    --legend-bg: #ffffff; --legend-border: transparent; --app-border: #e3e8eb;
    --modal-back: rgb(15 23 42 / .45); --form-bg: #ffffff; --form-border: #e3e8eb; --form-input-bg: #ffffff; --form-input-border: #d5dce1;
    --btn-primary-bg: #0f766e; --btn-primary-border: #0f766e;
}
.cal[data-theme="dark"] .tone-critical { --tone: #f0476a; --tline: #6e2a3c; --tbg: #3a2230; --tfg: #ff8fa3; --tfg2: #ff8fa3; --tdim: #c88a99; --tag-bg: #ef4468; --tag-fg: #ffffff; --dot: #ff5470; }
.cal[data-theme="dark"] .tone-progress { --tone: #f2b52f; --tline: #5e4b17; --tbg: #2f2a1c; --tfg: #f2b52f; --tfg2: #f6e6b8; --tdim: #c9a64a; --tag-bg: #2f2a1c; --tag-fg: #f2b52f; --dot: #f59e0b; }
.cal[data-theme="dark"] .tone-open { --tone: #2dd4bf; --tline: #1b5a56; --tbg: #18302f; --tfg: #2dd4bf; --tfg2: #ffffff; --tdim: #3fc2b0; --tag-bg: #18302f; --tag-fg: #2dd4bf; --dot: #14a39a; }
.cal[data-theme="dark"] .tone-closed { --tone: #7d8d9a; --tline: #3a4753; --tbg: #25303a; --tfg: #b6c2cb; --tfg2: #e1e8ed; --tdim: #8393a0; --tag-bg: #25303a; --tag-fg: #b6c2cb; --dot: #e5e9ec; }
.cal[data-theme="light"] .tone-critical { --tone: #c0261f; --tline: #f1b9bf; --tbg: #fdeceE; --tfg: #b4231a; --tfg2: #7f1d1d; --tdim: #b4231a; --tag-bg: #b4231a; --tag-fg: #ffffff; --dot: #c0261f; }
.cal[data-theme="light"] .tone-progress { --tone: #e8902f; --tline: #f4d9aa; --tbg: #fff6e8; --tfg: #c2670a; --tfg2: #5b4a2b; --tdim: #9a7a43; --tag-bg: #fdebd3; --tag-fg: #d9801a; --dot: #f59e0b; }
.cal[data-theme="light"] .tone-open { --tone: #14a39a; --tline: #bfe3df; --tbg: #e6f6f4; --tfg: #0f766e; --tfg2: #1d3b38; --tdim: #0f766e; --tag-bg: #e6f6f4; --tag-fg: #0f766e; --dot: #0f766e; }
.cal[data-theme="light"] .tone-closed { --tone: #8a98a3; --tline: #d5dde2; --tbg: #eef2f4; --tfg: #5f6f7a; --tfg2: #44525c; --tdim: #6b7a85; --tag-bg: #eef2f4; --tag-fg: #5f6f7a; --dot: #cfd8de; }

/* ---------- application ---------- */
.cal-app { font-family: Inter, 'Segoe UI', Roboto, Arial, sans-serif; border: 1px solid var(--app-border); border-radius: 14px; background: var(--bg); color: var(--txt); overflow: hidden; }
.cal-app button:focus-visible, .cal-app input:focus-visible, .cal-app select:focus-visible, .cal-cell:focus-visible, .cal-modal button:focus-visible, .cal-modal input:focus-visible, .cal-modal select:focus-visible { outline: 2px solid var(--sel-ring); outline-offset: 2px; }
.cal-hd { padding: 1rem 1.4rem .2rem; }
.cal-brand { display: flex; align-items: center; gap: .8rem; }
.cal-logo { display: grid; place-items: center; width: 2.4rem; height: 2.4rem; border: 1px solid var(--logo-border); border-radius: 9px; background: var(--btn-bg); color: var(--strong); box-shadow: var(--btn-shadow); }
.cal-logo svg { width: 1.3rem; height: 1.3rem; }
.cal-brand h2 { margin: 0; font-size: 1.28rem; font-weight: 700; letter-spacing: -.01em; color: var(--strong); }
.cal-hd2 { display: flex; flex-wrap: wrap; align-items: center; gap: .8rem; padding: .9rem 1.4rem 1rem; border-bottom: 1px solid var(--line); }
.cal-tabs { display: inline-flex; gap: .15rem; padding: .22rem; border: 1px solid var(--tabs-border); border-radius: 8px; background: var(--tabs-bg); }
.cal-tabs button { padding: .38rem .95rem; border: 1px solid transparent; border-radius: 6px; background: none; color: var(--txt); font-size: .85rem; }
.cal-tabs button:hover { background: var(--btn-hover); }
.cal-tabs button[aria-selected="true"] { border-color: var(--tab-on-border); background: var(--tab-on-bg); box-shadow: var(--tab-on-shadow); color: var(--strong); font-weight: 700; }
.cal-new { display: inline-flex; align-items: center; gap: .5rem; padding: .55rem 1.1rem; border: 1px solid var(--new-border); border-radius: 8px; background: var(--new-bg); box-shadow: var(--btn-shadow); color: var(--strong); font-size: .9rem; font-weight: 700; }
.cal-new:hover { background: var(--btn-hover); }
.cal-new svg { width: 1rem; height: 1rem; }
.cal-theme { display: inline-flex; align-items: center; gap: .5rem; margin-left: auto; padding: .5rem .9rem; border: 1px solid var(--btn-border); border-radius: 8px; background: var(--btn-bg); box-shadow: var(--btn-shadow); color: var(--strong); font-size: .85rem; font-weight: 600; }
.cal-theme:hover { background: var(--btn-hover); }
.cal-theme svg { width: 1.05rem; height: 1.05rem; }
.cal-shell { display: grid; grid-template-columns: 16.5rem minmax(0, 1fr); background: var(--shell); }
/* ---- sidebar ---- */
.cal-side { display: flex; flex-direction: column; min-width: 0; padding: 1rem .9rem 1.4rem; border-right: 1px solid var(--side-border); background: var(--side-bg); }
.cal-mini { padding: .8rem .8rem .9rem; border: 1px solid var(--card-border); border-radius: 12px; background: var(--card); box-shadow: var(--card-shadow); }
.cal-mini-head { display: flex; align-items: center; gap: .3rem; margin-bottom: .55rem; }
.cal-mini-title { flex: 1; min-width: 0; padding: .1rem .15rem; border: 0; background: none; color: var(--strong); font-size: .82rem; font-weight: 700; text-align: left; }
.cal-mini-title:hover { color: var(--accent); }
.cal-mini-title svg { width: .75rem; height: .75rem; margin-left: .25rem; vertical-align: -.1rem; }
.cal-ic { display: grid; place-items: center; width: 1.5rem; height: 1.5rem; padding: 0; border: 1px solid transparent; border-radius: 5px; background: none; color: var(--txt); }
.cal-ic:hover { background: var(--mini-hover); }
.cal-ic svg { width: .9rem; height: .9rem; }
.cal-mini-name { margin: .2rem 0 .5rem; padding-top: .7rem; border-top: 1px solid var(--mini-line); font-size: .82rem; font-weight: 700; color: var(--strong); }
.cal-mini-grid { display: grid; grid-template-columns: repeat(7, 1fr); row-gap: .1rem; text-align: center; }
.cal-mini-grid > span { padding: .25rem 0 .35rem; color: var(--strong); font-size: .62rem; font-weight: 800; }
.cal-md { position: relative; display: grid; place-items: center; width: 1.7rem; height: 1.45rem; margin: 0 auto; padding: 0; border: 0; border-radius: 999px; background: transparent; color: var(--txt); font-size: .7rem; }
.cal-md:hover { background: var(--mini-hover); }
.cal-md.other { color: var(--faint); }
.cal-md.crit { color: var(--red); font-weight: 800; }
.cal-md.sel { box-shadow: inset 0 0 0 1.5px var(--sel-ring); }
.cal-md.today { background: var(--mini-today-bg); color: var(--mini-today-fg); font-weight: 800; }
.cal-md .dot { position: absolute; bottom: -2px; left: 50%; width: 4px; height: 4px; margin-left: -2px; border-radius: 50%; background: var(--dot); }
.cal-card { position: relative; margin-top: 1.2rem; padding: 1.1rem .8rem .9rem; border: 1px solid var(--card2-border); border-radius: 12px; background: var(--card2); box-shadow: var(--card-shadow); }
.cal-split { position: absolute; top: -.7rem; left: .8rem; right: .8rem; height: 1.2rem; display: flex; align-items: center; justify-content: center; }
.cal-split::before { content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 1px; background: var(--split); }
.cal-split button { position: relative; display: grid; place-items: center; width: 1.8rem; height: 1.1rem; padding: 0; border: 1px solid var(--split); border-radius: 999px; background: var(--card2); color: var(--txt); }
.cal-split button svg { width: .8rem; height: .8rem; transition: transform .2s; }
.cal-split button[aria-expanded="false"] svg { transform: rotate(180deg); }
.cal-links button { display: flex; align-items: center; gap: .65rem; width: 100%; padding: .1rem .1rem .1rem .15rem; border: 0; background: none; color: var(--strong); font-size: .82rem; text-align: left; }
.cal-links button:hover span { text-decoration: underline; }
.cal-links svg { flex: none; width: 1.15rem; height: 1.15rem; }
.cal-cals { margin-top: 1rem; font-size: .82rem; }
.cal-group { display: flex; align-items: center; gap: .5rem; }
.cal-chevron { display: grid; place-items: center; width: 1.1rem; height: 1.1rem; padding: 0; border: 0; background: none; color: var(--txt); transition: transform .2s; }
.cal-chevron svg { width: .95rem; height: .95rem; }
.cal-chevron[aria-expanded="false"] { transform: rotate(-90deg); }
.cal-list { display: grid; gap: .6rem; margin: .7rem 0 0; padding: 0 0 0 1.6rem; list-style: none; }
.cal-list[hidden] { display: none; }
.cal-check { display: flex; align-items: center; gap: .55rem; min-width: 0; color: var(--strong); cursor: pointer; }
.cal-check input { flex: none; appearance: none; -webkit-appearance: none; display: grid; place-items: center; width: 1.05rem; height: 1.05rem; margin: 0; padding: 0; border: 1.5px solid var(--check-border); border-radius: 4px; background: transparent; color: #fff; cursor: pointer; }
.cal-check input:checked, .cal-check input:indeterminate { border-color: var(--check-on); background: var(--check-on); }
.cal-check input:checked::after { content: ''; width: .3rem; height: .55rem; margin-top: -.1rem; border: solid #fff; border-width: 0 2px 2px 0; transform: rotate(45deg); }
.cal-check input:indeterminate::after { content: ''; width: .5rem; height: 2px; background: #fff; }
.cal-check span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cal-all { display: block; margin: 1rem 0 0 2.7rem; padding: 0; border: 0; background: none; color: var(--accent); font-size: .78rem; text-decoration: underline; }
.cal-stats { display: grid; gap: .55rem; margin-top: 1.1rem; padding-top: .9rem; border-top: 1px solid var(--card2-border); font-size: .8rem; font-weight: 700; }
.cal-stats div { display: flex; justify-content: space-between; gap: .5rem; }
.cal-stats b { font-weight: 800; }
.cal-stats .n-open { color: var(--green); }
.cal-stats .n-soon, .cal-stats .n-late { color: var(--red); }
/* ---- main ---- */
.cal-main { display: flex; flex-direction: column; min-width: 0; margin: var(--main-margin); border-radius: var(--main-radius); background: var(--main-bg); box-shadow: var(--main-shadow); overflow: visible; }
.cal-top { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: .6rem; padding: 1rem 1.1rem .9rem; border-bottom: 1px solid var(--line); }
.cal-out { display: inline-flex; align-items: center; justify-content: center; gap: .6rem; min-height: 2.5rem; padding: 0 1rem; border: 1px solid var(--btn-border); border-radius: 8px; background: var(--btn-bg); box-shadow: var(--btn-shadow); color: var(--strong); font-size: 1.05rem; }
.cal-out:hover { background: var(--btn-hover); }
.cal-out svg { width: 1.1rem; height: 1.1rem; }
.cal-out.sq { width: 2.5rem; padding: 0; }
.cal-out.sq svg { width: 1.15rem; height: 1.15rem; }
.cal-month { min-width: 9.5rem; justify-content: space-between; margin-left: .1rem; }
.cal[data-theme="dark"] .cal-year { display: none; }
.cal-spacer { flex: 1; }
.cal-search { position: relative; flex: 0 1 19rem; min-width: 11rem; }
.cal-search svg { position: absolute; left: .8rem; top: 50%; width: 1rem; height: 1rem; transform: translateY(-50%); color: var(--strong); pointer-events: none; }
.cal-search input { width: 100%; height: 2.5rem; padding: 0 .8rem 0 2.5rem; border: 1px solid var(--input-border); border-radius: 8px; background: var(--input-bg); color: var(--strong); font-size: .88rem; }
.cal-search input::placeholder { color: var(--input-ph); }
.cal-menu { position: absolute; z-index: 6; top: calc(100% - .5rem); padding: .7rem; border: 1px solid var(--menu-border); border-radius: 10px; background: var(--menu-bg); box-shadow: var(--menu-shadow); color: var(--txt); }
.cal-menu[hidden] { display: none; }
.cal-menu.months { left: 13.6rem; width: 15.5rem; }
.cal-menu.filters { right: 1.1rem; width: 15.5rem; display: grid; gap: .65rem; font-size: .85rem; }
.cal-menu-year { display: flex; align-items: center; justify-content: space-between; margin-bottom: .5rem; font-weight: 700; }
.cal-menu-year button { width: 1.8rem; height: 1.8rem; border: 1px solid var(--btn-border); border-radius: 4px; background: transparent; color: var(--strong); font-size: 1.1rem; line-height: 1; }
.cal-menu-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: .3rem; }
.cal-menu-grid button { padding: .5rem 0; border: 1px solid transparent; border-radius: 4px; background: var(--btn-hover); color: var(--strong); font-size: .85rem; }
.cal-menu-grid button:hover { border-color: var(--sel-ring); }
.cal-menu-grid button[aria-current="true"] { border-color: var(--strong); font-weight: 700; }
.cal-stage { padding: 1rem 1.1rem 1rem; }
.cal-dow, .cal-grid, .cal-week { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); }
.cal-frame { border: 1px solid var(--frame); border-radius: 8px; overflow: hidden; }
.cal-dow div { padding: .75rem .3rem; border-right: 1px solid var(--line2); border-bottom: 1px solid var(--frame); background: var(--head); color: var(--head-txt); font-size: .95rem; text-align: center; }
.cal-dow div.on { color: var(--strong); font-weight: 800; }
.cal-dow div:last-child, .cal-cell:nth-child(7n) { border-right: 0; }
.cal-cell { position: relative; display: flex; flex-direction: column; gap: .3rem; min-height: 9.2rem; padding: .55rem .5rem .5rem; border-right: 1px solid var(--line2); border-bottom: 1px solid var(--line2); background: var(--cell); color: var(--strong); cursor: pointer; }
.cal-grid .cal-cell:nth-last-child(-n+7) { border-bottom: 0; }
.cal-cell.other { color: var(--faint); background: var(--cell-other); }
.cal-cell:hover { background: var(--cell-hover); }
.cal-cell.today { background: var(--cell-today); box-shadow: inset 0 0 0 2px var(--today-ring); }
.cal-cell.sel { background: var(--cell-sel); box-shadow: inset 0 0 0 2px var(--sel-ring); }
.cal-ch { display: flex; align-items: center; justify-content: space-between; gap: .4rem; min-height: 1.6rem; }
.cal-dn { display: inline-grid; place-items: center; min-width: 1.5rem; height: 1.5rem; font-size: .88rem; font-weight: 600; }
.cal-cell.today .cal-dn { padding: 0 .35rem; border-radius: 999px; background: var(--chip-bg); color: var(--chip-fg); font-weight: 800; }
.cal-tag { max-width: 70%; padding: .12rem .5rem; overflow: hidden; border: 1px solid var(--tone); border-radius: 5px; background: var(--tag-bg); color: var(--tag-fg); font-size: .62rem; font-weight: 800; letter-spacing: .04em; text-overflow: ellipsis; text-transform: uppercase; white-space: nowrap; }
.cal-tag.crit { border-color: var(--tag-bg); }
.cal-tag.mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0; }
.cal-ev, .cal-more, .cal-item { display: block; width: 100%; text-align: left; font: inherit; cursor: pointer; }
.cal-ev { padding: .45rem .55rem; overflow: hidden; border: 1px solid var(--tline); border-left: 3px solid var(--tone); border-radius: 6px; background: var(--tbg); color: var(--strong); }
.cal-ev .t { display: block; overflow: hidden; color: var(--tfg2); font-size: .78rem; font-weight: 700; text-overflow: ellipsis; white-space: nowrap; }
.cal-ev .s { display: block; margin-top: .2rem; overflow: hidden; color: var(--tdim); font: .64rem/1.2 ui-monospace, SFMono-Regular, Menlo, monospace; text-overflow: ellipsis; white-space: nowrap; }
.cal-ev.compact { padding: .15rem .45rem; }
.cal-ev.compact .t { font-size: .72rem; font-weight: 600; }
.cal-ev:hover, .cal-item:hover { filter: brightness(1.08); }
.cal-ev.closed .t::before, .cal-item.closed b::before { content: '✓ '; }
.cal-more { padding: .1rem .3rem; border: 0; background: transparent; color: var(--accent); font-size: .72rem; font-weight: 700; }
.cal-more:hover { text-decoration: underline; }
/* ---- week / day / list ---- */
.cal-week { min-height: 18rem; }
.cal-col { display: flex; flex-direction: column; gap: .45rem; min-width: 0; padding: .55rem; border-right: 1px solid var(--line2); background: var(--cell); cursor: pointer; }
.cal-col:last-child { border-right: 0; }
.cal-col.today { background: var(--cell-today); box-shadow: inset 0 0 0 2px var(--today-ring); }
.cal-col.sel { background: var(--cell-sel); box-shadow: inset 0 0 0 2px var(--sel-ring); }
.cal-wh { display: flex; align-items: center; justify-content: space-between; padding-bottom: .4rem; color: var(--head-txt); font-size: .85rem; }
.cal-wh strong { display: inline-grid; place-items: center; min-width: 1.6rem; height: 1.6rem; border-radius: 999px; color: var(--strong); }
.cal-col.today .cal-wh strong { background: var(--chip-bg); color: var(--chip-fg); padding: 0 .35rem; }
.cal-day { padding: .3rem .1rem .6rem; }
.cal-day h3 { margin: 0 0 .9rem; font-size: 1.15rem; font-weight: 700; color: var(--strong); }
.cal-day-list { display: grid; gap: .55rem; max-width: 44rem; margin-bottom: 1rem; }
.cal-item { padding: .75rem .9rem; border: 1px solid var(--tline); border-left: 4px solid var(--tone); border-radius: 8px; background: var(--tbg); color: var(--strong); }
.cal-item b { display: block; color: var(--tfg2); font-size: .92rem; }
.cal-item small { display: block; margin-top: .25rem; color: var(--tdim); font: .72rem ui-monospace, SFMono-Regular, Menlo, monospace; }
.cal-list-day { margin: 0 0 1.1rem; }
.cal-list-day h4 { margin: 0 0 .45rem; padding-bottom: .35rem; border-bottom: 1px solid var(--line); color: var(--head-txt); font-size: .85rem; font-weight: 700; }
.cal-list-day .cal-item { margin-bottom: .45rem; }
.cal-empty { margin: .4rem 0 1rem; color: var(--mut); }
.cal-btn { padding: .5rem 1rem; border: 1px solid var(--btn-border); border-radius: 8px; background: var(--btn-bg); color: var(--strong); font-weight: 700; }
.cal-btn:hover { background: var(--btn-hover); }
.cal-btn.primary { border-color: var(--btn-primary-border); background: var(--btn-primary-bg); color: #fff; }
.cal-btn.primary:hover { filter: brightness(1.12); background: var(--btn-primary-bg); }
.cal-legend { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem 1.4rem; margin: 0 1.1rem 1.1rem; padding: .8rem 1rem; border: 1px solid var(--legend-border); border-radius: 8px; background: var(--legend-bg); font-size: .85rem; }
.cal-legend strong { font-size: .72rem; letter-spacing: .06em; text-transform: uppercase; color: var(--strong); }
.cal-legend span { display: inline-flex; align-items: center; gap: .45rem; color: var(--head-txt); }
.cal-legend i { width: .8rem; height: .8rem; border-radius: 50%; background: var(--dot); }
/* ---- new ticket dialog (inside the popup) ---- */
.cal-modal { position: fixed; inset: 0; z-index: 50; display: grid; place-items: center; padding: 1rem; background: var(--modal-back); }
.cal-modal[hidden] { display: none; }
.cal-form { width: min(28rem, 100%); max-height: 100%; overflow: auto; padding: 1.3rem; border: 1px solid var(--form-border); border-radius: 12px; background: var(--form-bg); color: var(--strong); font-family: Inter, 'Segoe UI', Roboto, Arial, sans-serif; box-shadow: 0 24px 60px rgb(0 0 0 / .35); }
.cal-form h3 { margin: 0 0 1rem; font-size: 1.1rem; }
.cal-form label { display: grid; gap: .3rem; margin-bottom: .85rem; color: var(--head-txt); font-size: .8rem; font-weight: 700; }
.cal-form input, .cal-form select { height: 2.4rem; padding: 0 .7rem; border: 1px solid var(--form-input-border); border-radius: 6px; background: var(--form-input-bg); color: var(--strong); font-size: .9rem; }
.cal-form input[aria-invalid="true"] { border-color: var(--red); }
.cal-form .err { margin: -.5rem 0 .8rem; color: var(--red); font-size: .75rem; }
.cal-form .err[hidden] { display: none; }
.cal-form-actions { display: flex; justify-content: flex-end; gap: .6rem; margin-top: .4rem; }
@media (max-width: 900px) { .cal-shell { grid-template-columns: 1fr; } .cal-side { display: none; } .cal-main { margin: 0; border-radius: 0; box-shadow: none; } .cal-cell { min-height: 6.5rem; } .cal-dow div { font-size: .75rem; } .cal-week { grid-template-columns: 1fr; } .cal-col { border-right: 0; border-bottom: 1px solid var(--line2); } .cal-menu.months { left: 1rem; } .cal-theme { margin-left: 0; } }
tr.cal-flash td { animation: calFlash 1.6s ease; }
@keyframes calFlash { 0%, 60% { background: #fde68a; } 100% { background: transparent; } }
`;

    function mount(opts) {
        const host = opts.host, doc = host.ownerDocument;
        const restore = window.TicketCalendar.restore || null; window.TicketCalendar.restore = null;
        const today = new Date(); today.setHours(0, 0, 0, 0);
        const todayKey = keyOf(today);
        const all = opts.tickets.map(ticket => {
            const info = opts.info(ticket);
            const tone = info.closed ? 'closed' : (info.date && info.date <= today) ? 'critical' : info.inProgress ? 'progress' : 'open';
            return { ...info, tone, calendar: info.calendar || 'Calendario', ticket };
        });
        const events = all.filter(event => event.date);
        const withoutDate = all.length - events.length;
        const calendars = [...new Set(events.map(event => event.calendar))].sort((a, b) => a.localeCompare(b, 'it'));
        const visible = new Set(restore ? calendars.filter(name => !restore.hidden.includes(name)) : calendars);

        // counters (all the tickets of the popup): open, expiring within 48h, overdue
        const open = all.filter(event => !event.closed);
        const soon = open.filter(event => event.date && event.date >= today && event.date <= addDays(today, 1)).length;
        const late = open.filter(event => event.date && event.date < today).length;

        // start where something can be seen: this month, otherwise the nearest upcoming due date, otherwise the latest one
        let cur = today;
        if (events.length && !events.some(event => event.date.getFullYear() === today.getFullYear() && event.date.getMonth() === today.getMonth())) {
            const upcoming = events.filter(event => event.date >= today).sort((a, b) => a.date - b.date)[0];
            const pick = upcoming ? upcoming.date : events.slice().sort((a, b) => b.date - a.date)[0].date;
            cur = new Date(pick.getFullYear(), pick.getMonth(), pick.getDate());
        }
        const state = { view: 'month', cur, sel: null, open: false, focusCell: false, miniOpen: true, listOpen: true, menu: null, menuYear: cur.getFullYear(), query: '', showClosed: true, onlyCritical: false };
        if (restore) { Object.assign(state, { view: restore.view, cur: dayOf(restore.cur), sel: restore.sel, miniOpen: restore.miniOpen, listOpen: restore.listOpen, query: restore.query, showClosed: restore.showClosed, onlyCritical: restore.onlyCritical }); state.menuYear = state.cur.getFullYear(); }

        let byDay = new Map(), shownCount = 0;
        function index() {
            const text = state.query.trim().toLocaleLowerCase();
            byDay = new Map(); shownCount = 0;
            events.filter(event => visible.has(event.calendar) && (state.showClosed || !event.closed) && (!state.onlyCritical || event.tone === 'critical')
                && (!text || [event.id, event.title, event.meta, event.calendar, event.tag].join(' ').toLocaleLowerCase().includes(text))).forEach(event => {
                    const key = keyOf(event.date);
                    if (!byDay.has(key)) byDay.set(key, []);
                    byDay.get(key).push(event); shownCount++;
                });
            byDay.forEach(list => list.sort((a, b) => Number(a.id) - Number(b.id)));
        }
        index();

        const uid = 'cal' + Math.random().toString(36).slice(2, 7);
        const canCreate = Boolean(opts.create);
        // light / dark theme: the choice is kept for every calendar of the page and in the browser
        let theme = window.TicketCalendar.theme;
        if (!theme) { try { theme = window.localStorage.getItem('ticket-calendar-theme'); } catch (error) { theme = null; } }
        theme = theme === 'light' ? 'light' : 'dark';
        window.TicketCalendar.theme = theme;
        host.innerHTML = `<div class="cal" data-theme="${theme}">
            <div class="cal-bar">
                <button type="button" class="cal-toggle" aria-expanded="false" aria-controls="${uid}">${ICON.calendar}<span>Calendario</span><span class="cal-badge" title="Ticket con scadenza"></span><span class="cal-chev">${ICON.down}</span></button>
                <span class="cal-chip" hidden><span class="cal-chip-text"></span><button type="button" aria-label="Rimuovi il filtro del giorno">×</button></span>
            </div>
            <div class="cal-panel" id="${uid}" role="region" aria-label="Gestione ticket e scadenze" aria-hidden="true">
                <div class="cal-inner"><div class="cal-app">
                    <div class="cal-hd"><div class="cal-brand"><span class="cal-logo">${ICON.logo}</span><h2>Gestione Ticket &amp; Scadenze CDE</h2></div></div>
                    <div class="cal-hd2">
                        <div class="cal-tabs" role="tablist" aria-label="Vista">${[['month', 'Mese'], ['week', 'Settimana'], ['day', 'Giorno'], ['list', 'Elenco']].map(([v, label]) => `<button type="button" role="tab" data-view="${v}">${label}</button>`).join('')}</div>
                        ${canCreate ? `<button type="button" class="cal-new" data-new>${ICON.plus}<span>Nuovo Ticket</span></button>` : ''}
                        <button type="button" class="cal-theme" data-theme-toggle></button>
                    </div>
                    <div class="cal-shell">
                        <aside class="cal-side" aria-label="Calendari">
                            <div class="cal-mini" data-mini></div>
                            <div class="cal-card">
                                <div class="cal-split"><button type="button" data-mini-collapse aria-expanded="true" aria-label="Mostra o nascondi i mini calendari">${ICON.up}</button></div>
                                <div class="cal-links"><button type="button" data-export title="Scarica i ticket mostrati come file .ics">${ICON.calAdd}<span>Aggiungi calendario</span></button></div>
                                <div class="cal-cals" data-cals></div>
                                <div class="cal-stats"><div>Ticket aperti: <b class="n-open">${open.length}</b></div><div>In scadenza (&lt; 48h): <b class="n-soon">${soon}</b></div>${late ? `<div>Scaduti: <b class="n-late">${late}</b></div>` : ''}</div>
                            </div>
                        </aside>
                        <div class="cal-main">
                            <div class="cal-top">
                                <button type="button" class="cal-out" data-today>${ICON.calendar}<span>Oggi</span></button>
                                <button type="button" class="cal-out sq" data-nav="-1" aria-label="Precedente">${ICON.up}</button>
                                <button type="button" class="cal-out sq" data-nav="1" aria-label="Successivo">${ICON.down}</button>
                                <button type="button" class="cal-out cal-month" data-month aria-haspopup="true" aria-expanded="false"><span><span data-month-label></span><span class="cal-year" data-year-label></span></span>${ICON.down}</button>
                                <span class="cal-spacer"></span>
                                <label class="cal-search">${ICON.search}<input type="search" data-q placeholder="Cerca ticket #ID, titolo, autore..." aria-label="Cerca ticket" autocomplete="off"></label>
                                <button type="button" class="cal-out sq" data-filters aria-haspopup="true" aria-expanded="false" aria-label="Filtri" title="Filtri">${ICON.sliders}</button>
                                <div class="cal-menu months" data-menu-months hidden></div>
                                <div class="cal-menu filters" data-menu-filters hidden>
                                    <label class="cal-check"><input type="checkbox" data-flt="closed" checked><span>Mostra i ticket chiusi</span></label>
                                    <label class="cal-check"><input type="checkbox" data-flt="critical"><span>Solo ticket critici</span></label>
                                </div>
                            </div>
                            <div class="cal-stage" data-stage aria-live="polite"></div>
                            <div class="cal-legend"><strong>Legenda priorità ticket:</strong>${TONES.map(tone => `<span class="tone-${tone}"><i></i>${TONE_LABEL[tone]}</span>`).join('')}${withoutDate ? `<span>${withoutDate} senza scadenza non compaiono</span>` : ''}</div>
                        </div>
                    </div>
                </div></div>
            </div>
            <div class="cal-modal" data-modal hidden></div>
        </div>`;
        const $ = selector => host.querySelector(selector);
        const toggle = $('.cal-toggle'), panel = $('.cal-panel'), stage = $('[data-stage]'), mini = $('[data-mini]'), cals = $('[data-cals]'), chip = $('.cal-chip'), badge = $('.cal-badge'),
            monthBtn = $('[data-month]'), menuMonths = $('[data-menu-months]'), menuFilters = $('[data-menu-filters]'), filterBtn = $('[data-filters]'), modal = $('[data-modal]');
        panel.inert = true;
        $('[data-q]').value = state.query;
        $('[data-flt="closed"]').checked = state.showClosed; $('[data-flt="critical"]').checked = state.onlyCritical;

        const longDay = d => cap(fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }, d));
        const tagOf = event => event.tone === 'critical' ? { text: 'Critico', crit: true } : event.tone === 'closed' ? { text: `#${event.id}`, mono: true } : event.tag ? { text: event.tag } : null;
        const subOf = event => `#${event.id}${event.meta ? ' • ' + event.meta : ''}`;
        const evHtml = (event, compact) => `<button type="button" class="cal-ev tone-${event.tone}${event.closed ? ' closed' : ''}${compact ? ' compact' : ''}" data-id="${esc(event.id)}" title="${esc(`#${event.id} ${event.title} · ${event.meta}`)}"><span class="t">${esc(event.title)}</span>${compact ? '' : `<span class="s">${esc(subOf(event))}</span>`}</button>`;
        const itemHtml = event => `<button type="button" class="cal-item tone-${event.tone}${event.closed ? ' closed' : ''}" data-id="${esc(event.id)}"><b>${esc(event.title)}</b><small>${esc(subOf(event))}</small></button>`;
        const worst = list => TONES.find(tone => list.some(event => event.tone === tone));

        // ---------- mini calendars ----------
        function miniMonth(first, head) {
            const label = cap(fmt({ month: 'long', year: 'numeric' }, first));
            const start = startOfWeek(first), last = new Date(first.getFullYear(), first.getMonth() + 1, 0);
            const weeks = Math.ceil((((last - start) / 864e5) + 1) / 7);
            let days = '';
            for (let i = 0; i < weeks * 7; i++) {
                const d = addDays(start, i), key = keyOf(d), list = byDay.get(key) || [], tone = list.length ? worst(list) : null;
                days += `<button type="button" class="cal-md${d.getMonth() !== first.getMonth() ? ' other' : ''}${key === todayKey ? ' today' : ''}${key === state.sel ? ' sel' : ''}${tone === 'critical' ? ' crit' : ''}" data-mini-day="${key}" aria-label="${esc(longDay(d))}${list.length ? `, ${list.length} ticket` : ''}">${d.getDate()}${tone ? `<i class="dot tone-${tone}" style="background:var(--tone)"></i>` : ''}</button>`;
            }
            const title = head
                ? `<div class="cal-mini-head"><button type="button" class="cal-mini-title" data-mini-go="${keyOf(first)}">${esc(label)}${ICON.down}</button><button type="button" class="cal-ic" data-nav="-1" aria-label="Precedente">${ICON.up}</button><button type="button" class="cal-ic" data-nav="1" aria-label="Successivo">${ICON.down}</button></div>`
                : `<div class="cal-mini-name">${esc(label)}</div>`;
            return `${title}<div class="cal-mini-grid">${DOW_MINI.map(l => `<span>${l}</span>`).join('')}${days}</div>`;
        }
        function renderMini() {
            const y = state.cur.getFullYear(), m = state.cur.getMonth();
            mini.hidden = !state.miniOpen;
            mini.innerHTML = state.miniOpen ? miniMonth(new Date(y, m, 1), true) + miniMonth(new Date(y, m + 1, 1), false) : '';
            $('[data-mini-collapse]').setAttribute('aria-expanded', String(state.miniOpen));
        }

        // ---------- "I miei calendari" ----------
        function renderCals() {
            const allOn = calendars.length && calendars.every(name => visible.has(name)), some = calendars.some(name => visible.has(name));
            cals.innerHTML = `<div class="cal-group"><button type="button" class="cal-chevron" data-list aria-expanded="${state.listOpen}" aria-label="Mostra o nascondi i calendari">${ICON.down}</button><label class="cal-check"><input type="checkbox" data-all${allOn ? ' checked' : ''}><span>I miei calendari</span></label></div>`
                + `<ul class="cal-list"${state.listOpen ? '' : ' hidden'}>${calendars.map((name, i) => `<li><label class="cal-check" title="${esc(name)}"><input type="checkbox" data-cal="${i}"${visible.has(name) ? ' checked' : ''}><span>${esc(name)}</span></label></li>`).join('')}</ul>`
                + (calendars.length ? '<button type="button" class="cal-all" data-show-all>Mostra tutto</button>' : '');
            const parent = cals.querySelector('[data-all]'); if (parent) parent.indeterminate = some && !allOn;
        }

        // ---------- month picker ----------
        function renderMenus() {
            menuMonths.hidden = state.menu !== 'months'; menuFilters.hidden = state.menu !== 'filters';
            monthBtn.setAttribute('aria-expanded', String(state.menu === 'months')); filterBtn.setAttribute('aria-expanded', String(state.menu === 'filters'));
            if (state.menu === 'months') {
                menuMonths.innerHTML = `<div class="cal-menu-year"><button type="button" data-year="-1" aria-label="Anno precedente">‹</button><span>${state.menuYear}</span><button type="button" data-year="1" aria-label="Anno successivo">›</button></div>`
                    + `<div class="cal-menu-grid">${Array.from({ length: 12 }, (_, m) => `<button type="button" data-pick-month="${m}"${m === state.cur.getMonth() && state.menuYear === state.cur.getFullYear() ? ' aria-current="true"' : ''}>${cap(fmt({ month: 'short' }, new Date(2026, m, 1)))}</button>`).join('')}</div>`;
            }
        }

        // ---------- stage ----------
        function renderMonth() {
            const c = state.cur, start = startOfWeek(new Date(c.getFullYear(), c.getMonth(), 1)), curKey = keyOf(c), weekday = (c.getDay() + 6) % 7;
            let cells = '';
            for (let i = 0; i < 42; i++) {
                const d = addDays(start, i), key = keyOf(d), list = byDay.get(key) || [], tag = list.length ? tagOf(list[0]) : null;
                cells += `<div class="cal-cell${d.getMonth() !== c.getMonth() ? ' other' : ''}${key === todayKey ? ' today' : ''}${key === state.sel ? ' sel' : ''}" role="gridcell" data-date="${key}" tabindex="${key === curKey ? 0 : -1}" aria-selected="${key === state.sel}" aria-label="${esc(longDay(d))}, ${list.length} ticket">`
                    + `<div class="cal-ch"><span class="cal-dn">${d.getDate()}</span>${tag ? `<span class="cal-tag tone-${list[0].tone}${tag.crit ? ' crit' : ''}${tag.mono ? ' mono' : ''}">${esc(tag.text)}</span>` : ''}</div>`
                    + (list.length ? evHtml(list[0], false) : '') + list.slice(1, 3).map(event => evHtml(event, true)).join('')
                    + (list.length > 3 ? `<button type="button" class="cal-more" data-day="${key}">+${list.length - 3} altri</button>` : '') + '</div>';
            }
            return `<div class="cal-frame"><div class="cal-dow" aria-hidden="true">${DOW_FULL.map((name, i) => `<div${i === weekday ? ' class="on"' : ''}>${name}</div>`).join('')}</div><div class="cal-grid" role="grid" aria-label="${esc(cap(fmt({ month: 'long', year: 'numeric' }, c)))}">${cells}</div></div>`;
        }
        function renderWeek() {
            const start = startOfWeek(state.cur);
            let cols = '';
            for (let i = 0; i < 7; i++) {
                const d = addDays(start, i), key = keyOf(d), list = byDay.get(key) || [];
                cols += `<div class="cal-col${key === todayKey ? ' today' : ''}${key === state.sel ? ' sel' : ''}" data-date="${key}"><div class="cal-wh"><span>${DOW_SHORT[i]}</span><strong>${d.getDate()}</strong></div>${list.map(event => evHtml(event, false)).join('')}</div>`;
            }
            return `<div class="cal-frame"><div class="cal-week">${cols}</div></div>`;
        }
        function renderDay() {
            const key = keyOf(state.cur), list = byDay.get(key) || [];
            return `<div class="cal-day"><h3>${esc(longDay(state.cur))}</h3><div class="cal-day-list">${list.length ? list.map(itemHtml).join('') : '<p class="cal-empty">Nessun ticket con scadenza in questo giorno.</p>'}</div>`
                + `<button type="button" class="cal-btn primary" data-filter-day="${key}">${state.sel === key ? 'Rimuovi il filtro dalla tabella' : 'Filtra la tabella su questo giorno'}</button></div>`;
        }
        function renderList() {
            const y = state.cur.getFullYear(), m = state.cur.getMonth();
            const keys = [...byDay.keys()].filter(key => { const d = dayOf(key); return d.getFullYear() === y && d.getMonth() === m; }).sort();
            return keys.length ? `<div class="cal-day">${keys.map(key => `<div class="cal-list-day"><h4>${esc(longDay(dayOf(key)))}</h4>${byDay.get(key).map(itemHtml).join('')}</div>`).join('')}</div>`
                : `<div class="cal-day"><p class="cal-empty">Nessun ticket con scadenza in ${esc(cap(fmt({ month: 'long', year: 'numeric' }, state.cur)))}.</p></div>`;
        }
        function renderStage() {
            stage.innerHTML = { month: renderMonth, week: renderWeek, day: renderDay, list: renderList }[state.view]();
            if (state.focusCell) { state.focusCell = false; const cell = stage.querySelector(`.cal-cell[data-date="${keyOf(state.cur)}"]`); if (cell) cell.focus(); }
        }
        function render() {
            $('[data-month-label]').textContent = cap(fmt({ month: 'long' }, state.cur));
            $('[data-year-label]').textContent = ` ${state.cur.getFullYear()}`;
            host.querySelectorAll('[data-view]').forEach(button => button.setAttribute('aria-selected', String(button.dataset.view === state.view)));
            badge.textContent = shownCount;
            renderMini(); renderCals(); renderMenus(); renderStage();
        }
        function setDay(key, silent) {
            state.sel = key || null;
            chip.hidden = !state.sel;
            if (state.sel) $('.cal-chip-text').textContent = `Giorno: ${fmt({ day: 'numeric', month: 'short', year: 'numeric' }, dayOf(state.sel))}`;
            if (!silent) opts.onDay(state.sel);
            render();
        }
        function shift(direction) {
            const c = state.cur;
            if (state.view === 'week') state.cur = addDays(c, 7 * direction);
            else if (state.view === 'day') state.cur = addDays(c, direction);
            else { const last = new Date(c.getFullYear(), c.getMonth() + direction + 1, 0).getDate(); state.cur = new Date(c.getFullYear(), c.getMonth() + direction, Math.min(c.getDate(), last)); }
            render();
        }
        function setOpen(openNow) {
            state.open = openNow;
            toggle.setAttribute('aria-expanded', String(openNow));
            panel.classList.toggle('open', openNow);
            panel.setAttribute('aria-hidden', String(!openNow));
            panel.inert = !openNow;
            if (openNow) render();
        }
        function applyTheme() {
            $('.cal').dataset.theme = theme;
            const button = $('[data-theme-toggle]'), toLight = theme === 'dark';
            button.innerHTML = `${toLight ? ICON.sun : ICON.moon}<span>${toLight ? 'Tema chiaro' : 'Tema scuro'}</span>`;
            button.setAttribute('aria-label', toLight ? 'Passa al tema chiaro' : 'Passa al tema scuro');
            button.title = toLight ? 'Passa al tema chiaro' : 'Passa al tema scuro';
        }
        function getState() { return { open: state.open, view: state.view, cur: keyOf(state.cur), sel: state.sel, miniOpen: state.miniOpen, listOpen: state.listOpen, query: state.query, showClosed: state.showClosed, onlyCritical: state.onlyCritical, hidden: calendars.filter(name => !visible.has(name)) }; }

        // ---------- .ics export ----------
        function exportIcs() {
            const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
            const text = value => String(value == null ? '' : value).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
            const compact = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
            const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ticket selezionati//IT', 'CALSCALE:GREGORIAN'];
            events.filter(event => visible.has(event.calendar)).forEach(event => {
                lines.push('BEGIN:VEVENT', `UID:ticket-${event.id}@ticket-selezionati`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${compact(event.date)}`, `DTEND;VALUE=DATE:${compact(addDays(event.date, 1))}`,
                    `SUMMARY:${text(`#${event.id} ${event.title}`)}`, `DESCRIPTION:${text(`${event.calendar} · ${event.meta}`)}`, 'END:VEVENT');
            });
            lines.push('END:VCALENDAR');
            const link = doc.createElement('a');
            link.href = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })); link.download = 'ticket-calendario.ics';
            doc.body.appendChild(link); link.click(); link.remove();
            setTimeout(() => URL.revokeObjectURL(link.href), 1000);
        }

        // ---------- "+ Nuovo Ticket" ----------
        function openForm() {
            const c = opts.create, people = [...new Set(c.people || [])];
            const dueDefault = state.sel || todayKey;
            modal.innerHTML = `<form class="cal-form" role="dialog" aria-modal="true" aria-labelledby="${uid}t" novalidate><h3 id="${uid}t">Nuovo ticket</h3>
                <label>Titolo<input name="title" type="text" maxlength="80" autocomplete="off"></label><p class="err" data-err-title hidden>Inserisci un titolo.</p>
                <label>Attività<select name="activity">${c.activities.map(name => `<option${name === c.defaultActivity ? ' selected' : ''}>${esc(name)}</option>`).join('')}</select></label>
                <label>Scadenza<input name="due" type="date" value="${dueDefault}"></label><p class="err" data-err-due hidden>Scegli una data di scadenza.</p>
                <label>Assegnatario<input name="assignee" type="text" list="${uid}p" maxlength="60" autocomplete="off" placeholder="Non assegnato"><datalist id="${uid}p">${people.map(name => `<option value="${esc(name)}">`).join('')}</datalist></label>
                <label>Priorità<select name="priority"><option value="LOW">Bassa</option><option value="MEDIUM" selected>Media</option><option value="HIGH">Alta</option></select></label>
                <div class="cal-form-actions"><button type="button" class="cal-btn" data-cancel>Annulla</button><button type="submit" class="cal-btn primary">Crea ticket</button></div></form>`;
            modal.hidden = false;
            const form = modal.querySelector('form');
            form.elements.title.focus();
            form.addEventListener('submit', event => {
                event.preventDefault();
                const values = { title: form.elements.title.value.trim(), activity: form.elements.activity.value, due: form.elements.due.value, assignee: form.elements.assignee.value.trim(), priority: form.elements.priority.value };
                const badTitle = !values.title, badDue = !/^\d{4}-\d{2}-\d{2}$/.test(values.due);
                form.querySelector('[data-err-title]').hidden = !badTitle; form.elements.title.setAttribute('aria-invalid', String(badTitle));
                form.querySelector('[data-err-due]').hidden = !badDue; form.elements.due.setAttribute('aria-invalid', String(badDue));
                if (badTitle || badDue) { (badTitle ? form.elements.title : form.elements.due).focus(); return; }
                const ticket = opts.create.make(values);
                if (!ticket) return;
                modal.hidden = true;
                const snapshot = getState(); snapshot.cur = values.due; snapshot.sel = null; snapshot.open = true;
                if (opts.onCreated) opts.onCreated(ticket, snapshot);
            });
            form.querySelector('[data-cancel]').addEventListener('click', closeForm);
        }
        function closeForm() { modal.hidden = true; modal.innerHTML = ''; const button = $('[data-new]'); if (button) button.focus(); }
        modal.addEventListener('click', event => { if (event.target === modal) closeForm(); });
        modal.addEventListener('keydown', event => { if (event.key === 'Escape') { event.stopPropagation(); closeForm(); } });

        host.addEventListener('click', event => {
            const target = event.target;
            if (state.menu && !target.closest('[data-menu-months], [data-menu-filters], [data-month], [data-filters]')) { state.menu = null; renderMenus(); }
            if (target.closest('.cal-toggle')) { setOpen(!state.open); return; }
            if (target.closest('.cal-chip button')) { setDay(null); return; }
            const view = target.closest('[data-view]'); if (view) { state.view = view.dataset.view; render(); return; }
            if (target.closest('[data-new]')) { openForm(); return; }
            if (target.closest('[data-theme-toggle]')) {
                theme = theme === 'dark' ? 'light' : 'dark';
                window.TicketCalendar.theme = theme;
                try { window.localStorage.setItem('ticket-calendar-theme', theme); } catch (error) { /* the choice is kept for this page only */ }
                applyTheme();
                return;
            }
            if (target.closest('[data-today]')) { state.cur = today; render(); return; }
            const nav = target.closest('[data-nav]'); if (nav) { shift(Number(nav.dataset.nav)); return; }
            if (target.closest('[data-month]')) { state.menu = state.menu === 'months' ? null : 'months'; state.menuYear = state.cur.getFullYear(); renderMenus(); return; }
            if (target.closest('[data-filters]')) { state.menu = state.menu === 'filters' ? null : 'filters'; renderMenus(); return; }
            const year = target.closest('[data-year]'); if (year) { state.menuYear += Number(year.dataset.year); renderMenus(); return; }
            const pick = target.closest('[data-pick-month]'); if (pick) { state.cur = new Date(state.menuYear, Number(pick.dataset.pickMonth), 1); state.menu = null; render(); return; }
            if (target.closest('[data-export]')) { exportIcs(); return; }
            if (target.closest('[data-mini-collapse]')) { state.miniOpen = !state.miniOpen; renderMini(); return; }
            const miniGo = target.closest('[data-mini-go]'); if (miniGo) { state.cur = dayOf(miniGo.dataset.miniGo); render(); return; }
            const miniDay = target.closest('[data-mini-day]'); if (miniDay) { const key = miniDay.dataset.miniDay; state.cur = dayOf(key); setDay(state.sel === key ? null : key); return; }
            if (target.closest('[data-list]')) { state.listOpen = !state.listOpen; renderCals(); return; }
            if (target.closest('[data-show-all]')) { calendars.forEach(name => visible.add(name)); index(); render(); return; }
            const filterDay = target.closest('[data-filter-day]'); if (filterDay) { setDay(state.sel === filterDay.dataset.filterDay ? null : filterDay.dataset.filterDay); return; }
            const more = target.closest('.cal-more'); if (more) { state.cur = dayOf(more.dataset.day); state.view = 'day'; render(); return; }
            const item = target.closest('.cal-ev, .cal-item');
            if (item) {
                const found = events.find(e => String(e.id) === item.dataset.id);
                if (found) { state.cur = new Date(found.date.getFullYear(), found.date.getMonth(), found.date.getDate()); setDay(keyOf(found.date)); if (opts.onPick) opts.onPick(found.id); }
                return;
            }
            const cell = target.closest('.cal-cell, .cal-col');
            if (cell) { const key = cell.dataset.date; state.cur = dayOf(key); setDay(state.sel === key ? null : key); }
        });
        host.addEventListener('change', event => {
            const box = event.target;
            if (box.matches('[data-all]')) { calendars.forEach(name => box.checked ? visible.add(name) : visible.delete(name)); index(); render(); }
            else if (box.matches('[data-cal]')) { const name = calendars[Number(box.dataset.cal)]; box.checked ? visible.add(name) : visible.delete(name); index(); render(); }
            else if (box.matches('[data-flt="closed"]')) { state.showClosed = box.checked; index(); render(); }
            else if (box.matches('[data-flt="critical"]')) { state.onlyCritical = box.checked; index(); render(); }
        });
        host.addEventListener('input', event => { if (event.target.matches('[data-q]')) { state.query = event.target.value; index(); render(); } });
        host.addEventListener('dblclick', event => {
            const cell = event.target.closest('.cal-cell');
            if (cell && !event.target.closest('.cal-ev')) { state.cur = dayOf(cell.dataset.date); state.view = 'day'; render(); }
        });
        host.addEventListener('keydown', event => {
            const cell = event.target.closest('.cal-cell');
            if (event.key === 'Escape' && state.open && !event.defaultPrevented) {
                if (state.menu) { const back = state.menu === 'months' ? monthBtn : filterBtn; state.menu = null; renderMenus(); back.focus(); }
                else if (state.sel) { state.focusCell = !!cell; setDay(null); }
                else { setOpen(false); toggle.focus(); }
                return;
            }
            if (!cell) return;
            const moves = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
            if (event.key in moves) { event.preventDefault(); state.cur = addDays(dayOf(cell.dataset.date), moves[event.key]); state.focusCell = true; render(); }
            else if (event.key === 'PageUp' || event.key === 'PageDown') { event.preventDefault(); state.cur = dayOf(cell.dataset.date); state.focusCell = true; shift(event.key === 'PageDown' ? 1 : -1); }
            else if (event.key === 'Home' || event.key === 'End') { event.preventDefault(); state.cur = addDays(startOfWeek(dayOf(cell.dataset.date)), event.key === 'Home' ? 0 : 6); state.focusCell = true; render(); }
            else if ((event.key === 'Enter' || event.key === ' ') && event.target === cell) { event.preventDefault(); const key = cell.dataset.date; state.cur = dayOf(key); state.focusCell = true; setDay(state.sel === key ? null : key); }
        });

        badge.textContent = shownCount;
        applyTheme();
        if (restore && restore.open) { panel.classList.add('still'); setOpen(true); requestAnimationFrame(() => panel.classList.remove('still')); }
        return { setDay: key => setDay(key, true), getState };
    }

    window.TicketCalendar = { css, mount, restore: null, theme: null };
})();
