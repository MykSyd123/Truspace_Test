(function () {
    function openManual(row) {
        if (!row || !row.dataset.key) return;
        selectManualItem(row.dataset.key);
        switchView('panel-items');
    }

    document.addEventListener('click', e => {
        const row = e.target.closest('#manualsRowsContainer .manual-row'); if (!row || e.target.closest('.manual-snap, .manual-actions')) return;
        openManual(row);
    });
    document.addEventListener('keydown', e => {
        if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('manual-card')) {
            e.preventDefault();
            openManual(e.target.closest('.manual-row'));
        }
    });
})();