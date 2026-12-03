// Italian display labels. The codes (NEW, HIGH, ...) stay as they are in the data and in the filters;
// only what the user reads is translated.
window.STATUS_LABELS = {
  'NEW': 'Nuovo', 'IN PROGRESS': 'In corso', 'CLOSED': 'Chiuso', 'SUSPENDED': 'Sospeso',
  'ACTIVE': 'Attivo', 'INACTIVE': 'Inattivo', 'DELETED': 'Rimosso', 'ADDED': 'Aggiunto', 'DEACTIVATED': 'Disattivato',
  'NOT STARTED': 'Non iniziato', 'COMPLETED': 'Completato', 'SAVED': 'Salvato'
};
window.statusLabel = v => window.STATUS_LABELS[String(v == null ? '' : v).toUpperCase()] || (v == null ? '' : v);
window.PRIORITY_LABELS = { LOW: 'Bassa', MEDIUM: 'Media', HIGH: 'Alta' };
window.priorityLabel = v => window.PRIORITY_LABELS[String(v == null ? '' : v).toUpperCase()] || (v == null ? '' : v);
window.itDate = txt => String(txt == null ? '' : txt).replace(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/g,
  m => ({ January: 'gennaio', February: 'febbraio', March: 'marzo', April: 'aprile', May: 'maggio', June: 'giugno', July: 'luglio', August: 'agosto', September: 'settembre', October: 'ottobre', November: 'novembre', December: 'dicembre' })[m]);
window.PLANNING_LABELS = { AUTOMATIC: 'Automatica', MANUAL: 'Manuale' };

let isStackMode = true;
let isSidebarCollapsed = false;

// Active single column filter selections
const activeColumnFilters = {
  title: '',
  category: '',
  author: '',
  status: '',
  priority: '',
};

// Sidebar collapse / expand toggle function
function toggleSidebarCollapse() {
  const sidebar = document.getElementById('sidebar');
  const icon = document.getElementById('sidebarCollapseIcon');
  const btn = document.getElementById('sidebarCollapseBtn');
  isSidebarCollapsed = !isSidebarCollapsed;

  if (isSidebarCollapsed) {
    sidebar.classList.remove('w-64');
    sidebar.classList.add('w-16', 'collapsed');
    icon.classList.add('rotate-180');
    btn.setAttribute('title', 'Espandi barra laterale');

  } else {
    sidebar.classList.remove('w-16', 'collapsed');
    sidebar.classList.add('w-64');
    icon.classList.remove('rotate-180');
    btn.setAttribute('title', 'Comprimi barra laterale');

  }
}

// Main 2-Tab Switcher
function switchView(targetPanelId) {
  const tabs = { 'panel-manuals': 'tab-btn-manuals', 'panel-items': 'tab-btn-items', 'panel-voce': 'tab-btn-voce', 'panel-tickets': 'tab-btn-tickets' };
  if (!tabs[targetPanelId]) targetPanelId = 'panel-items';
  // the Voce tab exists only while a Voce is open; the ticket tab exists only while tickets are open
  if (targetPanelId === 'panel-voce' && !window.voceTabVisible) targetPanelId = 'panel-items';
  const ON = "pb-3 border-b-2 border-teal-600 text-teal-700 flex items-center gap-2 font-bold cursor-pointer";
  const OFF = "pb-3 border-b-2 border-transparent text-slate-500 hover:text-slate-800 flex items-center gap-2 cursor-pointer";
  Object.keys(tabs).forEach(id => {
    const panel = document.getElementById(id), btn = document.getElementById(tabs[id]);
    const gone = (id === 'panel-tickets' && !window.ticketsTabVisible) || (id === 'panel-voce' && !window.voceTabVisible);
    if (panel) panel.classList.toggle('hidden', id !== targetPanelId);
    if (btn) btn.className = (id === targetPanelId ? ON : OFF) + (gone ? ' hidden' : '');
  });
  // step numbers: Manuali 1, Voci 2, [Voce 3], Ticket 3 (or 4 when a Voce tab is open)
  const tn = document.getElementById('tabTicketsNum'); if (tn) tn.textContent = window.voceTabVisible ? '4' : '3';
  // Sidebar: "Tickets" is active only on the Tickets panel, "Manuals" on the others
  const base = 'nav-item flex items-center gap-3 px-3 py-2.5 rounded-lg ';
  const on = 'active text-white font-semibold', off = 'text-teal-100';   // hover / focus / active colours live in the #sidebar CSS
  const nm = document.getElementById('navManuals'), nt = document.getElementById('navTickets');
  if (nm) nm.className = base + (targetPanelId === 'panel-tickets' ? off : on);
  if (nt) nt.className = base + (targetPanelId === 'panel-tickets' ? on : off);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Thumbs up / down toggle
let currentThumb = null;
function toggleResultThumb(type) {
  const upBtn = document.getElementById('thumbUpBtn');
  const downBtn = document.getElementById('thumbDownBtn');
  const label = document.getElementById('resultStatusLabel');

  if (currentThumb === type) {
    currentThumb = null;
    upBtn.className = "p-2 rounded-lg text-green-700 bg-green-50 hover:bg-green-100 transition border border-green-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1";
    downBtn.className = "p-2 rounded-lg text-rose-700 bg-rose-50 hover:bg-rose-100 transition border border-rose-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-1";
    label.innerText = "Nessun esito selezionato";
    label.className = "text-xs font-semibold text-slate-500 italic";
    label.dataset.result = '';
    return;
  }

  currentThumb = type;
  if (type === 'up') {
    upBtn.className = "p-2 rounded-lg text-white bg-green-600 border border-green-700 shadow-xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1";
    downBtn.className = "p-2 rounded-lg text-rose-700 bg-rose-50 hover:bg-rose-100 transition border border-rose-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-1";
    label.innerText = "Esito Positivo (Approvato)";
    label.className = "text-xs font-bold text-teal-700";
  } else {
    downBtn.className = "p-2 rounded-lg text-white bg-rose-600 border border-rose-700 shadow-xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-1";
    upBtn.className = "p-2 rounded-lg text-green-700 bg-green-50 hover:bg-green-100 transition border border-green-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1";
    label.innerText = "Esito Negativo (Anomalia)";
    label.className = "text-xs font-bold text-rose-700";
  }
  label.dataset.result = type;
}

window.setExecutionResult = function (type) {
  const upBtn = document.getElementById('thumbUpBtn');
  const downBtn = document.getElementById('thumbDownBtn');
  const label = document.getElementById('resultStatusLabel');
  if (!upBtn || !downBtn || !label) return;
  currentThumb = type;
  upBtn.className = type === 'up'
    ? "p-2 rounded-lg text-white bg-green-600 border border-green-700 shadow-xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1"
    : "p-2 rounded-lg text-green-700 bg-green-50 hover:bg-green-100 transition border border-green-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1";
  downBtn.className = type === 'down'
    ? "p-2 rounded-lg text-white bg-rose-600 border border-rose-700 shadow-xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-1"
    : "p-2 rounded-lg text-rose-700 bg-rose-50 hover:bg-rose-100 transition border border-rose-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-1";
  label.dataset.result = type || '';
  label.innerText = type === 'up' ? "Esito Positivo (Approvato)" : type === 'down' ? "Esito Negativo (Anomalia)" : "Nessun esito selezionato";
  label.className = type === 'up' ? "text-xs font-bold text-teal-700" : type === 'down' ? "text-xs font-bold text-rose-700" : "text-xs font-semibold text-slate-500 italic";
};


// ========================================================
// Manuals Search and Filter Implementation
// ========================================================
const colFilterMenus = [
  'menu-filter-title',
  'menu-filter-author',
  'menu-filter-category',
  'menu-filter-status'
];

function toggleColFilterMenu(menuId, event) {
  if (event) event.stopPropagation();
  colFilterMenus.forEach(id => {
    const m = document.getElementById(id);
    if (id === menuId) {
      m.classList.toggle('hidden');
    } else if (m) {
      m.classList.add('hidden');
    }
  });
}

function closeAllColFilterMenus() {
  colFilterMenus.forEach(id => {
    const m = document.getElementById(id);
    if (m) m.classList.add('hidden');
  });
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('[id^="col-filter-wrapper-"]') && !e.target.closest('#filterDropdownContainer') && !e.target.closest('#filterDropdownContainerer')) {
    closeAllColFilterMenus();
  }
});

function applySingleColFilter(colKey, value) {
  activeColumnFilters[colKey] = value.toUpperCase();
  closeAllColFilterMenus();
  applyAllFilters();
}

function clearColFilter(colKey) {
  activeColumnFilters[colKey] = '';
  const radios = document.querySelectorAll(`input[name="filter-${colKey}-radio"]`);
  radios.forEach(r => {
    if (r.value === '') r.checked = true;
  });
  closeAllColFilterMenus();
  applyAllFilters();
}

// Keep Manuals in ascending ID order.
function sortManualRowsById() {
  const container = document.getElementById('manualsRowsContainer');
  if (!container) return;
  const rows = Array.from(container.querySelectorAll('.manual-row'));

  rows.sort((a, b) => {
    const idA = Number(a.dataset.id);
    const idB = Number(b.dataset.id);
    return (Number.isFinite(idA) ? idA : Infinity) - (Number.isFinite(idB) ? idB : Infinity);
  });

  rows.forEach(r => container.appendChild(r));
}

function applyAllFilters() {
  const rows = document.querySelectorAll('.manual-row');
  const totalCount = rows.length;
  const countIndicator = document.getElementById('manualsCountIndicator');
  const noResults = document.getElementById('manualsNoResults');
  const clearAllBtn = document.getElementById('clearAllColumnFiltersBtn');

  const globalSearchVal = (document.getElementById('manualsSearchInput')?.value || '').trim().toLowerCase();
  const currentGlobalFilter = document.getElementById('manualsFilterSelect')?.value || 'ALL';

  let anyColActive = false;
  Object.keys(activeColumnFilters).forEach(col => {
    const isActive = !!activeColumnFilters[col];
    if (isActive) anyColActive = true;
    const dot = document.getElementById(`badge-dot-${col}`);
    if (dot) dot.classList.toggle('hidden', !isActive);
  });

  if (clearAllBtn) {
    clearAllBtn.classList.toggle('hidden', !anyColActive && currentGlobalFilter === 'ALL' && !globalSearchVal);
    clearAllBtn.classList.toggle('inline-flex', anyColActive || currentGlobalFilter !== 'ALL' || !!globalSearchVal);
  }

  let visibleCount = 0;

  // Preset (DEFAULT): base filters; an explicit column filter on the same column overrides it
  const P = window.presetFilters || {};
  const colOf = { tier: 'deadline' };
  const inP = (k, v, exceptColumn) => {
    const column = colOf[k] || k;
    if (column !== exceptColumn && activeColumnFilters[column]) return true;
    const arr = P[k];
    return !arr || !arr.length || (Array.isArray(v) ? v.some(value => arr.includes(value)) : arr.includes(v));
  };

  rows.forEach(row => {
    const title = (row.dataset.title || '').toUpperCase();
    const desc = (row.dataset.desc || '').toUpperCase();
    const author = (row.dataset.author || '').toUpperCase();
    const categories = (row.dataset.categories !== undefined ? row.dataset.categories : row.dataset.category || '').split(',').map(value => window.manualCategoryCode(value.trim())).filter(Boolean);
    const category = categories.join(', ');
    const rowId = (row.dataset.id || '').toUpperCase();
    const status = (row.dataset.status || '').toUpperCase();
    const priority = (row.dataset.priority || '').toUpperCase();
    const teams = (row.dataset.team || '').split('|').map(value => value.trim().toUpperCase()).filter(Boolean);
    const deadline = (row.dataset.deadline || '').toUpperCase();
    const deadlineTier = (row.dataset.deadlineTier || '').toUpperCase();
    const fullText = (row.innerText || '').toLowerCase();

    const matchesGlobalSearch = !globalSearchVal ||
      [title, desc, author, category, status, priority, deadline, rowId].some(v => v.toLowerCase().includes(globalSearchVal)) ||
      fullText.includes(globalSearchVal);

    const mTitle = !activeColumnFilters.title || title.includes(activeColumnFilters.title);
    const mAuthor = (!activeColumnFilters.author || author.includes(activeColumnFilters.author)) && inP('author', author);
    const mCategory = (!activeColumnFilters.category || categories.includes(activeColumnFilters.category)) && inP('category', categories);
    const mPriority = (!activeColumnFilters.priority || priority.includes(activeColumnFilters.priority)) && inP('priority', priority);
    const mTeam = inP('team', teams);
    const mDeadline = (!activeColumnFilters.deadline || deadline.includes(activeColumnFilters.deadline)) && inP('tier', deadlineTier);
    const mStatus = (!activeColumnFilters.status || status.includes(activeColumnFilters.status)) && inP('status', status);

    // "passNs" = passes everything except Stato: used by the KPI cards for their counts
    const passNs = matchesGlobalSearch && mTitle && mAuthor && mCategory && mPriority && mTeam && mDeadline;
    row.dataset.passNs = passNs ? '1' : '0';
    row.dataset.passAuthor = (matchesGlobalSearch && mTitle && (!activeColumnFilters.category || categories.includes(activeColumnFilters.category)) &&
      inP('category', categories, 'category') && (!activeColumnFilters.priority || priority.includes(activeColumnFilters.priority)) &&
      inP('priority', priority, 'priority') && mTeam && mDeadline && mStatus) ? '1' : '0';
    row.dataset.passCategory = (matchesGlobalSearch && mTitle && (!activeColumnFilters.author || author.includes(activeColumnFilters.author)) &&
      inP('author', author, 'author') && (!activeColumnFilters.priority || priority.includes(activeColumnFilters.priority)) &&
      inP('priority', priority, 'priority') && mTeam && mDeadline && mStatus) ? '1' : '0';
    row.dataset.passPriority = (matchesGlobalSearch && mTitle && (!activeColumnFilters.author || author.includes(activeColumnFilters.author)) &&
      inP('author', author, 'author') && (!activeColumnFilters.category || categories.includes(activeColumnFilters.category)) &&
      inP('category', categories, 'category') && mTeam && mDeadline && mStatus) ? '1' : '0';

    if (passNs && mStatus) {
      row.classList.remove('hidden');
      visibleCount++;
    } else {
      row.classList.add('hidden');
    }
  });

  // Update counter badge
  // if (countIndicator) {
  //   countIndicator.innerText = `Mostrati ${visibleCount} di ${totalCount} manuali`;
  //   if (visibleCount === 0) {
  //     countIndicator.classList.add('bg-rose-50', 'text-rose-700', 'border-rose-200');
  //     countIndicator.classList.remove('bg-slate-100', 'text-slate-700', 'border-slate-200');
  //   } else {
  //     countIndicator.classList.remove('bg-rose-50', 'text-rose-700', 'border-rose-200');
  //     countIndicator.classList.add('bg-slate-100', 'text-slate-700', 'border-slate-200');
  //   }
  // }

  // Toggle empty state
  if (noResults) {
    if (visibleCount === 0) {
      noResults.classList.remove('hidden');
    } else {
      noResults.classList.add('hidden');
    }
  }

  if (window.refreshKpis) window.refreshKpis();
  if (window.ManualDash) window.ManualDash.refresh();
  if (window.Dash) window.Dash.refresh();   // keep dashboard in sync with table filters
}

// Reset filters and optionally reload table sorting
function resetAllFiltersAndRefresh(doFlash = true) {
  // Clear search
  const searchInput = document.getElementById('manualsSearchInput');
  const clearBtn = document.getElementById('manualsSearchClearBtn');
  if (searchInput) searchInput.value = '';
  if (clearBtn) clearBtn.classList.add('hidden');

  // Clear main TUTTI dropdown
  const filterSelect = document.getElementById('manualsFilterSelect');
  const filterLabel = document.getElementById('manualsFilterLabel');
  if (filterSelect) filterSelect.value = 'TUTTI';
  if (filterLabel) filterLabel.innerText = 'TUTTI';

  // Update dropdown UI active styling
  document.querySelectorAll('.filter-option').forEach(item => {
    const check = item.querySelector('.filter-check');
    if (item.getAttribute('data-value') === 'TUTTI') {
      item.classList.add('font-bold', 'text-teal-700', 'bg-teal-50/50');
      if (check) check.classList.remove('hidden');
    } else {
      item.classList.remove('font-bold', 'text-teal-700', 'bg-teal-50/50');
      if (check) check.classList.add('hidden');
    }
  });

  // Clear all active column filters
  Object.keys(activeColumnFilters).forEach(col => {
    activeColumnFilters[col] = '';
    const radios = document.querySelectorAll(`input[name="filter-${col}-radio"]`);
    radios.forEach(r => {
      if (r.value === '') r.checked = true;
    });
  });

  // Re-apply default sorting by Manual ID.
  sortManualRowsById();

  // Smooth flash/refresh visual feedback
  if (doFlash) {
    const container = document.getElementById('manualsRowsContainer');
    if (container) {
      container.classList.add('flash-refresh');
      setTimeout(() => {
        container.classList.remove('flash-refresh');
      }, 240);
    }
  }

  // Same as "Svuota" in the DEFAULT preset: wipe it, back to the very first (empty) preset
  if (window.resetPreset) window.resetPreset();

  applyAllFilters();
}

// Refresh button click handler with animated spin
function handleRefreshClick() {
  const refreshIcon = document.getElementById('refreshIcon');
  if (refreshIcon) {
    refreshIcon.classList.remove('spinning');
    void refreshIcon.offsetWidth; // Trigger reflow to restart animation
    refreshIcon.classList.add('spinning');
    setTimeout(() => refreshIcon.classList.remove('spinning'), 600);
  }
  resetAllFiltersAndRefresh(true);
}

// Initialize with all panels visible initially in stacked view per existing layout
document.addEventListener('DOMContentLoaded', () => {
  if (typeof toggleStackMode === 'function') toggleStackMode(); // was undefined -> threw and stopped the search/filter setup
  initManualsFilterAndSearch();
  // Ensure initial load defaults to ALL and sorted by Manual ID.
  sortManualRowsById();
  applyAllFilters();
});

// ========================================================
// Manuals Search and Filter Implementation
// ========================================================
function initManualsFilterAndSearch() {
  const searchInput = document.getElementById('manualsSearchInput');
  const clearBtn = document.getElementById('manualsSearchClearBtn');
  const filterBtn = document.getElementById('manualsFilterBtn');
  const filterLabel = document.getElementById('manualsFilterLabel');
  const filterChevron = document.getElementById('manualsFilterChevron');
  const filterMenu = document.getElementById('manualsFilterMenu');
  const filterSelect = document.getElementById('manualsFilterSelect');
  const filterOptions = document.querySelectorAll('.filter-option');

  // Update clear icon visibility on input
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      if (searchInput.value.trim().length > 0) {
        clearBtn?.classList.remove('hidden');
      } else {
        clearBtn?.classList.add('hidden');
      }
      applyAllFilters();
    });
  }

  // Clear button
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchInput.focus();
      clearBtn.classList.add('hidden');
      applyAllFilters();
    });
  }

  // Dropdown toggle
  function toggleFilterMenu(e) {
    if (e) e.stopPropagation();
    const isOpen = !filterMenu.classList.contains('hidden');
    if (isOpen) {
      filterMenu.classList.add('hidden');
      filterChevron.classList.remove('rotate-180');
      filterBtn.setAttribute('aria-expanded', 'false');
    } else {
      closeAllColFilterMenus();
      filterMenu.classList.remove('hidden');
      filterChevron.classList.add('rotate-180');
      filterBtn.setAttribute('aria-expanded', 'true');
    }
  }

  function closeFilterMenu() {
    if (filterMenu && !filterMenu.classList.contains('hidden')) {
      filterMenu.classList.add('hidden');
      if (filterChevron) filterChevron.classList.remove('rotate-180');
      if (filterBtn) filterBtn.setAttribute('aria-expanded', 'false');
    }
  }

  if (filterBtn) {
    filterBtn.addEventListener('click', toggleFilterMenu);
  }

  // Filter options selection
  filterOptions.forEach(opt => {
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      const val = opt.getAttribute('data-value');
      if (filterSelect) filterSelect.value = val;

      // Update UI label
      if (filterLabel) {
        filterLabel.innerText = opt.querySelector('span').innerText;
      }

      // Update checkmark and active styling
      filterOptions.forEach(item => {
        const check = item.querySelector('.filter-check');
        if (item === opt) {
          item.classList.add('font-bold', 'text-teal-700', 'bg-teal-50/50');
          if (check) check.classList.remove('hidden');
        } else {
          item.classList.remove('font-bold', 'text-teal-700', 'bg-teal-50/50');
          if (check) check.classList.add('hidden');
        }
      });

      closeFilterMenu();
      applyAllFilters();
    });
  });
}
