const manualDataDict = {
    FINESTRA: {
        id: '106',
        title: 'PULIZIA FINESTRA',
        badge: 'ITEM #106',
        subtext: 'Dettaglio procedura e matrice attività per la pulizia e sanificazione finestre',
        created: '30 September 2026',
        author: 'Sisto Tavano',
        planned: 'false',
        plannedClass: 'bg-rose-50 text-rose-600 border-rose-200',
        tags: ['Manutenzione Ordinaria', 'Interno'],
        commentAuthor: 'Sisto Tavano',
        commentTime: '12:30:24.0',
        commentDate: '2026-09-30',
        commentText: '"Commento: Verificare guarnizioni durante la pulizia e segnalare abrasioni sul telaio."',
        diagramSvg: `<svg class="w-32 h-32 text-slate-700 stroke-current fill-none stroke-[2]" viewBox="0 0 100 100"><path d="M12 44 L50 14 L88 44" stroke-linecap="round" stroke-linejoin="round"></path><path d="M20 44 L20 84 L80 84 L80 44" stroke-linecap="round"></path><rect class="fill-teal-50/70 stroke-teal-700" height="30" stroke-width="2" width="32" x="34" y="46"></rect><line class="stroke-teal-700" stroke-width="1.5" x1="50" x2="50" y1="46" y2="76"></line><line class="stroke-teal-700" stroke-width="1.5" x1="34" x2="66" y1="61" y2="61"></line></svg><div class="mt-2 text-center"><span class="inline-block px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-mono text-[10px] font-bold">DIAGRAMMA TECNICO</span></div>`,
        checklist: ['APRIRE FINESTRA', 'CHIUDI FINESTRA', 'ISPEZIONE TELAIO E CARDINI'],
        activities: [
            { ticketSet: 2, name: 'PULIZIA FINESTRA', desc: 'Procedura standard di detersione vetrate esterne', author: 'AUTHOR', team: 'Pulitori', prio: 'LOW', prioColor: 'bg-slate-200 border-slate-300 text-slate-600', statusColor: 'border-amber-500 bg-amber-50 border-amber-300 text-amber-800' },
            { ticketSet: 3, name: 'CHIUDI FINESTRA', state: 'INACTIVE', desc: 'Chiusura di sicurezza e bloccaggio maniglia', author: 'AUTHOR', team: 'Pulitori', prio: 'LOW', prioColor: 'bg-slate-200 border-slate-300 text-slate-600', statusColor: 'border-emerald-500 bg-emerald-50 border-emerald-300 text-emerald-800' },
            { ticketSet: 1, name: 'ISPEZIONE TELAIO E CARDINI', desc: 'Controllo usura di guarnizioni, telaio e cardini', author: 'AUTHOR', team: 'Manutentori', prio: 'MEDIUM', prioColor: 'bg-amber-100 border-amber-300 text-amber-800', statusColor: 'border-amber-500 bg-amber-50 border-amber-300 text-amber-800' },
            { ticketSet: 1, name: 'APERTURA FINESTRA', desc: 'Sblocco anta e apertura in sicurezza prima della pulizia', author: 'AUTHOR', team: 'Pulitori', prio: 'LOW', prioColor: 'bg-slate-200 border-slate-300 text-slate-600', statusColor: 'border-emerald-500 bg-emerald-50 border-emerald-300 text-emerald-800' }
        ]
    },
    PORTA: {
        id: '107',
        title: 'PULIZIA PORTA',
        badge: 'ITEM #107',
        subtext: 'Dettaglio procedura e matrice attività per pulizia, cardini e maniglieria porte',
        created: '05 October 2026',
        author: 'MYKSYD',
        planned: 'true',
        plannedClass: 'bg-emerald-50 text-emerald-600 border-emerald-200',
        tags: ['Accessi e Ingressi', 'Area Comune'],
        commentAuthor: 'MYKSYD',
        commentTime: '09:15:10.0',
        commentDate: '2026-10-05',
        commentText: '"Commento: Sanificare maniglie con soluzione idroalcolica e lubrificare cardini inferiori."',
        diagramSvg: `<svg class="w-32 h-32 text-slate-700 stroke-current fill-none stroke-[2]" viewBox="0 0 100 100"><path d="M15 85 L15 20 L85 20 L85 85" stroke-linecap="round"></path><rect class="fill-teal-50/70 stroke-teal-700" height="62" stroke-width="2" width="36" x="32" y="22"></rect><circle cx="62" cy="54" r="3" class="fill-teal-700"></circle><line class="stroke-slate-900" stroke-width="2" x1="10" x2="90" y1="85" y2="85"></line></svg><div class="mt-2 text-center"><span class="inline-block px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-mono text-[10px] font-bold">SCHEMA INGRESSO</span></div>`,
        checklist: ['DISINFEZIONE MANIGLIA', 'LUBRIFICAZIONE CARDINI', 'REGOLAZIONE CHIUDIPORTA'],
        activities: [
            { ticketSet: 2, name: 'DISINFEZIONE MANIGLIA', desc: 'Nebulizzazione antibatterica su entrambe le impugnature', author: 'MYKSYD', team: 'Pulitori', prio: 'MEDIUM', prioColor: 'bg-amber-100 border-amber-300 text-amber-800', statusColor: 'border-emerald-500 bg-emerald-50 border-emerald-300 text-emerald-800' },
            { ticketSet: 3, name: 'REGOLAZIONE CHIUDIPORTA', state: 'DELETED', desc: 'Ispezione frizione idraulica e scatto finale serratura', author: 'MYKSYD', team: 'Pulitori', prio: 'LOW', prioColor: 'bg-slate-200 border-slate-300 text-slate-600', statusColor: 'border-amber-500 bg-amber-50 border-amber-300 text-amber-800' },
            { ticketSet: 1, name: 'LUBRIFICAZIONE CARDINI', desc: 'Applicazione di lubrificante siliconico sui cardini', author: 'MYKSYD', team: 'Manutentori', prio: 'MEDIUM', prioColor: 'bg-amber-100 border-amber-300 text-amber-800', statusColor: 'border-emerald-500 bg-emerald-50 border-emerald-300 text-emerald-800' },
            { ticketSet: 2, name: 'PULIZIA SUPERFICI PORTA', desc: 'Detersione di anta, telaio e zoccolatura', author: 'MYKSYD', team: 'Pulitori', prio: 'LOW', prioColor: 'bg-slate-200 border-slate-300 text-slate-600', statusColor: 'border-emerald-500 bg-emerald-50 border-emerald-300 text-emerald-800' },
            { ticketSet: 3, name: 'CONTROLLO SERRATURA', desc: 'Verifica del funzionamento di serratura e scrocco', author: 'MYKSYD', team: 'Tecnici', prio: 'HIGH', prioColor: 'bg-rose-100 border-rose-300 text-rose-800', statusColor: 'border-amber-500 bg-amber-50 border-amber-300 text-amber-800' }
        ]
    },
    MICROONDE: {
        id: '108',
        title: 'PULIZIA MICROONDE',
        badge: 'ITEM #108',
        subtext: 'Dettaglio procedura e matrice attività per igienizzazione vano cottura e piatto girevole',
        created: '12 October 2026',
        author: 'Sisto Tavano',
        planned: 'true',
        plannedClass: 'bg-emerald-50 text-emerald-600 border-emerald-200',
        tags: ['Elettrodomestici', 'Cucina / Mensa'],
        commentAuthor: 'Sisto Tavano',
        commentTime: '15:45:00.0',
        commentDate: '2026-10-12',
        commentText: '"Commento: Disattivare alimentazione prima della rimozione del piatto e sgrassaggio pareti interne."',
        diagramSvg: `<svg class="w-32 h-32 text-slate-700 stroke-current fill-none stroke-[2]" viewBox="0 0 100 100"><rect class="fill-white stroke-slate-800" height="56" rx="4" stroke-width="2" width="74" x="13" y="22"></rect><rect class="fill-teal-50/70 stroke-teal-700" height="38" rx="2" stroke-width="1.5" width="44" x="20" y="31"></rect><circle cx="75" cy="38" r="4" class="stroke-slate-700"></circle><circle cx="75" cy="52" r="4" class="stroke-slate-700"></circle><line class="stroke-slate-700" stroke-width="1.5" x1="70" x2="80" y1="66" y2="66"></line></svg><div class="mt-2 text-center"><span class="inline-block px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-mono text-[10px] font-bold">DIAGRAMMA APPARATO</span></div>`,
        checklist: ['DISATTIVARE ALIMENTAZIONE', 'RIMOZIONE PIATTO GIREVOLE', 'SGRASSATURA VANO COTTURA'],
        activities: [
            { ticketSet: 1, name: 'SGRASSATURA VANO', desc: 'Trattamento vapore e sgrassatore atossico alimentare', author: 'SISTO TAVANO', team: 'Pulitori', prio: 'LOW', prioColor: 'bg-slate-200 border-slate-300 text-slate-600', statusColor: 'border-emerald-500 bg-emerald-50 border-emerald-300 text-emerald-800' },
            { ticketSet: 2, name: 'LAVAGGIO PIATTO ROTANTE', state: 'INACTIVE', desc: 'Rimozione perno di rotazione e detersione lavastoviglie', author: 'SISTO TAVANO', team: 'Pulitori', prio: 'LOW', prioColor: 'bg-slate-200 border-slate-300 text-slate-600', statusColor: 'border-emerald-500 bg-emerald-50 border-emerald-300 text-emerald-800' },
            { ticketSet: 3, name: 'DISATTIVAZIONE ALIMENTAZIONE', desc: 'Scollegamento dalla presa e verifica assenza di tensione', author: 'SISTO TAVANO', team: 'Tecnici', prio: 'HIGH', prioColor: 'bg-rose-100 border-rose-300 text-rose-800', statusColor: 'border-amber-500 bg-amber-50 border-amber-300 text-amber-800' },
            { ticketSet: 1, name: 'PULIZIA ESTERNA E GUARNIZIONE', desc: 'Detersione di frontale, maniglia e guarnizione sportello', author: 'SISTO TAVANO', team: 'Pulitori', prio: 'LOW', prioColor: 'bg-slate-200 border-slate-300 text-slate-600', statusColor: 'border-emerald-500 bg-emerald-50 border-emerald-300 text-emerald-800' }
        ]
    },
    COMPUTER: {
        id: '109',
        title: 'PULIZIA COMPUTER',
        badge: 'ITEM #109',
        subtext: 'Dettaglio procedura e matrice attività per igienizzazione computer e periferiche',
        created: '12 October 2026',
        author: 'MYKSYD',
        planned: 'true',
        plannedClass: 'bg-emerald-50 text-emerald-600 border-emerald-200',
        tags: ['Ufficio', 'Elettronica'],
        commentAuthor: 'MYKSYD',
        commentTime: '11:20:00.0',
        commentDate: '2026-10-12',
        commentText: '"Commento: Utilizzare aria compressa e panno antistatico in microfibra su schermo e tastiera."',
        diagramSvg: `<svg class="w-32 h-32 fill-none stroke-slate-700 stroke-2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg><div class="mt-2 text-center"><span class="inline-block px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-mono text-[10px] font-bold">POSTAZIONE PC</span></div>`,
        checklist: ['SPEGNIMENTO E SCOLLEGAMENTO', 'SOFFIAGGIO POLVERE TASTIERA', 'DETERSIONE SCHERMO ANTISTATICA'],
        activities: [
            { ticketSet: 2, name: 'DETERSIONE DISPLAY', desc: 'Pulizia con soluzione non alcolica per pannelli LCD', author: 'MYKSYD', team: 'Tecnici', prio: 'HIGH', prioColor: 'bg-rose-100 border-rose-300 text-rose-800', statusColor: 'border-emerald-500 bg-emerald-50 border-emerald-300 text-emerald-800' },
            { ticketSet: 3, name: 'SPEGNIMENTO E SCOLLEGAMENTO', desc: 'Arresto del sistema e scollegamento delle periferiche', author: 'MYKSYD', team: 'Tecnici', prio: 'MEDIUM', prioColor: 'bg-amber-100 border-amber-300 text-amber-800', statusColor: 'border-emerald-500 bg-emerald-50 border-emerald-300 text-emerald-800' },
            { ticketSet: 1, name: 'SOFFIAGGIO POLVERE TASTIERA', desc: 'Rimozione polvere con aria compressa e spazzola antistatica', author: 'MYKSYD', team: 'Tecnici', prio: 'LOW', prioColor: 'bg-slate-200 border-slate-300 text-slate-600', statusColor: 'border-emerald-500 bg-emerald-50 border-emerald-300 text-emerald-800' },
            { ticketSet: 2, name: 'SANIFICAZIONE PERIFERICHE', desc: 'Disinfezione di mouse, tastiera e cuffie', author: 'MYKSYD', team: 'Pulitori', prio: 'MEDIUM', prioColor: 'bg-amber-100 border-amber-300 text-amber-800', statusColor: 'border-amber-500 bg-amber-50 border-amber-300 text-amber-800' }
        ]
    },
    TAVOLO: {
        id: '110',
        title: 'TAVOLO',
        badge: 'ITEM #110',
        subtext: 'Tavolo da lavoro in acciaio inox, pulizia e sanificazione',
        created: '20 August 2026',
        author: 'Alice',
        planned: 'true',
        plannedClass: 'bg-emerald-50 text-emerald-600 border-emerald-200',
        tags: ['Superfici', 'Cucina / Mensa'],
        commentAuthor: 'Alice',
        commentTime: '15:45:00.0',
        commentDate: '2026-08-20',
        commentText: '"Commento: Tavolo da lavoro in acciaio inox, sanificazione ad alta temperatura."',
        diagramSvg: `<svg class="w-32 h-32 fill-none stroke-slate-700 stroke-2" viewBox="0 0 24 24"><path d="M3 8h18M5 8v11M19 8v11M8 8v4M16 8v4"/></svg><div class="mt-2 text-center"><span class="inline-block px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-mono text-[10px] font-bold">PIANO LAVORO INOX</span></div>`,
        checklist: ['SGOMBERO SUPERFICIE', 'APPLICAZIONE SGRASSANTE', 'RISCIACQUO E ASCIUGATURA'],
        activities: [
            { ticketSet: 3, name: 'Tavolo Pulito', desc: 'Tavolo da lavoro in acciaio inox, pulizia e sanificazione', author: 'Alice', team: 'Manutentori', prio: 'HIGH', prioColor: 'bg-rose-100 border-rose-300 text-rose-800', statusColor: 'border-emerald-500 bg-emerald-50 border-emerald-300 text-emerald-800' },
            { ticketSet: 2, name: 'Tavolo Sanificato', state: 'DELETED', desc: 'Sanificazione battericida certificata', author: 'Alice', team: 'Manutentori', prio: 'LOW', prioColor: 'bg-slate-200 border-slate-300 text-slate-600', statusColor: 'border-emerald-500 bg-emerald-50 border-emerald-300 text-emerald-800' },
            { ticketSet: 3, name: 'SGOMBERO SUPERFICIE', desc: 'Rimozione di oggetti e residui dal piano di lavoro', author: 'Alice', team: 'Manutentori', prio: 'LOW', prioColor: 'bg-slate-200 border-slate-300 text-slate-600', statusColor: 'border-emerald-500 bg-emerald-50 border-emerald-300 text-emerald-800' },
            { ticketSet: 1, name: 'APPLICAZIONE SGRASSANTE', desc: 'Distribuzione dello sgrassante alimentare sul piano', author: 'Alice', team: 'Manutentori', prio: 'MEDIUM', prioColor: 'bg-amber-100 border-amber-300 text-amber-800', statusColor: 'border-emerald-500 bg-emerald-50 border-emerald-300 text-emerald-800' },
            { ticketSet: 3, name: 'RISCIACQUO E ASCIUGATURA', desc: 'Risciacquo con acqua e asciugatura con panno monouso', author: 'Alice', team: 'Manutentori', prio: 'LOW', prioColor: 'bg-slate-200 border-slate-300 text-slate-600', statusColor: 'border-amber-500 bg-amber-50 border-amber-300 text-amber-800' }
        ]
    }
};

const MANUAL_CATEGORY_LABELS = Object.freeze({
    MANUTENZIONE: 'Manutenzione',
    PULIZIE: 'Pulizie',
    IMPIANTI: 'Impianti',
    IDRAULICA: 'Idraulica',
    ELETTRICO: 'Elettrico',
    SICUREZZA: 'Sicurezza',
    CLIMATIZZAZIONE: 'Climatizzazione',
    SANIFICAZIONE: 'Sanificazione'
});
window.manualCategoryLabel = value => MANUAL_CATEGORY_LABELS[String(value || '').toUpperCase()] ||
    String(value || '').toLowerCase().replace(/(^|\s)\S/g, char => char.toUpperCase());
window.manualCategoryCode = value => Object.keys(MANUAL_CATEGORY_LABELS).find(code =>
    MANUAL_CATEGORY_LABELS[code].toUpperCase() === String(value || '').toUpperCase()
) || String(value || '').toUpperCase();
window.manualCategoryOptions = Object.entries(MANUAL_CATEGORY_LABELS).map(([code, label]) => [label, label]);
window.manualCategoryCodeOptions = Object.entries(MANUAL_CATEGORY_LABELS).map(([code, label]) => [code, label]);
window.manualTeamForCategory = value => ({
    MANUTENZIONE: 'Manutentori',
    PULIZIE: 'Pulitori',
    IMPIANTI: 'Tecnici',
    IDRAULICA: 'Idraulici',
    ELETTRICO: 'Elettricisti',
    SICUREZZA: 'Sicurezza',
    CLIMATIZZAZIONE: 'Climatizzazione HVAC',
    SANIFICAZIONE: 'Sanificazione'
})[String(value || '').toUpperCase()] || 'Tecnici';

// Additional example manuals are added to the same data and table sources used by tickets.
(() => {
    const examples = [
        { key: 'ASCENSORE', title: 'MANUTENZIONE ASCENSORE', author: 'Sisto Tavano', category: 'IMPIANTI', team: 'Tecnici ascensori', priority: 'HIGH', status: 'IN PROGRESS', days: 12, area: 'Impianti', activities: [['CONTROLLO FUNI', 'Verifica visiva di funi, guide e dispositivi di sicurezza.', 'HIGH', undefined, 2], ['TEST PULSANTI', 'Controllo dei pulsanti di chiamata e del pannello di cabina.', 'MEDIUM', undefined, 1], ['LUBRIFICAZIONE GUIDE', 'Applicazione di lubrificante sulle guide di cabina e contrappeso.', 'MEDIUM', undefined, 3], ['VERIFICA PORTE DI PIANO', 'Controllo di chiusura e sicurezza delle porte ai piani.', 'HIGH', undefined, 2]] },
        { key: 'CALDAIA', title: 'CONTROLLO CALDAIA', author: 'MYKSYD', category: 'IDRAULICA', team: 'Termoidraulici', priority: 'MEDIUM', status: 'NEW', days: 28, area: 'Locale tecnico', activities: [['ISPEZIONE CALDAIA', 'Controllo perdite e condizioni generali dell’impianto.', 'HIGH', undefined, 1], ['VERIFICA PRESSIONE', 'Controllo pressione e registrazione dei valori di esercizio.', 'LOW', 'INACTIVE', 1], ['PULIZIA BRUCIATORE', 'Rimozione dei residui di combustione dal bruciatore.', 'MEDIUM', undefined, 2], ['CONTROLLO FUMI', 'Analisi dei fumi di combustione e registrazione dei valori.', 'HIGH', undefined, 3]] },
        { key: 'ILLUMINAZIONE', title: 'VERIFICA ILLUMINAZIONE', author: 'Alice', category: 'ELETTRICO', team: 'Elettricisti', priority: 'LOW', status: 'CLOSED', days: 64, area: 'Aree comuni', activities: [['TEST LUCI', 'Verifica del funzionamento dei punti luce comuni.', 'LOW', undefined, 1], ['SOSTITUZIONE LAMPADINE', 'Sostituzione delle lampadine non funzionanti.', 'MEDIUM', 'DELETED', 3], ['PULIZIA CORPI ILLUMINANTI', 'Rimozione di polvere da diffusori e plafoniere.', 'LOW', undefined, 2], ['PROVA LUCI DI EMERGENZA', 'Verifica dell’autonomia delle lampade di emergenza.', 'HIGH', undefined, 2]] },
        { key: 'RUBINETTI', title: 'PULIZIA RUBINETTI', author: 'Sisto Tavano', category: 'IDRAULICA', team: 'Idraulici', priority: 'MEDIUM', status: 'NEW', days: 9, area: 'Bagni', activities: [['DISINCROSTAZIONE RUBINETTI', 'Rimozione del calcare e pulizia delle superfici cromate.', 'MEDIUM', undefined, 3], ['SANIFICAZIONE LAVELLI', 'Sanificazione di lavelli e punti di erogazione.', 'LOW', 'DELETED', 1], ['CONTROLLO PERDITE', 'Verifica di gocciolamenti e tenuta delle guarnizioni.', 'MEDIUM', undefined, 1], ['PULIZIA AREATORI', 'Rimozione del calcare dagli areatori dei rubinetti.', 'LOW', undefined, 2]] },
        { key: 'PAVIMENTO', title: 'LAVAGGIO PAVIMENTO', author: 'MYKSYD', category: 'PULIZIE', team: 'Pulizie industriali', priority: 'HIGH', status: 'IN PROGRESS', days: 35, area: 'Corridoi', activities: [['LAVAGGIO CORRIDOIO', 'Lavaggio con detergente idoneo alla superficie.', 'HIGH', undefined, 3], ['ASCIUGATURA PAVIMENTO', 'Asciugatura e verifica di assenza di residui o ristagni.', 'MEDIUM', 'INACTIVE', 3], ['SPAZZATURA PREVENTIVA', 'Rimozione di polvere e detriti prima del lavaggio.', 'LOW', undefined, 1], ['TRATTAMENTO ANTISCIVOLO', 'Applicazione del trattamento antiscivolo nelle zone di passaggio.', 'MEDIUM', undefined, 2]] },
        { key: 'FRIGORIFERO', title: 'SANIFICAZIONE FRIGORIFERO', author: 'Alice', category: 'SANIFICAZIONE', team: 'Sanificazione', priority: 'LOW', status: 'NEW', days: 48, area: 'Cucina', activities: [['PULIZIA RIPIANI', 'Rimozione e lavaggio dei ripiani interni.', 'LOW', undefined, 2], ['SANIFICAZIONE VANO', 'Sanificazione delle superfici interne del frigorifero.', 'MEDIUM', undefined, 1], ['CONTROLLO TEMPERATURA', 'Verifica e registrazione della temperatura interna.', 'MEDIUM', undefined, 3], ['PULIZIA GUARNIZIONI', 'Detersione e controllo delle guarnizioni degli sportelli.', 'LOW', undefined, 3]] },
        { key: 'ESTINTORE', title: 'CONTROLLO ESTINTORE', author: 'Sisto Tavano', category: 'SICUREZZA', team: 'Antincendio', priority: 'HIGH', status: 'IN PROGRESS', days: 16, area: 'Sicurezza', activities: [['ISPEZIONE ESTINTORE', 'Controllo sigillo, manometro e accessibilità del presidio.', 'HIGH', undefined, 2], ['AGGIORNAMENTO REGISTRO', 'Aggiornamento della scheda di controllo antincendio.', 'MEDIUM', undefined, 1], ['CONTROLLO SEGNALETICA', 'Verifica della cartellonistica e dell’accessibilità del presidio.', 'MEDIUM', undefined, 2], ['REVISIONE PERIODICA', 'Verifica della scadenza di revisione e collaudo.', 'HIGH', undefined, 3]] },
        { key: 'VENTILAZIONE', title: 'PULIZIA VENTILAZIONE', author: 'MYKSYD', category: 'CLIMATIZZAZIONE', team: 'Climatizzazione HVAC', priority: 'MEDIUM', status: 'CLOSED', days: 76, area: 'Impianti', activities: [['PULIZIA FILTRI', 'Rimozione e pulizia dei filtri dell’impianto.', 'MEDIUM', undefined, 1], ['TEST ASPIRAZIONE', 'Verifica del corretto flusso d’aria dopo la pulizia.', 'LOW', undefined, 3], ['CONTROLLO CANALIZZAZIONI', 'Ispezione visiva di condotte e bocchette.', 'MEDIUM', undefined, 2], ['SANIFICAZIONE GRIGLIE', 'Disinfezione delle griglie di mandata e ripresa.', 'LOW', undefined, 1]] },
        { key: 'DOCCIA', title: 'PULIZIA DOCCIA', author: 'Alice', category: 'PULIZIE', team: 'Pulizie industriali', priority: 'LOW', status: 'NEW', days: 23, area: 'Spogliatoi', activities: [['DETERSIONE DOCCIA', 'Detersione del piatto doccia e delle superfici verticali.', 'LOW', undefined, 1], ['CONTROLLO SCARICO', 'Pulizia dello scarico e verifica del deflusso.', 'MEDIUM', undefined, 3], ['SANIFICAZIONE SOFFIONE', 'Disincrostazione e disinfezione del soffione.', 'MEDIUM', undefined, 2], ['PULIZIA GUARNIZIONI BOX', 'Rimozione di muffe dalle guarnizioni del box.', 'LOW', undefined, 3]] },
        { key: 'PORTE_EMERGENZA', title: 'VERIFICA PORTE EMERGENZA', author: 'Sisto Tavano', category: 'SICUREZZA', team: 'Sicurezza', priority: 'HIGH', status: 'IN PROGRESS', days: 5, area: 'Sicurezza', activities: [['TEST USCITA EMERGENZA', 'Verifica apertura libera e corretta segnaletica della via di fuga.', 'HIGH', undefined, 2], ['CONTROLLO MANIGLIONE', 'Controllo funzionamento del maniglione antipanico.', 'HIGH', undefined, 1], ['CONTROLLO MANIGLIONI', 'Verifica del funzionamento dei maniglioni antipanico.', 'HIGH', undefined, 2], ['VERIFICA SEGNALETICA VIA DI FUGA', 'Controllo di illuminazione e cartelli delle vie di fuga.', 'MEDIUM', undefined, 1]] }
    ];
    const priorityClasses = {
        LOW: 'bg-slate-200 border-slate-300 text-slate-600',
        MEDIUM: 'bg-amber-100 border-amber-300 text-amber-800',
        HIGH: 'bg-rose-100 border-rose-300 text-rose-800'
    };
    const statusColor = 'border-emerald-500 bg-emerald-50 border-emerald-300 text-emerald-800';
    const container = document.getElementById('manualsRowsContainer');
    const escapeHtml = value => String(value).replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char]);
    const dateFor = days => {
        const date = new Date();
        date.setDate(date.getDate() + days);
        return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
    };

    examples.forEach((example, index) => {
        const id = String(111 + index), due = dateFor(example.days), tier = example.days < 20 ? 'RED' : example.days <= 40 ? 'YELLOW' : 'GREEN';
        const deadlineLabel = { RED: 'ROSSO', YELLOW: 'GIALLO', GREEN: 'VERDE' }[tier];
        const activities = example.activities.map(([name, desc, priority, state, ticketSet]) => ({
            ticketSet, name, desc, ...(state ? { state } : {}), author: example.author, categoria: example.category, team: example.team, prio: priority, priorita: priority,
            prioColor: priorityClasses[priority], statusColor
        }));
        manualDataDict[example.key] = {
            id, title: example.title, badge: 'ITEM #' + id,
            subtext: 'Procedura di esempio per ' + example.title.toLowerCase() + '.',
            created: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }),
            author: example.author, planned: 'true', plannedClass: 'bg-emerald-50 text-emerald-600 border-emerald-200',
            tags: [example.area, window.manualCategoryLabel(example.category)],
            commentAuthor: example.author, commentTime: '09:00:00.0', commentDate: dateFor(0),
            commentText: 'Esempio di controllo per ' + example.title.toLowerCase() + '.',
            diagramSvg: '<div class="w-32 h-32 flex items-center justify-center text-teal-700 text-4xl font-bold" aria-hidden="true">+' +
                '</div><div class="mt-2 text-center"><span class="inline-block px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-mono text-[10px] font-bold">MANUALE ESEMPIO</span></div>',
            checklist: activities.map(activity => activity.name), activities
        };

        if (!container) return;
        const row = document.createElement('div');
        row.className = 'manual-row flex items-stretch';
        Object.assign(row.dataset, {
            author: example.author.toUpperCase(), daysRemaining: String(example.days),
            deadline: deadlineLabel + ' ' + due, deadlineTier: tier, desc: manualDataDict[example.key].subtext,
            priority: example.priority, status: example.status, title: example.title, team: example.team,
            category: example.category, key: example.key, snapshot: '', id
        });
        row.innerHTML = `<div class="py-2 grid mn-grid border-2 border-slate-300 overflow-hidden shadow-xs divide-x-2 divide-slate-300 bg-white text-xs text-slate-900 text-center items-center transition-colors flex-1 min-w-0 manual-card cursor-pointer hover:bg-slate-50" tabindex="0" role="link" aria-label="Apri manuale ${escapeHtml(example.title)}"><div class="p-3 flex items-center justify-center font-mono font-semibold tabular-nums">${id}</div><div class="p-3 tracking-wider flex items-center justify-center">${escapeHtml(example.title)}</div><div class="p-3 flex items-center justify-center">${escapeHtml(example.author)}</div><div class="p-3 flex items-center justify-center">${escapeHtml(window.manualCategoryLabel(example.category))}</div><div class="p-3 flex items-center justify-center">${escapeHtml(window.statusLabel(example.status))}</div></div><button type="button" class="manual-snap cursor-zoom-in flex-none w-[76px] self-stretch min-h-[76px] border-2 border-slate-300 overflow-hidden bg-slate-100 hover:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500 transition" title="Ingrandisci snapshot del modello edificio" aria-label="Ingrandisci snapshot di ${escapeHtml(example.title)}"></button>`;
        container.appendChild(row);
    });
})();

// Optional per-activity dates: { name:'...', from:'2026-10-01', to:'2026-10-15' }  ->  shown as 01/10/2026 - 15/10/2026
const fmtD = d => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || ''); return m ? m[3] + '/' + m[2] + '/' + m[1] : d; };
const dateRange = act => (act.from && act.to) ? fmtD(act.from) + ' \u2013 ' + fmtD(act.to) : 'Data (Da-A)';

// ---- Activities: select / add / remove / deactivate / modify ----
// activity.state: 'ACTIVE' (default) | 'INACTIVE' (deactivated) | 'DELETED' (removed, can be restored)
const actSel = new Set();            // indexes of the ticked activities of the current manual
const actState = a => a.state || 'ACTIVE';
const chevSvg = '<svg class="w-4 h-4 text-slate-400 ml-1 hidden md:block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>';
const escA = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let activityInfoFocus = null, activityInfoTarget = null;
function closeActivityInfo() {
    const dlg = document.getElementById('activityInfoDlg');
    if (!dlg) return;
    dlg.classList.add('hidden');
    dlg.classList.remove('flex');
    if (activityInfoFocus && document.body.contains(activityInfoFocus)) activityInfoFocus.focus();
    activityInfoFocus = null;
    activityInfoTarget = null;
}
function showActivityInfo(key, index, trigger) {
    const data = manualDataDict[key], act = data && data.activities[index];
    if (!act) return;
    activityInfoFocus = trigger;
    activityInfoTarget = { key, activity: act.name };
    const status = actState(act);
    const row = (label, value) => `<div><dt class="text-[11px] font-bold uppercase tracking-wide text-slate-500">${label}</dt><dd class="mt-1 text-slate-800 break-words">${value}</dd></div>`;
    document.getElementById('activityInfoTitle').textContent = act.name;
    document.getElementById('activityInfoFields').innerHTML =
        row('Descrizione', escA(act.desc || '—')) +
        row('Stato', escA(window.statusLabel(status))) +
        row('Autore', escA(act.author && act.author !== 'AUTHOR' ? act.author : (data.author || '—'))) +
        row('Assegnatario', escA(assigneeOf(act, key) || '—')) +
        row('Pianificazione', escA(window.PLANNING_LABELS[act.planning || 'MANUAL'] || act.planning)) +
        row('Frequenza', act.frequenza ? escA(act.frequenza) + ' giorni' : '—') +
        row('Periodo', escA(act.from || act.to ? dateRange(act) : '—'));
    const dlg = document.getElementById('activityInfoDlg');
    dlg.classList.remove('hidden');
    dlg.classList.add('flex');
    document.getElementById('activityInfoClose').focus();
}
// ---- Comments / History / Users of the manual item ----
// Optional fields on a manual: comments:[{at,user,text}]  history:[{at,user,text}]  users:[{name,role}]   (at = 'YYYY-MM-DD HH:MM')
// When missing they are derived once from the fields that already exist (created, author, commentText ...).
const ME = 'Mykhailo Sydorenko';
const pad2 = n => String(n).padStart(2, '0');
const nowStr2 = () => { const d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()); };
function isoOf(txt) { const t = Date.parse(txt); if (isNaN(t)) return txt || ''; const d = new Date(t); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' 00:00'; }
function itemData(data) {
    if (data._ready) return data;
    data.comments = data.comments || (data.commentText ? [{
        at: ((data.commentDate || '') + ' ' + String(data.commentTime || '').slice(0, 5)).trim(), user: data.commentAuthor || data.author,
        text: String(data.commentText).replace(/^["\u201c]+|["\u201d]+$/g, '').replace(/^Commento:\s*/i, '')
    }] : []);
    data.history = data.history || [{ at: isoOf(data.created), user: data.author, text: 'Item creata' }];
    if (!data.users) {
        const u = [{ name: data.author, role: 'Autore' }];
        if (data.commentAuthor && data.commentAuthor !== data.author) u.push({ name: data.commentAuthor, role: 'Commentatore' });
        (data.activities || []).forEach(a => { if (a.author && a.author !== 'AUTHOR' && !u.some(x => x.name === a.author)) u.push({ name: a.author, role: 'Attività' }); });
        data.users = u;
    }
    data._ready = true; return data;
}
const logItem = (data, text) => { itemData(data); data.history.push({ at: nowStr2(), user: ME, text }); };
// ---- Voce tab: opened by clicking a row of the list; shows the Voce's details and the list of its tickets ----
function activityCardHtml(key, data, act, i) {
    const st = actState(act);
    const itemId = act.itemId || `${data.id}-${i + 1}`;
    const category = act.categoria || (document.querySelector(`.manual-row[data-key="${key}"]`) || {}).dataset?.category || '';
    const team = act.team || window.manualTeamForCategory(category) || '—';
    const author = act.author && act.author !== 'AUTHOR' ? act.author : data.author || '—';
    const priority = act.priorita || act.prio || '—';
    const priorityStyle = priority === 'HIGH' ? 'bg-rose-50 text-rose-700 border-rose-200' : priority === 'MEDIUM' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-slate-50 text-slate-700 border-slate-200';
    const itemCard = `<div class="overflow-hidden rounded-xl border border-slate-300 shadow-sm"><div class="flex items-center justify-between gap-3 bg-[#0097a7] px-4 py-2.5 text-sm font-bold uppercase tracking-wider text-white"><span class="truncate">${escA(act.name)}</span></div><div class="grid grid-cols-1 divide-y divide-slate-200 bg-white lg:grid-cols-12 lg:divide-x lg:divide-y-0"><div class="flex flex-col items-center justify-center bg-slate-50 p-4 lg:col-span-3">${data.diagramSvg}<a href="#tickets" data-open-tickets data-key="${escA(key)}" data-act="${escA(act.name)}" class="mt-2 text-xs font-semibold text-teal-700 hover:underline">Vai ai Modello →</a></div><div class="p-4 text-sm lg:col-span-5"><div class="grid grid-cols-2 gap-x-3 gap-y-3"><div class="text-xs font-bold uppercase text-slate-500">Numero ID</div><div class="font-mono font-semibold text-slate-900">${escA(itemId)}</div><div class="text-xs font-bold uppercase text-slate-500">Creato</div><div class="font-medium text-slate-800">${escA(window.itDate(data.created) || '—')}</div><div class="text-xs font-bold uppercase text-slate-500">Autore</div><div class="font-semibold text-slate-900">${escA(author)}</div><div class="text-xs font-bold uppercase text-slate-500">Programmata</div><div><span class="rounded-full border px-2 py-0.5 text-xs font-semibold ${data.plannedClass || 'border-slate-200 bg-slate-50 text-slate-600'}">${escA(data.planned === 'true' ? 'Sì' : data.planned === 'false' ? 'No' : (data.planned || '—'))}</span></div></div><div class="mt-4 border-t border-slate-100 pt-3"><div class="mb-1 text-xs font-bold uppercase tracking-wider text-slate-600">Tag assegnati:</div><div class="flex flex-wrap items-start gap-2">${(data.tags || []).map((tag, index) => `<span class="max-w-full break-words rounded px-2 py-0.5 text-xs font-medium ${index ? 'border border-teal-100 bg-teal-50 text-teal-700' : 'bg-slate-100 text-slate-700'}">${escA(tag)}</span>`).join('')}</div></div></div><div class="flex min-w-0 flex-col items-start gap-2 self-stretch p-4 lg:col-span-4"><div class="flex min-w-0 flex-wrap items-start gap-2"><span class="inline-flex max-w-full break-words rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">${escA(window.statusLabel(st))}</span><span class="inline-flex max-w-full break-words rounded-full border px-3 py-1 text-xs font-semibold ${priorityStyle}">${escA(window.priorityLabel(priority))}</span></div><div class="w-full border-t border-slate-100 pt-3"><div class="mb-1 text-xs font-bold uppercase tracking-wider text-slate-600">Descrizione</div><p class="whitespace-pre-wrap text-sm text-slate-700">${escA(act.desc || '—')}</p></div></div></div></div>`;
    const itemCardWithCategory = itemCard
        .replace(
            '</span></div></div><div class="mt-4 border-t border-slate-100 pt-3">',
            `</span></div><div class="text-xs font-bold uppercase text-slate-500">Categoria</div><div class="font-medium text-slate-800">${escA(window.manualCategoryLabel(category) || '—')}</div><div class="text-xs font-bold uppercase text-slate-500">Team</div><div class="font-medium text-slate-800">${escA(team)}</div></div><div class="mt-4 border-t border-slate-100 pt-3">`
        );
    return itemCardWithCategory;
}
// ---- Comments / History / Users of ONE Item (stored on the activity itself) ----
// act.comments:[{at,user,text}]  act.history:[{at,user,text}]  act.users:[{name,role}]   (at = 'YYYY-MM-DD HH:MM')
function voceMeta(key, data, act) {
    if (act._ready) return act;
    const author = act.author && act.author !== 'AUTHOR' ? act.author : (data.author || '—');
    act.checklist = activityChecklist(act, key);
    act.comments = act.comments || [];
    act.history = act.history || [{ at: isoOf(act.from || data.created), user: author, text: 'Item creato' }];
    if (!act.users) {
        const u = [{ name: author, role: 'Autore' }], who = assigneeOf(act, key);
        if (who && who !== author) u.push({ name: who, role: 'Assegnatario' });
        act.users = u;
    }
    act._ready = true; return act;
}
const fmtAt = at => { const m = /^(\d{4})-(\d{2})-(\d{2})(?: (\d{2}:\d{2}))?$/.exec(at || ''); return m ? `${m[3]}/${m[2]}/${m[1]}${m[4] ? ' ' + m[4] : ''}` : (at || ''); };
const initials = n => String(n || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?';
window.voceSubTab = 'comments';
function setVoceSubTab(name) {
    window.voceSubTab = name;
    document.querySelectorAll('#voceSubTabs [data-voce-tab]').forEach(b => {
        const on = b.dataset.voceTab === name;
        b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
        b.classList.toggle('border-teal-600', on); b.classList.toggle('text-teal-700', on);
        b.classList.toggle('border-transparent', !on); b.classList.toggle('text-slate-500', !on);
        const pane = document.getElementById('vocePane-' + b.dataset.voceTab); if (pane) pane.classList.toggle('hidden', !on);
    });
}
function renderVoceSide() {
    const v = window.currentVoce, data = v && manualDataDict[v.key]; if (!data) return;
    const act = voceMeta(v.key, data, v.act);
    const avatar = n => `<span class="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-800" aria-hidden="true">${escA(initials(n))}</span>`;
    const cnt = (id, n) => { const el = document.getElementById(id); if (el) el.textContent = n ? '(' + n + ')' : ''; };
    cnt('voceCommentCount', act.comments.length); cnt('voceHistoryCount', act.history.length); cnt('voceUserCount', act.users.length);
    const tasks = Array.isArray(act.checklist) ? act.checklist : [];
    const completed = tasks.filter(task => task.done).length;
    cnt('voceTaskCount', completed ? `${completed}/${tasks.length}` : tasks.length);
    document.getElementById('voceTaskList').innerHTML = tasks.length ? tasks.map(task =>
        `<label class="flex items-start gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"><input type="checkbox" class="mt-0.5 h-4 w-4 rounded border-slate-400 text-teal-600 focus:ring-teal-500" data-voce-task="${escA(task.id)}"${task.done ? ' checked' : ''}><span>${escA(task.text)}</span></label>`).join('')
        : '<p class="text-sm text-slate-500">Nessun task per questo Item.</p>';
    document.getElementById('voceCommentList').innerHTML = act.comments.length ? act.comments.map(c =>
        `<div class="flex gap-3">${avatar(c.user)}<div class="min-w-0 flex-1 rounded-lg bg-slate-50 px-3 py-2"><div class="text-xs text-slate-500"><strong class="text-slate-800">${escA(c.user)}</strong> · ${escA(fmtAt(c.at))}</div><p class="mt-1 whitespace-pre-wrap break-words text-sm text-slate-800">${escA(c.text)}</p></div></div>`).join('')
        : '<p class="text-sm text-slate-500">Nessun commento per questo Item.</p>';
    document.getElementById('voceHistoryList').innerHTML = act.history.slice().reverse().map(h =>
        `<li class="relative"><span class="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-teal-500"></span><div class="text-xs text-slate-500">${escA(fmtAt(h.at))} · ${escA(h.user)}</div><div class="text-sm text-slate-800">${escA(h.text)}</div></li>`).join('');
    document.getElementById('voceUserList').innerHTML = act.users.length ? act.users.map((u, i) =>
        `<li class="flex items-center gap-3 bg-white px-4 py-2.5">${avatar(u.name)}<span class="min-w-0 flex-1 truncate text-sm font-medium text-slate-900">${escA(u.name)}</span><span class="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800">${escA(u.role)}</span><button type="button" data-voce-user-remove="${i}" aria-label="Rimuovi ${escA(u.name)}" class="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke-linecap="round" stroke-width="2"/></svg></button></li>`).join('')
        : '<li class="bg-white px-4 py-3 text-sm text-slate-500">Nessun utente collegato a questo Item.</li>';
    setVoceSubTab(window.voceSubTab);
}
const logVoce = (act, text) => act.history.push({ at: nowStr2(), user: ME, text });
function sendVoceComment() {
    const v = window.currentVoce, data = v && manualDataDict[v.key], input = document.getElementById('voceCommentInput');
    const text = input.value.trim(); if (!data || !text) { input.focus(); return; }
    const act = voceMeta(v.key, data, v.act);
    act.comments.push({ at: nowStr2(), user: ME, text }); logVoce(act, 'Commento aggiunto');
    input.value = ''; renderVoceSide();
}
function addVoceUser() {
    const v = window.currentVoce, data = v && manualDataDict[v.key], input = document.getElementById('voceUserName');
    const name = input.value.trim(); if (!data || !name) { input.focus(); return; }
    const act = voceMeta(v.key, data, v.act), role = document.getElementById('voceUserRole').value;
    if (act.users.some(u => u.name.toLowerCase() === name.toLowerCase())) { input.focus(); return; }
    act.users.push({ name, role }); logVoce(act, `Utente aggiunto: ${name} (${role})`);
    input.value = ''; renderVoceSide();
}
window.currentVoce = null;     // { key, act }
const voceTicketSelection = new Set();
// ---- search boxes (same behaviour as the Manuali search: live filter + clear button) ----
const norm = v => String(v == null ? '' : v).toLowerCase();
function bindSearch(inputId, clearId, onChange) {
    const input = document.getElementById(inputId), clear = document.getElementById(clearId); if (!input) return;
    const sync = () => { if (clear) clear.classList.toggle('hidden', !input.value.trim()); };
    input.addEventListener('input', () => { sync(); onChange(); });
    input.addEventListener('keydown', e => { if (e.key === 'Escape' && input.value) { input.value = ''; sync(); onChange(); } });
    if (clear) clear.addEventListener('click', () => { input.value = ''; sync(); onChange(); input.focus(); });
}
function resetSearch(inputId, clearId) {
    const input = document.getElementById(inputId), clear = document.getElementById(clearId);
    if (input) input.value = ''; if (clear) clear.classList.add('hidden');
}
const searchQ = id => norm((document.getElementById(id) || {}).value).trim();
// indexes of the activities of a manual that match the search text
function visibleActIdx(key) {
    const data = manualDataDict[key]; if (!data) return [];
    const q = searchQ('itemsSearchInput');
    return data.activities.map((a, i) => i).filter(i => {
        if (!q) return true;
        const a = data.activities[i], st = actState(a);
        return norm([a.name, a.desc, a.team, a.author, a.prio, a.priorita, a.categoria, a.from, a.to, dateRange(a),
        window.statusLabel(st === 'INACTIVE' ? 'DEACTIVATED' : st), assigneeOf(a, key)].join(' ')).includes(q);
    });
}
function voceTickets(key, act) {
    if (window.ensureActivityTicket) window.ensureActivityTicket(key, act);
    return (window.TICKETS || []).filter(t => t.manual === key && t.activity === act.name);
}
function renderVoce() {
    const v = window.currentVoce, data = v && manualDataDict[v.key]; if (!data) return;
    const act = v.act, i = data.activities.indexOf(act); if (i < 0) { closeVoceTab(); return; }
    const itemId = act.itemId || `${data.id}-${i + 1}`;
    const set = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    set('voceBadge', data.title); set('voceTitle', act.name); set('voceSubtext', act.desc || '');
    set('tabVoceLabel', 'Item · ' + act.name);
    const card = document.getElementById('voceCard'); if (card) card.innerHTML = activityCardHtml(v.key, data, act, i);
    const allTickets = voceTickets(v.key, act), vq = searchQ('voceSearchInput');
    const tickets = vq ? allTickets.filter(t => norm([t.id, t.title, t.assignee, t.author, t.priority && window.priorityLabel(t.priority), window.statusLabel(t.status), t.due, fmtD(t.due), t.scheduled, t.category, t.team].join(' ')).includes(vq)) : allTickets;
    set('voceTicketCount', vq ? '(' + tickets.length + ' di ' + allTickets.length + ')' : '(' + allTickets.length + ')');
    set('voceTicketCount', vq ? '(' + tickets.length + ' di ' + allTickets.length + ')' : '(' + allTickets.length + ')');
    const box = document.getElementById('voceTicketsContainer'); if (!box) return;
    const prioStyle = p => p === 'HIGH' ? 'bg-rose-50 text-rose-700 border-rose-200' : p === 'MEDIUM' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-slate-50 text-slate-700 border-slate-200';
    const editIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.1 2.1 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>';
    box.innerHTML = tickets.length ? tickets.map(t => `<div class="flex w-full items-stretch bg-white hover:bg-teal-50/70"><button type="button" data-voce-ticket="${escA(t.id)}" aria-label="Apri il ticket #${escA(t.id)}" class="flex min-w-0 flex-1 items-center justify-between gap-3 px-4 py-3 text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-teal-500">${t.snapshot ? `<img src="${escA(t.snapshot)}" alt="" class="h-9 w-12 flex-none rounded border border-slate-200 object-cover">` : ''}<span class="min-w-0 flex-1"><span class="block truncate text-sm font-semibold text-slate-900"><span class="font-mono text-teal-700">#${escA(t.id)}</span> ${escA(t.title || act.name)}</span><span class="block truncate text-xs text-slate-500">${escA(t.assignee || 'Non assegnato')} · Scadenza ${escA(fmtD(t.due) || '—')}</span></span><span class="flex flex-none items-center gap-2"><span class="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800">${escA(window.statusLabel(t.status))}</span>${t.priority ? `<span class="rounded-full border px-2.5 py-0.5 text-xs font-semibold ${prioStyle(t.priority)}">${escA(window.priorityLabel(t.priority))}</span>` : ''}</span></button><button type="button" style="display: none;" data-voce-ticket-edit="${escA(t.id)}" aria-label="Modifica dettagli ticket #${escA(t.id)}" title="Modifica dettagli ticket" class="flex flex-none items-center px-3 text-slate-500 hover:bg-teal-100/60 hover:text-teal-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-teal-500">${editIcon}</button></div>`).join('')
        : '<div class="p-4 text-sm text-slate-500">' + (vq ? 'Nessun ticket corrisponde alla ricerca.' : 'Nessun ticket per questa voce.') + '</div>';

    Array.from(box.children).forEach(row => {
        const openButton = row.querySelector('[data-voce-ticket]');
        if (!openButton) return;
        const id = String(openButton.dataset.voceTicket);
        row.dataset.voceTicketRow = id;
        const label = document.createElement('label');
        label.className = 'flex flex-none items-center px-3 cursor-pointer';
        label.title = 'Seleziona ticket';
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'h-4 w-4 rounded border-slate-400 text-teal-600 focus:ring-teal-500';
        checkbox.dataset.voceTicketSelect = id;
        checkbox.setAttribute('aria-label', `Seleziona ticket #${id}`);
        checkbox.checked = voceTicketSelection.has(id);
        label.appendChild(checkbox);
        row.insertBefore(label, row.firstChild);
    });
    syncVoceTicketSelection(tickets);
    renderVoceSide();
}
function syncVoceTicketSelection(visibleTickets) {
    const selectedVisible = visibleTickets.filter(ticket => voceTicketSelection.has(String(ticket.id))).length;
    const selectAll = document.getElementById('voceTicketSelectAll');
    const viewButton = document.getElementById('voceTicketViewSelected');
    const count = document.getElementById('voceTicketSelectionCount');
    if (selectAll) {
        selectAll.checked = visibleTickets.length > 0 && selectedVisible === visibleTickets.length;
        selectAll.indeterminate = selectedVisible > 0 && selectedVisible < visibleTickets.length;
        selectAll.disabled = visibleTickets.length === 0;
    }
    if (viewButton) viewButton.disabled = voceTicketSelection.size === 0;
    if (count) count.textContent = voceTicketSelection.size ? `${voceTicketSelection.size} selezionati` : '';
}
function keepTableHorizontalScrollbarVisible(tab, table) {
    const wrap = table.closest('.table-wrap');
    if (!wrap) return;
    wrap.style.maxHeight = 'calc(100vh - 180px)';
    wrap.style.overflow = 'auto';
    wrap.style.overscrollBehavior = 'contain';
    table.tHead.querySelectorAll('th').forEach(cell => {
        cell.style.position = 'sticky';
        cell.style.top = '0';
        cell.style.zIndex = '1';
    });
}
function closeInPageTable() {
    const dialog = document.getElementById('inPageTableDialog');
    if (dialog && dialog.open) dialog.close();
}
function openInPageTable(title) {
    let dialog = document.getElementById('inPageTableDialog');
    if (!dialog) {
        dialog = document.createElement('dialog');
        dialog.id = 'inPageTableDialog';
        dialog.setAttribute('aria-labelledby', 'inPageTableTitle');
        dialog.style.cssText = 'width:calc(100vw - 32px);height:calc(100vh - 32px);max-width:none;max-height:none;margin:auto;padding:0;border:1px solid #cbd5e1;border-radius:12px;box-shadow:0 24px 70px rgb(15 23 42 / .3);overflow:hidden;color:#1e293b';
        const header = document.createElement('header');
        header.style.cssText = 'height:52px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 16px;border-bottom:1px solid #e2e8f0;background:#fff';
        const heading = document.createElement('h2');
        heading.id = 'inPageTableTitle';
        heading.style.cssText = 'margin:0;font:600 14px Arial,sans-serif';
        const close = document.createElement('button');
        close.type = 'button';
        close.textContent = 'Chiudi';
        close.setAttribute('aria-label', 'Chiudi la tabella');
        close.style.cssText = 'padding:7px 12px;border:1px solid #cbd5e1;border-radius:7px;background:#fff;color:#334155;font:600 13px Arial,sans-serif;cursor:pointer';
        close.addEventListener('click', closeInPageTable);
        header.append(heading, close);
        const frame = document.createElement('iframe');
        frame.title = 'Tabella selezionata';
        frame.style.cssText = 'display:block;width:100%;height:calc(100% - 52px);border:0';
        dialog.append(header, frame);
        dialog.addEventListener('click', event => {
            if (event.target === dialog) closeInPageTable();
        });
        document.body.appendChild(dialog);
    }
    dialog.querySelector('#inPageTableTitle').textContent = title;
    if (!dialog.open) dialog.showModal();
    return dialog.querySelector('iframe').contentWindow;
}
function makeTicketTableRowsClickable(table, source = 'manual') {
    table.tBodies[0].addEventListener('click', event => {
        if (event.target.closest('button, input, select, a')) return;
        const row = event.target.closest('tr[data-ticket-id]');
        if (row && window.openTicketPage) {
            closeInPageTable();
            window.openTicketPage(row.dataset.ticketId, source);
        }
    });
    table.tBodies[0].addEventListener('keydown', event => {
        const row = event.target.closest('tr[data-ticket-id]');
        if (!row || !['Enter', ' '].includes(event.key)) return;
        event.preventDefault();
        if (window.openTicketPage) {
            closeInPageTable();
            window.openTicketPage(row.dataset.ticketId, source);
        }
    });
    table.querySelectorAll('tbody tr[data-ticket-id]').forEach(row => {
        row.tabIndex = 0;
        row.classList.add('clickable-table-row');
        row.title = `Apri il ticket #${row.dataset.ticketId}`;
        row.setAttribute('aria-label', `Apri il ticket #${row.dataset.ticketId}`);
    });
}
function addCalendarDateFilter(table, column, label, getRange, applyFilters) {
    const doc = table.ownerDocument;
    const tools = table.tHead.rows[0].cells[column].querySelector('.column-tools');
    const button = doc.createElement('button');
    button.type = 'button';
    button.className = 'calendar-filter-button';
    button.setAttribute('aria-label', `Filtra ${label} per data`);
    button.title = `Filtra ${label} per data`;
    button.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></svg>';
    const input = doc.createElement('input');
    input.type = 'date';
    input.className = 'calendar-filter-input';
    input.setAttribute('aria-label', `Scegli una data per ${label}`);
    input.hidden = true;
    const clear = doc.createElement('button');
    clear.type = 'button';
    clear.className = 'calendar-filter-clear';
    clear.textContent = '×';
    clear.setAttribute('aria-label', `Azzera filtro data ${label}`);
    clear.hidden = true;
    tools.append(button, input, clear);
    button.addEventListener('click', () => {
        input.hidden = false;
        input.focus();
        if (typeof input.showPicker === 'function') input.showPicker();
        else input.click();
    });
    input.addEventListener('change', () => {
        button.classList.toggle('active', Boolean(input.value));
        clear.hidden = !input.value;
        applyFilters();
    });
    clear.addEventListener('click', () => {
        input.value = '';
        input.hidden = true;
        button.classList.remove('active');
        clear.hidden = true;
        applyFilters();
    });
    return row => {
        if (!input.value) return true;
        const { start, end } = getRange(row);
        return Boolean(start || end) && (!start || start <= input.value) && (!end || end >= input.value);
    };
}
function openSelectedVoceTicketsTable(key, activity, selectedTickets) {
    const data = manualDataDict[key];
    const tab = openInPageTable(`Ticket selezionati · ${data.title}`);
    const esc = value => escA(value == null || value === '' ? '—' : value);
    const columns = ['ID', 'Titolo', 'Assegnatario', 'Autore', 'Stato', 'Priorità', 'Scadenza', 'Categoria', 'Team'];
    const dueUrgency = due => {
        if (!due) return { className: 'due-none', label: 'Nessuna scadenza' };
        const dueDate = new Date(`${due}T00:00:00`);
        if (Number.isNaN(dueDate.getTime())) return { className: 'due-none', label: 'Scadenza non valida' };
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const daysLeft = Math.ceil((dueDate - today) / 864e5);
        if (daysLeft < 20) return {
            className: 'due-urgent',
            label: daysLeft < 0 ? `Scaduto da ${-daysLeft} gg` : `Scade tra ${daysLeft} gg`
        };
        if (daysLeft <= 40) return { className: 'due-upcoming', label: `Scade tra ${daysLeft} gg` };
        return { className: 'due-later', label: `Scade tra ${daysLeft} gg` };
    };
    const rows = selectedTickets.map(ticket => {
        const urgency = dueUrgency(ticket.due);
        return `<tr data-ticket-id="${esc(ticket.id)}" data-due="${escA(ticket.due || '')}">${[
            ticket.id,
            ticket.title || activity.name,
            ticket.assignee || 'Non assegnato',
            ticket.author,
            window.statusLabel(ticket.status),
            window.priorityLabel(ticket.priority || ''),
            fmtD(ticket.due),
            window.manualCategoryLabel(ticket.category || ''),
            ticket.team
        ].map((value, index) => `<td${index === 6 ? ` class="${urgency.className}" title="${escA(urgency.label)}"` : ''}>${esc(value)}</td>`).join('')}</tr>`;
    }).join('');
    tab.document.open();
    tab.document.write(`<!doctype html>
        <html lang="it">
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>Ticket selezionati · ${esc(data.title)}</title>
            <style>
                * { box-sizing: border-box; }
                body { margin: 0; padding: 2rem 2rem 2.5rem; color: #1e293b; font: 14px Arial, sans-serif; }
                h1 { margin: 0 0 .4rem; font-size: 1.35rem; }
                p { margin: 0 0 1.25rem; color: #64748b; }
                .table-wrap { overflow-x: auto; border: 1px solid #cbd5e1; border-radius: .65rem; }
                .table-scrollbar-fixed { position: fixed; z-index: 20; right: 2rem; bottom: 0; left: 2rem; height: 18px; overflow-x: auto; overflow-y: hidden; border: 1px solid #cbd5e1; border-radius: 4px 4px 0 0; background: #f1f5f9; }
                .table-scrollbar-fixed { display: none; }
                .table-scrollbar-spacer { height: 1px; }
                .clickable-table-row { cursor: pointer; }
                .clickable-table-row:hover { background: #f0fdfa; }
                .clickable-table-row:focus-visible { outline: 2px solid #0d9488; outline-offset: -2px; }
                @media (max-width: 600px) { .table-scrollbar-fixed { right: .5rem; left: .5rem; } }
                table { width: 100%; border-collapse: collapse; min-width: 900px; }
                th, td { padding: .65rem; border-bottom: 1px solid #e2e8f0; text-align: left; vertical-align: top; }
                th { min-width: 125px; background: #f1f5f9; color: #334155; font-size: .75rem; text-transform: uppercase; }
                th:nth-child(2) { min-width: 190px; }
                .column-tools { display: flex; gap: .3rem; margin: .45rem 0; }
                .column-tools button { padding: .25rem .4rem; border: 1px solid #cbd5e1; border-radius: .3rem; background: white; color: #334155; font-size: .65rem; cursor: pointer; }
                .column-tools .calendar-filter-button { display: inline-flex; align-items: center; justify-content: center; }
                .column-tools .calendar-filter-button.active { color: #0d9488; border-color: #0d9488; }
                .column-tools .calendar-filter-input { width: 125px; padding: .25rem; border: 1px solid #cbd5e1; border-radius: .3rem; font-size: .7rem; }
                .column-tools .calendar-filter-clear { padding: .1rem .35rem; font-size: .9rem; }
                th input { width: 100%; padding: .4rem; border: 1px solid #cbd5e1; border-radius: .3rem; font-size: .75rem; text-transform: none; }
                th input.calendar-filter-input { width: 125px; }
                .table-wrap { max-height: calc(100vh - 180px); overflow: auto; overscroll-behavior: contain; background: #fff; border: 1px solid #cbd5e1; border-radius: 8px; }
                table { width: 100%; table-layout: fixed; border-collapse: collapse; color: #1f2328; font: 13px Inter, Arial, sans-serif; }
                th { position: sticky; top: 0; z-index: 2; height: 48px; min-width: 125px; padding: 8px 12px; background: #fff; color: #1e293b; border-bottom: 2px solid #cbd5e1; text-align: left; vertical-align: middle; font-size: 14px; font-weight: 700; letter-spacing: .025em; text-transform: none; }
                td { height: 52px; padding: 8px 12px; border-bottom: 1px solid #e2e8f0; color: #334155; text-align: left; vertical-align: middle; font-size: 13px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
                tbody tr:hover td { background: #fafafa; }
                td.due-urgent, tbody tr:hover td.due-urgent { background: #ffe4e6; color: #9f1239; }
                td.due-upcoming, tbody tr:hover td.due-upcoming { background: #fef3c7; color: #92400e; }
                td.due-later, tbody tr:hover td.due-later { background: #d1fae5; color: #065f46; }
                td.due-none, tbody tr:hover td.due-none { background: #f1f5f9; color: #64748b; }
                .kg.kpm { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin: 12px 0 16px; }
                .kg.kpm .kp { display: block; min-width: 0; min-height: 84px; padding: 8px 12px 8px 14px; position: relative; border: 1.5px solid #cbd5e1; border-radius: 10px; border-bottom: 1px solid #00b8b1; background: #fff; color: #1e293b; text-align: left; cursor: pointer; box-shadow: 0 5px 9px -9px rgba(0, 104, 95, .42); }
                .kg.kpm .kp::before { content: ""; position: absolute; top: 9px; bottom: 9px; left: 0; width: 4px; border-radius: 0 3px 3px 0; background: var(--c, #0d9488); }
                .kg.kpm .kp:hover, .kg.kpm .kp.act { border-color: var(--c, #0d9488); background: #f0fdfa; }
                .kg.kpm .kp .l { display: block; color: #475569; font-size: 12px; font-weight: 700; letter-spacing: .03em; }
                .kg.kpm .kp .big { display: block; margin-top: 3px; font-size: 19px; font-weight: 700; line-height: 1.35; overflow-wrap: anywhere; }
                .kg.kpm .kp > span:last-child { display: block; margin-top: 3px; color: #64748b; font-size: 11px; }
                .kg.kpm .kp:disabled { cursor: default; opacity: .6; }
                .kg.kpm .kp:focus-visible { outline: 2px solid #0d9488; outline-offset: 2px; }
                @media (max-width: 600px) { .kg.kpm { grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); } }
                .due-legend { display: flex; flex-wrap: wrap; gap: .35rem .8rem; margin-top: .5rem; font-size: .75rem; }
                .due-legend span { display: inline-flex; align-items: center; gap: .3rem; }
                .due-legend i { width: .65rem; height: .65rem; border-radius: 50%; }
                .due-legend-urgent { background: #e11d48; }
                .due-legend-upcoming { background: #facc15; }
                .due-legend-later { background: #10b981; }
                .due-legend-none { background: #cbd5e1; }
                .column-tools { display: flex; align-items: center; gap: .3rem; margin: .4rem 0; }
                .column-tools button { padding: .25rem .4rem; border: 1px solid #cbd5e1; border-radius: .3rem; background: #fff; color: #475569; font-size: .65rem; cursor: pointer; }
                .column-tools button:hover { background: #f1f5f9; color: #0f766e; }
                th input { width: 100%; padding: .4rem; border: 1px solid #cbd5e1; border-radius: .4rem; background: #fff; color: #334155; font: 12px Inter, Arial, sans-serif; text-transform: none; }
                th input:focus-visible, .column-tools button:focus-visible { outline: 2px solid #0d9488; outline-offset: 1px; }
                tr:last-child td { border-bottom: 0; }
        ${window.TicketCalendar ? window.TicketCalendar.css : ''}
            </style>
        </head>
        <body>
            <h1>Ticket selezionati</h1>
            <p>${esc(data.title)} · ${esc(activity.name)} · ${selectedTickets.length} ticket
                <span class="due-legend"><span><i class="due-legend-urgent"></i>Entro 19 giorni / scaduto</span><span><i class="due-legend-upcoming"></i>20–40 giorni</span><span><i class="due-legend-later"></i>Oltre 40 giorni</span><span><i class="due-legend-none"></i>Senza scadenza</span></span>
            </p>
            <div class="kg kpm" id="selectedVoceTicketKpis" aria-label="Riepilogo ticket selezionati"></div>
        <div id="ticketCalendarHost"></div>
            <div class="table-wrap">
                <table id="selectedVoceTicketsTable">
                    <thead><tr>${columns.map((label, index) => `<th scope="col">${label}
                        <div class="column-tools">
                            <button type="button" data-sort-col="${index}" data-sort-order="asc" aria-label="Ordina ${label} da A a Z">A–Z</button>
                            <button type="button" data-sort-col="${index}" data-sort-order="desc" aria-label="Ordina ${label} da Z a A">Z–A</button>
                        </div>
                        <input type="search" data-filter-col="${index}" aria-label="Filtra ${label}" placeholder="Cerca...">
                    </th>`).join('')}</tr></thead>
                    <tbody>${rows}<tr id="selectedVoceTicketsEmpty" hidden><td colspan="${columns.length}">Nessun ticket corrisponde ai filtri.</td></tr></tbody>
                </table>
            </div>
        </body>
        </html>`);
    tab.document.close();
    const table = tab.document.getElementById('selectedVoceTicketsTable');
    keepTableHorizontalScrollbarVisible(tab, table);
    makeTicketTableRowsClickable(table, 'voce');
    const tbody = table.tBodies[0], emptyRow = tab.document.getElementById('selectedVoceTicketsEmpty');
    const dataRows = () => [...tbody.rows].filter(row => row !== emptyRow);
    const ticketsById = new Map(selectedTickets.map(ticket => [String(ticket.id), ticket]));
    const isClosed = ticket => /closed|chius|complet|deleted|eliminat/i.test(String(ticket.status || ''));
    const daysLeft = ticket => {
        const due = /^(\d{4})-(\d{2})-(\d{2})/.exec(ticket.due || '');
        if (!due) return null;
        const date = new Date(Number(due[1]), Number(due[2]) - 1, Number(due[3]));
        if (Number.isNaN(date.getTime())) return null;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return Math.ceil((date - today) / 864e5);
    };
    const openTickets = selectedTickets.filter(ticket => !isClosed(ticket));
    const closedTickets = selectedTickets.filter(isClosed);
    const overdueTickets = openTickets.filter(ticket => daysLeft(ticket) !== null && daysLeft(ticket) < 0);
    const nextTicket = openTickets.filter(ticket => daysLeft(ticket) !== null)
        .sort((a, b) => daysLeft(a) - daysLeft(b) || Number(a.id) - Number(b.id))[0] || null;
    const nextLabel = nextTicket ? `#${nextTicket.id} ${nextTicket.title || activity.name}` : '—';
    const nextDetail = nextTicket
        ? daysLeft(nextTicket) < 0 ? `Scaduto da ${-daysLeft(nextTicket)} gg` : `Scade tra ${daysLeft(nextTicket)} gg`
        : 'Nessuna scadenza aperta';
    let kpiMode = 'all';
    const kpiFilters = {
        all: () => true,
        open: ticket => !isClosed(ticket),
        closed: ticket => isClosed(ticket),
        overdue: ticket => !isClosed(ticket) && daysLeft(ticket) !== null && daysLeft(ticket) < 0,
        next: ticket => Boolean(nextTicket && String(ticket.id) === String(nextTicket.id))
    };
    const kpiBox = tab.document.getElementById('selectedVoceTicketKpis');
    const kpiCard = (key, color, label, value, detail, disabled = false) =>
        `<button type="button" class="kp${kpiMode === key ? ' act' : ''}" style="--c:${color}" data-kpi-filter="${key}" aria-pressed="${kpiMode === key}"${disabled ? ' disabled' : ''}><span class="l">${esc(label)}</span><span class="big">${esc(value)}</span><span>${esc(detail)}</span></button>`;
    kpiBox.innerHTML =
        kpiCard('all', '#0d9488', 'TICKET TOTALI', selectedTickets.length, 'ticket selezionati') +
        kpiCard('open', '#10b981', 'TICKET APERTI', openTickets.length, 'non ancora completati') +
        kpiCard('closed', '#64748b', 'TICKET CHIUSI', closedTickets.length, 'completati') +
        kpiCard('overdue', '#e11d48', 'TICKET SCADUTI', overdueTickets.length, 'aperti oltre la scadenza', overdueTickets.length === 0) +
        kpiCard('next', '#f59e0b', 'PROSSIMA SCADENZA', nextLabel, nextDetail, !nextTicket);
    // calendar: due date of a ticket as YYYY-MM-DD (the calendar filters the table on a day)
    let dayFilterKey = null;
    const calendarDate = ticket => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(ticket.due || ''); return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null; };
    const calendarDueKey = ticket => { const d = calendarDate(ticket); return d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` : null; };
    let calendarFilters = [];
    const applyFilters = () => {
        const filters = [...table.querySelectorAll('[data-filter-col]')];
        let visible = 0;
        dataRows().forEach(row => {
            const matches = kpiFilters[kpiMode](ticketsById.get(String(row.dataset.ticketId))) &&
            (!dayFilterKey || calendarDueKey(ticketsById.get(String(row.dataset.ticketId))) === dayFilterKey) &&
                calendarFilters.every(matchesDate => matchesDate(row)) && filters.every(input => !input.value.trim() ||
                    row.cells[Number(input.dataset.filterCol)].textContent.toLocaleLowerCase('it').includes(input.value.trim().toLocaleLowerCase('it')));
            row.hidden = !matches;
            if (matches) visible++;
        });
        emptyRow.hidden = visible > 0;
    };
    // Calendar "Gestione Ticket & Scadenze" behind a button: the due dates of these tickets; a click on a day filters the table
    if (window.TicketCalendar) {
        window.TicketCalendar.mount({
            host: table.ownerDocument.getElementById('ticketCalendarHost'),
            tickets: selectedTickets,
            info: ticket => ({ id: ticket.id, title: ticket.title || activity.name, date: calendarDate(ticket), closed: isClosed(ticket), inProgress: /\b(attivo|in corso)\b/i.test(window.statusLabel(ticket.status)), meta: `${ticket.assignee || 'Non assegnato'} · ${window.statusLabel(ticket.status)}`, tag: ticket.category || '', calendar: ticket.team || ticket.activity || 'Calendario' }),
            onDay: key => { dayFilterKey = key; applyFilters(); },
            onPick: id => {
                const row = table.querySelector(`tr[data-ticket-id="${id}"]`);
                if (!row || row.hidden) return;
                row.scrollIntoView({ block: 'center', behavior: 'smooth' });
                row.classList.remove('cal-flash');
                void row.offsetWidth;
                row.classList.add('cal-flash');
            },
            // "+ Nuovo Ticket": the ticket is saved in the data of the page and the popup is reloaded with it
            create: { activities: [activity.name], defaultActivity: activity.name, people: calendarPeople(), make: values => createTicketFromCalendar(key, values) },
            onCreated: (ticket, state) => {
                window.TicketCalendar.restore = state;
                openSelectedVoceTicketsTable(key, activity, [...selectedTickets, ticket]);
            }
        });
    }
    kpiBox.addEventListener('click', event => {
        const button = event.target.closest('[data-kpi-filter]');
        if (!button || button.disabled) return;
        kpiMode = button.dataset.kpiFilter;
        kpiBox.querySelectorAll('[data-kpi-filter]').forEach(card => {
            const active = card === button;
            card.classList.toggle('act', active);
            card.setAttribute('aria-pressed', String(active));
        });
        applyFilters();
    });
    calendarFilters = [addCalendarDateFilter(table, 6, 'Scadenza', row => ({ start: row.dataset.due, end: row.dataset.due }), applyFilters)];
    table.addEventListener('input', event => {
        if (event.target.matches('[data-filter-col]')) applyFilters();
    });
    table.tHead.addEventListener('click', event => {
        const button = event.target.closest('[data-sort-col]');
        if (!button) return;
        const column = Number(button.dataset.sortCol), direction = button.dataset.sortOrder === 'desc' ? -1 : 1;
        dataRows().sort((a, b) => direction * a.cells[column].textContent.trim().localeCompare(
            b.cells[column].textContent.trim(), 'it', { numeric: true, sensitivity: 'base' }
        )).forEach(row => tbody.appendChild(row));
        applyFilters();
    });
}
window.openVoce = function (key, actOrIndex) {
    const data = manualDataDict[key]; if (!data) return false;
    const act = typeof actOrIndex === 'number' ? data.activities[actOrIndex] : actOrIndex;
    if (!act || data.activities.indexOf(act) < 0) return false;
    if (!window.currentVoce || window.currentVoce.act !== act) {
        resetSearch('voceSearchInput', 'voceSearchClearBtn');
        voceTicketSelection.clear();
    }
    window.currentVoce = { key, act };
    window.voceTabVisible = true;
    const tab = document.getElementById('tab-btn-voce'); if (tab) tab.classList.remove('hidden');
    renderVoce();
    switchView('panel-voce');
    return true;
};
// hides the Voce tab (when its manual changes, its Voce is removed, or the user goes back)
function closeVoceTab() {
    window.currentVoce = null; window.voceTabVisible = false;
    voceTicketSelection.clear();
    const tab = document.getElementById('tab-btn-voce'); if (tab) tab.classList.add('hidden');
    const panel = document.getElementById('panel-voce');
    if (panel && !panel.classList.contains('hidden')) switchView('panel-items');
}
document.addEventListener('keydown', e => {
    if (e.target.id === 'voceCommentInput' && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); sendVoceComment(); return; }
    if (e.target.id === 'voceUserName' && e.key === 'Enter') { e.preventDefault(); addVoceUser(); return; }
    const tab = e.target.closest && e.target.closest('#voceSubTabs [data-voce-tab]');
    if (!tab || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const tabs = [...document.querySelectorAll('#voceSubTabs [data-voce-tab]')], i = tabs.indexOf(tab);
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    setVoceSubTab(next.dataset.voceTab); next.focus();
});
bindSearch('itemsSearchInput', 'itemsSearchClearBtn', () => { actSel.clear(); if (window.currentManualKey) renderActivities(window.currentManualKey); });
bindSearch('voceSearchInput', 'voceSearchClearBtn', () => renderVoce());
window.refreshVoce = function () { if (window.voceTabVisible) renderVoce(); };
document.addEventListener('change', e => {
    const v = window.currentVoce;
    if (!v) return;
    const query = searchQ('voceSearchInput');
    const allTickets = voceTickets(v.key, v.act);
    const visibleTickets = allTickets.filter(ticket =>
        !query || norm([ticket.id, ticket.title, ticket.assignee, ticket.author, ticket.priority && window.priorityLabel(ticket.priority), window.statusLabel(ticket.status), ticket.due, fmtD(ticket.due), ticket.scheduled, ticket.category, ticket.team].join(' ')).includes(query)
    );
    if (e.target.id === 'voceTicketSelectAll') {
        visibleTickets.forEach(ticket => {
            const id = String(ticket.id);
            if (e.target.checked) voceTicketSelection.add(id);
            else voceTicketSelection.delete(id);
        });
        renderVoce();
        return;
    }
    const checkbox = e.target.closest('#voceTicketsContainer [data-voce-ticket-select]');
    if (!checkbox) return;
    const id = String(checkbox.dataset.voceTicketSelect);
    if (checkbox.checked) voceTicketSelection.add(id);
    else voceTicketSelection.delete(id);
    syncVoceTicketSelection(visibleTickets);
});
document.addEventListener('click', e => {
    const open = e.target.closest('#itemActivitiesContainer [data-activity-open]');
    if (open) {
        const key = window.currentManualKey, activity = Number(open.dataset.activityOpen);
        if (window.openVoce) window.openVoce(key, activity);
        return;
    }
    if (e.target.closest('#voceBack')) { switchView('panel-items'); return; }
    const sub = e.target.closest('#voceSubTabs [data-voce-tab]'); if (sub) { setVoceSubTab(sub.dataset.voceTab); return; }
    if (e.target.closest('#voceCommentSend')) { sendVoceComment(); return; }
    if (e.target.closest('#voceUserAdd')) { addVoceUser(); return; }
    if (e.target.closest('#voceTicketViewSelected')) {
        const v = window.currentVoce;
        if (v) {
            const selected = voceTickets(v.key, v.act).filter(ticket => voceTicketSelection.has(String(ticket.id)));
            openSelectedVoceTicketsTable(v.key, v.act, selected);
        }
        return;
    }
    const rm = e.target.closest('#voceUserList [data-voce-user-remove]');
    if (rm) {
        const v = window.currentVoce, data = v && manualDataDict[v.key];
        if (data) { const act = voceMeta(v.key, data, v.act), u = act.users.splice(Number(rm.dataset.voceUserRemove), 1)[0]; if (u) logVoce(act, `Utente rimosso: ${u.name}`); renderVoceSide(); }
        return;
    }
    const edit = e.target.closest('#voceTicketsContainer [data-voce-ticket-edit]');
    if (edit) { if (window.editTicketDetails) window.editTicketDetails(edit.dataset.voceTicketEdit, renderVoce); return; }
    const tk = e.target.closest('#voceTicketsContainer [data-voce-ticket]');
    if (tk && window.openTicketPage) window.openTicketPage(tk.dataset.voceTicket, 'voce');
});

function renderActivities(key) {
    const data = manualDataDict[key], box = document.getElementById('itemActivitiesContainer'); if (!data || !box) return;
    const shown = visibleActIdx(key), q = searchQ('itemsSearchInput');
    box.innerHTML = shown.length ? shown.map(i => {
        const act = data.activities[i];
        const st = actState(act), del = st === 'DELETED', badge = st === 'INACTIVE' ? window.statusLabel('DEACTIVATED') : del ? window.statusLabel('DELETED') : '';
        return `<article class="overflow-hidden rounded-xl bg-white shadow-sm hover:bg-teal-50/70 ${st !== 'ACTIVE' ? ' bg-slate-50' : ''}${del ? ' opacity-70' : ''}" data-activity-item="${i}"><div class="flex items-center gap-2 p-2"><label class="flex flex-none items-center justify-center px-2 cursor-pointer" title="Seleziona"><input type="checkbox" class="act-check w-4 h-4 rounded text-teal-600 focus:ring-teal-500 border-slate-500 cursor-pointer" data-i="${i}" aria-label="Seleziona ${escA(act.name)}"${actSel.has(i) ? ' checked' : ''}></label><button type="button" data-activity-open="${i}" aria-label="Apri la Item ${escA(act.name)}" class="flex min-w-0 flex-1 items-center justify-between gap-3 rounded-lg px-3 py-2 text-left hover:bg-teal-50/70 focus:outline-none focus:ring-2 focus:ring-teal-500"><span class="min-w-0"><span class="block truncate text-sm font-semibold text-slate-900${del ? ' line-through' : ''}">${escA(act.name)}${badge ? ` <span class="ml-2 rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-bold uppercase text-slate-600">${badge}</span>` : ''}</span><span class="block truncate text-xs text-slate-500">${escA(act.desc || '')}</span></span><span class="flex flex-none items-center gap-2 text-xs text-slate-500"><span>${escA(dateRange(act))}</span><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg></span></button></div></article>`;
    }).join('') : (q ? '<div class="p-4 text-sm text-slate-500">Nessuna voce corrisponde alla ricerca.</div>' : '<div class="p-4 text-sm text-slate-500">Nessuna attività. Usa “+ Aggiungi” per crearne una.</div>');
    const live = data.activities.filter(a => actState(a) !== 'DELETED').length;
    const dc = document.getElementById('detailsCount'); if (dc) dc.textContent = '(' + live + ')';
    syncActToolbar(key);
}
function syncActToolbar(key) {
    const data = manualDataDict[key]; if (!data) return;
    const shownIdx = visibleActIdx(key), sel = Array.from(actSel).filter(i => data.activities[i] && shownIdx.includes(i)), acts = sel.map(i => data.activities[i]);
    const live = acts.filter(a => actState(a) !== 'DELETED'), allDel = acts.length > 0 && live.length === 0, allOff = live.length > 0 && live.every(a => actState(a) === 'INACTIVE');
    const set = (id, label, dis) => { const b = document.getElementById(id); if (b) { b.textContent = label; b.disabled = dis; } };
    set('actDeact', allOff ? 'Attiva' : 'Disattiva', live.length === 0);
    set('actModify', 'Modifica', !(acts.length === 1 && live.length === 1));
    set('actViewSelected', 'Visualizza tabella', acts.length < 1);
    set('voceTicketViewSelected', 'Visualizza tabella', acts.length < 1);
    const all = document.getElementById('actSelAll'), n = shownIdx.length;
    if (all) { all.checked = n > 0 && sel.length === n; all.indeterminate = sel.length > 0 && sel.length < n; all.disabled = n === 0; }
    const c = document.getElementById('actSelCount'); if (c) c.textContent = sel.length ? sel.length + ' selezionate' : '';
}
function openSelectedActivityTicketsTable(key, activities) {
    const data = manualDataDict[key];
    const tab = openInPageTable(`Ticket degli Item selezionati · ${data.title}`);
    const esc = value => escA(value == null || value === '' ? '—' : value);
    const selectedTickets = activities.flatMap(activity =>
        voceTickets(key, activity).map(ticket => ({ activity, ticket }))
    );
    const dueUrgency = due => {
        if (!due) return { className: 'due-none', label: 'Nessuna scadenza' };
        const dueDate = new Date(`${due}T00:00:00`);
        if (Number.isNaN(dueDate.getTime())) return { className: 'due-none', label: 'Scadenza non valida' };
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const daysLeft = Math.ceil((dueDate - today) / 864e5);
        if (daysLeft < 20) return { className: 'due-urgent', label: daysLeft < 0 ? `Scaduto da ${-daysLeft} gg` : `Scade tra ${daysLeft} gg` };
        if (daysLeft <= 40) return { className: 'due-upcoming', label: `Scade tra ${daysLeft} gg` };
        return { className: 'due-later', label: `Scade tra ${daysLeft} gg` };
    };
    const columns = ['Attività', 'ID Ticket', 'Titolo', 'Descrizione', 'Assegnatario', 'Autore', 'Stato', 'Priorità', 'Data Da-a', 'Programmata', 'Categoria', 'Team'];
    const rows = selectedTickets.map(({ activity, ticket }) => `<tr data-ticket-id="${esc(ticket.id)}" data-scheduled="${escA(ticket.scheduled || '')}" data-due="${escA(ticket.due || '')}">${[
        activity.name,
        ticket.id,
        ticket.title || activity.name,
        ticket.description || ticket.result,
        ticket.assignee || 'Non assegnato',
        ticket.author,
        window.statusLabel(ticket.status),
        window.priorityLabel(ticket.priority || ''),
        `${fmtD(ticket.scheduled) || '—'} - ${fmtD(ticket.due) || '—'}`,
        /^(true|si|sì|yes|1)$/i.test(String(ticket.planned).trim()) ? 'Sì' : 'No',
        ticket.category,
        ticket.team
    ].map((value, index) => `<td${index === 8 ? ` class="${dueUrgency(ticket.due).className}" title="${escA(dueUrgency(ticket.due).label)}"` : ''}>${esc(value)}</td>`).join('')}</tr>`).join('');
    tab.document.open();
    tab.document.write(`<!doctype html>
        <html lang="it">
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>Attività selezionate · ${esc(data.title)}</title>
            <style>
                * { box-sizing: border-box; }
                body { margin: 0; padding: 2rem 2rem 2.5rem; color: #1e293b; font: 14px Arial, sans-serif; }
                h1 { margin: 0 0 .4rem; font-size: 1.35rem; }
                p { margin: 0 0 1.25rem; color: #64748b; }
                .table-wrap { overflow-x: auto; border: 1px solid #cbd5e1; border-radius: .65rem; }
                .table-scrollbar-fixed { position: fixed; z-index: 20; right: 2rem; bottom: 0; left: 2rem; height: 18px; overflow-x: auto; overflow-y: hidden; border: 1px solid #cbd5e1; border-radius: 4px 4px 0 0; background: #f1f5f9; }
                .table-scrollbar-fixed { display: none; }
                .table-scrollbar-spacer { height: 1px; }
                .clickable-table-row { cursor: pointer; }
                .clickable-table-row:hover { background: #f0fdfa; }
                .clickable-table-row:focus-visible { outline: 2px solid #0d9488; outline-offset: -2px; }
                @media (max-width: 600px) { .table-scrollbar-fixed { right: .5rem; left: .5rem; } }
                table { width: 100%; border-collapse: collapse; min-width: 1100px; }
                th, td { padding: .65rem; border-bottom: 1px solid #e2e8f0; text-align: left; vertical-align: top; }
                th { min-width: 135px; background: #f1f5f9; color: #334155; font-size: .75rem; text-transform: uppercase; }
                th:first-child, th:nth-child(3), th:nth-child(4) { min-width: 190px; }
                .column-tools { display: flex; gap: .3rem; margin: .45rem 0; }
                .column-tools button { padding: .25rem .4rem; border: 1px solid #cbd5e1; border-radius: .3rem; background: white; color: #334155; font-size: .65rem; cursor: pointer; }
                .column-tools button:hover { background: #e2e8f0; }
                .column-tools .calendar-filter-button { display: inline-flex; align-items: center; justify-content: center; padding: .25rem; }
                .column-tools .calendar-filter-button.active { color: #0d9488; border-color: #0d9488; }
                .column-tools .calendar-filter-input { width: 125px; padding: .25rem; border: 1px solid #cbd5e1; border-radius: .3rem; font-size: .7rem; }
                .column-tools .calendar-filter-clear { padding: .1rem .35rem; font-size: .9rem; }
                th input { width: 100%; padding: .4rem; border: 1px solid #cbd5e1; border-radius: .3rem; font-size: .75rem; text-transform: none; }
                th input.calendar-filter-input { width: 125px; }
                .table-wrap { max-height: calc(100vh - 180px); overflow: auto; overscroll-behavior: contain; background: #fff; border: 1px solid #cbd5e1; border-radius: 8px; }
                table { width: 100%; table-layout: fixed; border-collapse: collapse; color: #1f2328; font: 13px Inter, Arial, sans-serif; }
                th { position: sticky; top: 0; z-index: 2; height: 48px; min-width: 135px; padding: 8px 12px; background: #fff; color: #1e293b; border-bottom: 2px solid #cbd5e1; text-align: left; vertical-align: middle; font-size: 18px; font-weight: 700; letter-spacing: .025em; text-transform: none; }
                td { height: 52px; padding: 8px 12px; border-bottom: 1px solid #e2e8f0;  color: #334155; text-align: left; vertical-align: middle; font-size: 13px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
                tbody tr:hover td { background: #fafafa; color:#334155; }
                .column-tools { display: flex; align-items: center; gap: .3rem; margin: .4rem 0; }
                .column-tools button { padding: .25rem .4rem; border: 1px solid #cbd5e1; border-radius: .3rem; background: #fff; color: #475569; font-size: .65rem; cursor: pointer; }
                .column-tools button:hover { background: #f1f5f9; color: #0f766e; }
                th input { width: 100%; padding: .4rem; border: 1px solid #cbd5e1; border-radius: .4rem; background: #fff; color: #334155; font: 12px Inter, Arial, sans-serif; text-transform: none; }
                th input:focus-visible, .column-tools button:focus-visible { outline: 2px solid #0d9488; outline-offset: 1px; }
                tr:last-child td { border-bottom: 0; }
        ${window.TicketCalendar ? window.TicketCalendar.css : ''}
                td.due-urgent, tbody tr:hover td.due-urgent { background: #ffe4e6; color: #9f1239; }
                td.due-upcoming, tbody tr:hover td.due-upcoming { background: #fef3c7; color: #92400e; }
                td.due-later, tbody tr:hover td.due-later { background: #d1fae5; color: #065f46; }
                td.due-none, tbody tr:hover td.due-none { background: #f1f5f9; color: #64748b; }
                .kg.kpm { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin: 12px 0 16px; }
                .kg.kpm .kp { display: block; min-width: 0; min-height: 84px; padding: 8px 12px 8px 14px; position: relative; border: 1.5px solid #cbd5e1; border-radius: 10px; border-bottom: 1px solid #00b8b1; background: #fff; color: #1e293b; text-align: left; cursor: pointer; box-shadow: 0 5px 9px -9px rgba(0, 104, 95, .42); }
                .kg.kpm .kp::before { content: ""; position: absolute; top: 9px; bottom: 9px; left: 0; width: 4px; border-radius: 0 3px 3px 0; background: var(--c, #0d9488); }
                .kg.kpm .kp:hover, .kg.kpm .kp.act { border-color: var(--c, #0d9488); background: #f0fdfa; }
                .kg.kpm .kp .l { display: block; color: #475569; font-size: 12px; font-weight: 700; letter-spacing: .03em; }
                .kg.kpm .kp .big { display: block; margin-top: 3px; font-size: 19px; font-weight: 700; line-height: 1.35; overflow-wrap: anywhere; }
                .kg.kpm .kp > span:last-child { display: block; margin-top: 3px; color: #64748b; font-size: 11px; }
                .kg.kpm .kp:disabled { cursor: default; opacity: .6; }
                .kg.kpm .kp:focus-visible { outline: 2px solid #0d9488; outline-offset: 2px; }
                @media (max-width: 600px) { .kg.kpm { grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); } }
                .due-legend { display: flex; flex-wrap: wrap; gap: .35rem .8rem; margin-top: .5rem; font-size: .75rem; }
                .due-legend span { display: inline-flex; align-items: center; gap: .3rem; }
                .due-legend i { width: .65rem; height: .65rem; border-radius: 50%; }
                .due-legend-urgent { background: #e11d48; }
                .due-legend-upcoming { background: #facc15; }
                .due-legend-later { background: #10b981; }
                .due-legend-none { background: #cbd5e1; }
                .item-counts { display: flex; flex-wrap: wrap; gap: .4rem; margin: -.5rem 0 1rem; }
                .item-counts span { padding: .2rem .65rem; border: 1px solid #cbd5e1; border-radius: 999px; background: #f8fafc; color: #334155; font-size: .75rem; }
                .item-counts b { margin-left: .25rem; color: #0f766e; }
                th:nth-child(9) { width: 235px; min-width: 235px; }
            </style>
        </head>
        <body>
            <h1>Ticket degli Item selezionati</h1>
            <p>${esc(data.title)} · ${activities.length} ${activities.length === 1 ? 'attività' : 'attività'} · ${selectedTickets.length} ticket
                <span class="due-legend"><span><i class="due-legend-urgent"></i>Entro 19 giorni / scaduto</span><span><i class="due-legend-upcoming"></i>20–40 giorni</span><span><i class="due-legend-later"></i>Oltre 40 giorni</span><span><i class="due-legend-none"></i>Senza scadenza</span></span>
            </p>
            <div class="item-counts" aria-label="Ticket per attività selezionata">${activities.map(activity => `<span>${esc(activity.name)}<b>${selectedTickets.filter(entry => entry.activity === activity).length}</b></span>`).join('')}</div>
            <div class="kg kpm" id="selectedActivityTicketKpis" aria-label="Riepilogo ticket delle attività selezionate"></div>
        <div id="ticketCalendarHost"></div>
            <div class="table-wrap">
                <table id="selectedActivityTicketsTable">
                    <thead><tr>
                        ${columns.map((label, index) => `
                            <th scope="col">
                                ${label}
                                <div class="column-tools">
                                    <button type="button" data-sort-col="${index}" data-sort-order="asc" aria-label="Ordina ${label} da A a Z">A–Z</button>
                                    <button type="button" data-sort-col="${index}" data-sort-order="desc" aria-label="Ordina ${label} da Z a A">Z–A</button>
                                </div>
                                <input type="search" data-filter-col="${index}" aria-label="Filtra ${label}" placeholder="Cerca...">
                            </th>`).join('')}
                    </tr></thead>
                    <tbody>${rows}<tr id="selectedActivityTicketsEmpty" hidden><td colspan="${columns.length}">Nessun ticket corrisponde ai filtri.</td></tr></tbody>
                </table>
            </div>
        </body>
        </html>`);
    tab.document.close();
    const tableDocument = tab.document;
    const table = tableDocument.getElementById('selectedActivityTicketsTable');
    keepTableHorizontalScrollbarVisible(tab, table);
    makeTicketTableRowsClickable(table, 'manual');
    const tbody = table.tBodies[0];
    const emptyRow = tableDocument.getElementById('selectedActivityTicketsEmpty');
    const getRows = () => Array.from(tbody.rows).filter(row => row !== emptyRow);
    const cellValue = cell => cell.textContent.trim();
    // KPI cards: counted on the tickets of the chosen activities only; a click filters the table
    const ticketsById = new Map(selectedTickets.map(({ ticket }) => [String(ticket.id), ticket]));
    const allTickets = selectedTickets.map(({ ticket }) => ticket);
    const isClosed = ticket => /closed|chius|complet|deleted|eliminat/i.test(String(ticket.status || ''));
    const daysLeft = ticket => {
        const due = /^(\d{4})-(\d{2})-(\d{2})/.exec(ticket.due || '');
        if (!due) return null;
        const date = new Date(Number(due[1]), Number(due[2]) - 1, Number(due[3]));
        if (Number.isNaN(date.getTime())) return null;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return Math.ceil((date - today) / 864e5);
    };
    const openTickets = allTickets.filter(ticket => !isClosed(ticket));
    const closedTickets = allTickets.filter(isClosed);
    const overdueTickets = openTickets.filter(ticket => daysLeft(ticket) !== null && daysLeft(ticket) < 0);
    const nextTicket = openTickets.filter(ticket => daysLeft(ticket) !== null)
        .sort((a, b) => daysLeft(a) - daysLeft(b) || Number(a.id) - Number(b.id))[0] || null;
    const nextLabel = nextTicket ? `#${nextTicket.id} ${nextTicket.title || nextTicket.activity || 'Ticket'}` : '—';
    const nextDetail = nextTicket
        ? daysLeft(nextTicket) < 0 ? `Scaduto da ${-daysLeft(nextTicket)} gg` : `Scade tra ${daysLeft(nextTicket)} gg`
        : 'Nessuna scadenza aperta';
    let kpiMode = 'all';
    const kpiFilters = {
        all: () => true,
        open: ticket => !isClosed(ticket),
        closed: ticket => isClosed(ticket),
        overdue: ticket => !isClosed(ticket) && daysLeft(ticket) !== null && daysLeft(ticket) < 0,
        next: ticket => Boolean(nextTicket && String(ticket.id) === String(nextTicket.id))
    };
    const kpiBox = tableDocument.getElementById('selectedActivityTicketKpis');
    const kpiCard = (key, color, label, value, detail, disabled = false) =>
        `<button type="button" class="kp${kpiMode === key ? ' act' : ''}" style="--c:${color}" data-kpi-filter="${key}" aria-pressed="${kpiMode === key}"${disabled ? ' disabled' : ''}><span class="l">${esc(label)}</span><span class="big">${esc(value)}</span><span>${esc(detail)}</span></button>`;
    kpiBox.innerHTML =
        kpiCard('all', '#0d9488', 'TICKET TOTALI', allTickets.length, `ticket in ${activities.length} ${activities.length === 1 ? 'attività' : 'attività'}`) +
        kpiCard('open', '#10b981', 'TICKET APERTI', openTickets.length, 'non ancora completati') +
        kpiCard('closed', '#64748b', 'TICKET CHIUSI', closedTickets.length, 'completati') +
        kpiCard('overdue', '#e11d48', 'TICKET SCADUTI', overdueTickets.length, 'aperti oltre la scadenza', overdueTickets.length === 0) +
        kpiCard('next', '#f59e0b', 'PROSSIMA SCADENZA', nextLabel, nextDetail, !nextTicket);
    kpiBox.addEventListener('click', event => {
        const button = event.target.closest('[data-kpi-filter]');
        if (!button || button.disabled) return;
        kpiMode = button.dataset.kpiFilter;
        kpiBox.querySelectorAll('[data-kpi-filter]').forEach(card => {
            const active = card === button;
            card.classList.toggle('act', active);
            card.setAttribute('aria-pressed', String(active));
        });
        applyFilters();
    });
    // calendar: due date of a ticket as YYYY-MM-DD (the calendar filters the table on a day)
    let dayFilterKey = null;
    const calendarDate = ticket => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(ticket.due || ''); return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null; };
    const calendarDueKey = ticket => { const d = calendarDate(ticket); return d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` : null; };
    let calendarFilters = [];
    const applyFilters = () => {
        const filters = Array.from(table.querySelectorAll('[data-filter-col]'));
        let visibleCount = 0;
        getRows().forEach(row => {
            const matches = kpiFilters[kpiMode](ticketsById.get(String(row.dataset.ticketId))) &&
            (!dayFilterKey || calendarDueKey(ticketsById.get(String(row.dataset.ticketId))) === dayFilterKey) && calendarFilters.every(matchesDate => matchesDate(row)) && filters.every(input => {
                const query = input.value.trim().toLocaleLowerCase('it');
                return !query || cellValue(row.cells[Number(input.dataset.filterCol)]).toLocaleLowerCase('it').includes(query);
            });
            row.hidden = !matches;
            if (matches) visibleCount++;
        });
        emptyRow.hidden = visibleCount > 0;
    };
    // Calendar "Gestione Ticket & Scadenze" behind a button: the due dates of these tickets; a click on a day filters the table
    if (window.TicketCalendar) {
        window.TicketCalendar.mount({
            host: table.ownerDocument.getElementById('ticketCalendarHost'),
            tickets: allTickets,
            info: ticket => ({ id: ticket.id, title: ticket.title || ticket.activity || 'Ticket', date: calendarDate(ticket), closed: isClosed(ticket), inProgress: /\b(attivo|in corso)\b/i.test(window.statusLabel(ticket.status)), meta: `${ticket.assignee || 'Non assegnato'} · ${window.statusLabel(ticket.status)}`, tag: ticket.category || '', calendar: ticket.team || ticket.activity || 'Calendario' }),
            onDay: key => { dayFilterKey = key; applyFilters(); },
            onPick: id => {
                const row = table.querySelector(`tr[data-ticket-id="${id}"]`);
                if (!row || row.hidden) return;
                row.scrollIntoView({ block: 'center', behavior: 'smooth' });
                row.classList.remove('cal-flash');
                void row.offsetWidth;
                row.classList.add('cal-flash');
            },
            // "+ Nuovo Ticket": the ticket is saved in the data of the page and the popup is reloaded with it
            create: { activities: activities.map(item => item.name), defaultActivity: activities[0] && activities[0].name, people: calendarPeople(), make: values => createTicketFromCalendar(key, values) },
            onCreated: (ticket, state) => {
                window.TicketCalendar.restore = state;
                openSelectedActivityTicketsTable(key, activities);
            }
        });
    }
    calendarFilters = [addCalendarDateFilter(table, 8, 'Data Da-a', row => ({
        start: row.dataset.scheduled || row.dataset.due,
        end: row.dataset.due || row.dataset.scheduled
    }), applyFilters)];
    table.addEventListener('input', event => {
        if (event.target.matches('[data-filter-col]')) applyFilters();
    });
    table.tHead.addEventListener('click', event => {
        const button = event.target.closest('[data-sort-col]');
        if (!button) return;
        const column = Number(button.dataset.sortCol);
        const direction = button.dataset.sortOrder === 'desc' ? -1 : 1;
        getRows().sort((a, b) => direction * cellValue(a.cells[column]).localeCompare(
            cellValue(b.cells[column]), 'it', { numeric: true, sensitivity: 'base' }
        )).forEach(row => tbody.appendChild(row));
        applyFilters();
    });
}
const ACT_CATS = Object.entries(MANUAL_CATEGORY_LABELS);
const ACT_TEAMS = ['Pulitori', 'Manutentori', 'Tecnici', 'Elettricisti', 'Idraulici', 'Tecnici ascensori', 'Termoidraulici', 'Pulizie industriali', 'Sanificazione', 'Antincendio', 'Climatizzazione HVAC', 'Sicurezza']
    .map(team => [team, team]);
window.manualTeamOptions = ACT_TEAMS;
const ACT_PRIO = [['HIGH', 'Alta'], ['MEDIUM', 'Media'], ['LOW', 'Bassa']];
window.manualAssignees = ['Mykhailo Sydorenko', 'Sisto Tavano', 'Alice', 'MYKSYD'];
const ACT_ASSIGNEES = [['', '(non assegnato)']].concat(window.manualAssignees.map(n => [n, n]));
function activityChecklist(a, key) {
    const data = manualDataDict[key];
    const source = Array.isArray(a.checklist) ? a.checklist : (data.checklist || []);
    return source.map((item, index) => typeof item === 'string'
        ? { id: `task-${key}-${a.itemId || a.name || 'new'}-${index}`, text: item, done: false }
        : { id: item.id || `task-${key}-${a.itemId || a.name || 'new'}-${index}`, text: item.text || item.label || item.name || '', done: Boolean(item.done) })
        .filter(item => item.text);
}
// current assignee of an activity: its own choice, otherwise the one its ticket already has
const assigneeOf = (a, key) => a.assignee !== undefined ? a.assignee : ((((window.TICKETS || []).find(t => t.manual === key && t.activity === a.name)) || {}).assignee || '');
const actFields = (a, key) => {
    const row = document.querySelector('.manual-row[data-key="' + key + '"]'), cat = a.categoria || (row ? row.dataset.category : '') || 'PULIZIE';
    return [
        { name: 'name', label: 'Nome', required: true, value: a.name || '' },
        { name: 'desc', label: 'Descrizione', type: 'textarea', value: a.desc || '' },
        { name: 'categoria', label: 'Categoria', type: 'select', options: ACT_CATS, value: cat },
        { name: 'team', label: 'Team', type: 'select', options: ACT_TEAMS, value: a.team || window.manualTeamForCategory(cat) },
        { name: 'assignee', label: 'Assegnatario', type: 'select', options: ACT_ASSIGNEES, value: assigneeOf(a, key) },
        { name: 'priorita', label: 'Priorità', type: 'select', options: ACT_PRIO, value: a.priorita || a.prio || 'LOW' },
        { name: 'checklist', label: 'Tasks', type: 'checklist', value: activityChecklist(a, key) },
        { name: 'planning', label: 'Pianificazione', type: 'radio', options: [['AUTOMATIC', 'Automatica'], ['MANUAL', 'Manuale']], value: a.planning || 'MANUAL' },
        {
            name: 'frequenza', label: 'Frequenza (giorni)', type: 'text', inputmode: 'numeric', placeholder: 'es. 30', hint: 'Ogni quanti giorni si ripete (solo numeri).', value: a.frequenza || '',
            validate: (val, all) => { const x = String(val).trim(); if (x && !/^\d+$/.test(x)) return 'Frequenza: inserisci un numero intero di giorni.'; if (all.planning === 'AUTOMATIC' && !x) return 'Con pianificazione Automatica indica la frequenza in giorni.'; return ''; }
        },
        { name: 'from', label: 'Data da', type: 'date', value: a.from || '' },
        { name: 'to', label: 'Data a', type: 'date', value: a.to || '' }];
};
function checkAct(data, v, skipIdx) {
    if (v.from && v.to && v.to < v.from) return 'La data finale precede quella iniziale.';
    const dup = data.activities.some((a, i) => i !== skipIdx && actState(a) !== 'DELETED' && a.name.toUpperCase() === v.name.trim().toUpperCase());
    return dup ? 'Esiste già un’attività con questo nome.' : '';
}
let activityEditor = null;
const activityEditorPanel = document.getElementById('activityEditPanel');
function closeActivityEditor() {
    if (!activityEditorPanel) return;
    activityEditorPanel.classList.remove('is-open');
    activityEditorPanel.setAttribute('aria-hidden', 'true');
    document.getElementById('activityEditBackdrop').classList.remove('is-open');
    if (activityEditor && activityEditor.trigger && activityEditor.trigger.isConnected) activityEditor.trigger.focus();
    activityEditor = null;
}
function renderActivityTasks() {
    const list = document.getElementById('activityEditTaskList');
    if (!list || !activityEditor) return;
    list.innerHTML = activityEditor.tasks.map((task, index) => `
        <div class="activity-edit-check-row" data-task-index="${index}">
            <label class="activity-edit-task-done" aria-label="Task completato">
                <input type="checkbox" data-activity-task-done ${task.done ? 'checked' : ''}>
            </label>
            <input type="text" data-activity-task-text value="${escA(task.text)}" aria-label="Descrizione task">
            <button type="button" class="ms-btn activity-edit-task-remove" data-remove-activity-task="${index}" aria-label="Rimuovi task">Rimuovi</button>
        </div>`).join('');
}
function syncActivityTasksFromDom() {
    if (!activityEditor) return;
    activityEditor.tasks = Array.from(activityEditorPanel.querySelectorAll('[data-activity-task-text]'))
        .map((input, index) => ({
            ...activityEditor.tasks[index],
            text: input.value,
            done: input.closest('[data-task-index]').querySelector('[data-activity-task-done]').checked
        }));
}
function openActivityEditor(mode, key, index, trigger) {
    const data = manualDataDict[key], activity = mode === 'edit' ? data.activities[index] : {};
    if (!activityEditorPanel || !data || (mode === 'edit' && !activity)) return;
    const fields = actFields(activity, key), fieldByName = name => fields.find(field => field.name === name);
    activityEditor = { mode, key, index, trigger, tasks: activityChecklist(activity, key) };
    const control = field => {
        const value = escA(field.value);
        if (field.type === 'select') {
            return `<select name="${field.name}">${field.options.map(([optionValue, label]) => `<option value="${escA(optionValue)}" ${String(optionValue) === String(field.value) ? 'selected' : ''}>${escA(label)}</option>`).join('')}</select>`;
        }
        if (field.type === 'textarea') return `<textarea name="${field.name}" rows="3">${value}</textarea>`;
        return `<input name="${field.name}" type="${field.type || 'text'}" value="${value}" ${field.required ? 'required' : ''} ${field.placeholder ? `placeholder="${escA(field.placeholder)}"` : ''} ${field.inputmode ? `inputmode="${escA(field.inputmode)}"` : ''}>`;
    };
    const regularField = name => {
        const field = fieldByName(name);
        return `<label class="ms-field"><span>${escA(field.label)}${field.required ? ' *' : ''}</span>${control(field)}${field.hint ? `<small>${escA(field.hint)}</small>` : ''}</label>`;
    };
    document.getElementById('activityEditTitle').textContent = mode === 'edit' ? 'Modifica Manual Item' : 'Aggiungi Manual Item';
    document.getElementById('activityEditSub').textContent = data.title;
    document.getElementById('activityEditSave').textContent = mode === 'edit' ? 'Salva' : 'Aggiungi';
    document.getElementById('activityEditError').hidden = true;
    document.getElementById('activityEditFields').innerHTML = `
        <section>
            <h3 class="activity-edit-section-title">Dettagli</h3>
            <div class="activity-edit-grid">
                ${regularField('name')}
                ${regularField('desc')}
                ${regularField('categoria')}
                ${regularField('team')}
                ${regularField('assignee')}
                ${regularField('priorita')}
            </div>
        </section>
        <section>
            <h3 class="activity-edit-section-title">Tasks</h3>
            <div id="activityEditTaskList" class="activity-edit-checks"></div>
            <button type="button" class="ms-btn activity-edit-add-task" id="activityEditAddTask">+ Aggiungi task</button>
        </section>
        <section>
            <h3 class="activity-edit-section-title">Pianificazione</h3>
            <div class="activity-edit-planning">${fieldByName('planning').options.map(([value, label]) => `<label><input type="radio" name="planning" value="${escA(value)}" ${fieldByName('planning').value === value ? 'checked' : ''}> ${escA(label)}</label>`).join('')}</div>
            <div class="activity-edit-grid">
                ${regularField('frequenza')}
                ${regularField('from')}
                ${regularField('to')}
            </div>
        </section>`;
    renderActivityTasks();
    activityEditorPanel.classList.add('is-open');
    activityEditorPanel.setAttribute('aria-hidden', 'false');
    document.getElementById('activityEditBackdrop').classList.add('is-open');
    const first = activityEditorPanel.querySelector('[name="name"]');
    if (first) first.focus();
}
if (activityEditorPanel) {
    activityEditorPanel.addEventListener('click', event => {
        const remove = event.target.closest('[data-remove-activity-task]');
        if (remove && activityEditor) {
            syncActivityTasksFromDom();
            activityEditor.tasks.splice(Number(remove.dataset.removeActivityTask), 1);
            renderActivityTasks();
        } else if (event.target.closest('#activityEditAddTask') && activityEditor) {
            syncActivityTasksFromDom();
            const index = activityEditor.tasks.length;
            activityEditor.tasks.push({ id: `task-${activityEditor.key}-new-${Date.now()}-${index}`, text: '', done: false });
            renderActivityTasks();
            const inputs = activityEditorPanel.querySelectorAll('[data-activity-task-text]');
            inputs[inputs.length - 1].focus();
        } else if (event.target.closest('#activityEditClose') || event.target.closest('#activityEditCancel')) {
            closeActivityEditor();
        }
    });
    document.getElementById('activityEditBackdrop').addEventListener('click', closeActivityEditor);
    activityEditorPanel.addEventListener('submit', event => {
        event.preventDefault();
        if (!activityEditor) return;
        const { key, mode, index } = activityEditor, data = manualDataDict[key], form = event.target;
        const value = name => form.elements.namedItem(name)?.value || '';
        const tasks = Array.from(activityEditorPanel.querySelectorAll('[data-activity-task-text]'))
            .map(input => {
                const row = input.closest('[data-task-index]'), current = activityEditor.tasks[Number(row.dataset.taskIndex)];
                return { ...current, text: input.value.trim(), done: row.querySelector('[data-activity-task-done]').checked };
            }).filter(task => task.text);
        const values = {
            name: value('name').trim(),
            desc: value('desc').trim(),
            categoria: value('categoria'),
            team: value('team'),
            assignee: value('assignee'),
            priorita: value('priorita'),
            planning: value('planning') || 'MANUAL',
            frequenza: value('frequenza').trim(),
            from: value('from'),
            to: value('to'),
            checklist: tasks
        };
        const fields = actFields(mode === 'edit' ? data.activities[index] : {}, key);
        const frequency = fields.find(field => field.name === 'frequenza').validate(values.frequenza, values);
        const error = !values.name ? 'Inserisci il nome dell’attività.' : (frequency || checkAct(data, values, mode === 'edit' ? index : -1));
        if (error) {
            const message = document.getElementById('activityEditError');
            message.textContent = error;
            message.hidden = false;
            return;
        }
        if (mode === 'add') {
            const activity = {
                name: values.name.toUpperCase(), desc: values.desc, from: values.from, to: values.to,
                checklist: values.checklist, categoria: values.categoria, team: values.team,
                priorita: values.priorita, prio: values.priorita, planning: values.planning,
                frequenza: values.frequenza, author: data.author, assignee: values.assignee,
                state: 'ACTIVE', added: true
            };
            data.activities.push(activity);
            if (window.ensureActivityTicket) window.ensureActivityTicket(key, activity);
            logItem(data, 'Attività aggiunta: ' + activity.name);
        } else {
            const activity = data.activities[index], old = activity.name;
            Object.assign(activity, {
                name: values.name.toUpperCase(), desc: values.desc, from: values.from, to: values.to,
                checklist: values.checklist, assignee: values.assignee, categoria: values.categoria,
                team: values.team, priorita: values.priorita, prio: values.priorita,
                planning: values.planning, frequenza: values.frequenza
            });
            if (window.syncActivityTicket) window.syncActivityTicket(key, activity, old);
            logItem(data, 'Attività modificata: ' + old + (old !== activity.name ? ' \u2192 ' + activity.name : ''));
        }
        closeActivityEditor();
        actSel.clear();
        renderActivities(key);
        if (window.refreshVoce) window.refreshVoce();
        if (window.refreshManualCategoryDisplay) window.refreshManualCategoryDisplay(key);
        if (window.Dash && Dash.rebuild) Dash.rebuild();
    });
}
document.addEventListener('click', e => {
    const k = window.currentManualKey, data = k && manualDataDict[k]; if (!data) return;
    const T = s => e.target.closest(s), sel = Array.from(actSel).filter(i => data.activities[i]), acts = sel.map(i => data.activities[i]);
    const refresh = log => { if (log) logItem(data, log); actSel.clear(); renderActivities(k); if (window.refreshVoce) window.refreshVoce(); if (window.refreshManualCategoryDisplay) window.refreshManualCategoryDisplay(k); if (window.Dash && Dash.rebuild) Dash.rebuild(); };
    const names = list => list.map(a => a.name).join(', ');
    if (T('[data-manual-model-snapshot]')) {
        const trigger = T('[data-manual-model-snapshot]');
        const row = Array.from(document.querySelectorAll('.manual-row')).find(item => item.dataset.title === data.title);
        if (window.showSnapshot) window.showSnapshot(data.title, row ? row.dataset.snapshot : '', data.title, trigger);
    } else if (T('[data-activity-info]')) {
        const trigger = T('[data-activity-info]');
        showActivityInfo(trigger.dataset.key, Number(trigger.dataset.i), trigger);
    } else if (T('#activityInfoClose') || T('#activityInfoCancel')) {
        closeActivityInfo();
    } else if (T('#activityInfoDlg') && e.target === T('#activityInfoDlg')) {
        closeActivityInfo();
    } else if (T('#activityInfoTickets')) {
        const target = activityInfoTarget;
        closeActivityInfo();
        if (target && window.openManualActivity && window.openManualActivity(target.key, target.activity)) {
            setVoceSubTab('tickets');
        }
    } else if (T('#actAdd')) {
        openActivityEditor('add', k, -1, T('#actAdd'));
    } else if (T('#actDeact')) {
        const live = acts.filter(a => actState(a) !== 'DELETED'), off = live.every(a => actState(a) === 'INACTIVE');
        live.forEach(a => { a.state = off ? 'ACTIVE' : 'INACTIVE'; }); refresh((off ? 'Attività riattivata: ' : 'Attività disattivata: ') + names(live));
    } else if (T('#actModify')) {
        const idx = sel[0], a = data.activities[idx]; if (acts.length !== 1) return;
        openActivityEditor('edit', k, idx, T('#actModify'));
    } else if (T('#actViewSelected')) {
        if (acts.length >= 1) openSelectedActivityTicketsTable(k, acts);
    }
});
document.addEventListener('change', e => {
    const k = window.currentManualKey, data = k && manualDataDict[k]; if (!data || !e.target.matches) return;
    if (e.target.matches('.act-check')) { const i = +e.target.dataset.i; e.target.checked ? actSel.add(i) : actSel.delete(i); syncActToolbar(k); }
    else if (e.target.id === 'actSelAll') { actSel.clear(); if (e.target.checked) visibleActIdx(k).forEach(i => actSel.add(i)); renderActivities(k); }
    else if (e.target.matches('#voceTaskList [data-voce-task]')) {
        const v = window.currentVoce;
        if (!v || v.key !== k) return;
        const act = voceMeta(k, data, v.act);
        const task = act.checklist.find(item => item.id === e.target.dataset.voceTask);
        if (!task) return;
        task.done = e.target.checked;
        logVoce(act, `${task.done ? 'Task completato' : 'Task riaperto'}: ${task.text}`);
        renderVoceSide();
    }
});
document.addEventListener('keydown', e => {
    const dlg = document.getElementById('activityInfoDlg');
    if (e.key === 'Escape' && dlg && !dlg.classList.contains('hidden')) closeActivityInfo();
    if (e.key === 'Escape' && activityEditorPanel && activityEditorPanel.classList.contains('is-open')) closeActivityEditor();
});

function selectManualItem(key) {
    const data = manualDataDict[key];
    if (!data) return;
    const changedManual = window.currentManualKey !== key;
    while (data.activities.length < 3) {
        const base = data.activities[data.activities.length - 1] || {};
        const name = ['CONTROLLO FINALE', 'REGISTRAZIONE INTERVENTO', 'VERIFICA CONCLUSIVA'][data.activities.length - 2] || `ATTIVITÀ ${data.activities.length + 1}`;
        data.activities.push({ ...base, name, desc: 'Verifica finale e registrazione dell’intervento.', author: data.author, state: 'ACTIVE' });
        if (Array.isArray(data.checklist) && !data.checklist.includes(name)) data.checklist.push(name);
    }
    data.activities.slice(0, 3).forEach((activity, index) => { activity.itemId = activity.itemId || `${data.id}-${index + 1}`; });
    if (window.resetTicketsIfOther) window.resetTicketsIfOther(key);   // Tickets tab belongs to one manual

    // Highlight selected row
    document.querySelectorAll('.manual-row').forEach(row => {
        const card = row.querySelector('.manual-card') || row;
        if (row.dataset.title === data.title) {
            card.classList.add('bg-slate-100');
            card.classList.remove('border-slate-300', 'bg-white');
        } else {
            card.classList.remove('bg-slate-100');
            card.classList.add('border-slate-300', 'bg-white');
        }
    });

    // Tab label
    const tab2Label = document.getElementById('tab2Label');
    if (tab2Label) tab2Label.innerText = `Manuale · ${data.title}`;
    const itemsTab = document.getElementById('tab-btn-items');
    if (itemsTab) itemsTab.setAttribute('aria-label', `Manuale: ${data.title}`);

    // Panel 2 Header
    const badge = document.getElementById('currentManualBadge');
    if (badge) badge.innerText = data.title;

    const subtext = document.getElementById('panelItemsSubtext');
    if (subtext) subtext.innerText = data.subtext;

    const itemBannerTitle = document.getElementById('itemBannerTitle');
    if (itemBannerTitle) itemBannerTitle.innerText = data.title;


    // Model snapshot
    const schematicContainer = document.getElementById('itemSchematicContainer');
    const manualRow = Array.from(document.querySelectorAll('.manual-row')).find(row => row.dataset.key === key);
    const snapshotUrl = manualRow ? manualRow.dataset.snapshot : '';
    const snapshot = snapshotUrl
        ? `<img src="${escA(snapshotUrl)}" alt="Snapshot modello ${escA(data.title)}" class="w-full h-full object-cover">`
        : (window.buildingSvg ? window.buildingSvg(data.title) : data.diagramSvg);
    if (schematicContainer) schematicContainer.innerHTML =
        `<div class="w-full flex flex-col items-center gap-2">
          <button type="button" data-manual-model-snapshot class="w-full max-w-[240px] aspect-[4/3] rounded-lg overflow-hidden bg-teal-50 border border-slate-200 hover:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-zoom-in" title="Ingrandisci snapshot del modello ${escA(data.title)}" aria-label="Ingrandisci snapshot del modello ${escA(data.title)}">${snapshot}</button>
          <span class="text-[10px] uppercase tracking-wider font-bold text-slate-500">Snapshot del modello</span>
          <a href="#tickets" data-open-tickets data-key="${escA(key)}" class="text-[11px] font-semibold text-teal-700 hover:underline focus:outline-none focus:ring-2 focus:ring-teal-500 rounded" title="Apri i ticket di ${escA(data.title)}" aria-label="Apri i ticket di ${escA(data.title)}">Vai ai Modello &rarr;</a>
        </div>`;

    // Metadata
    const metaId = document.getElementById('itemMetaId');
    if (metaId) metaId.innerText = data.id;

    const metaCreated = document.getElementById('itemMetaCreated');
    if (metaCreated) metaCreated.innerText = window.itDate(data.created);

    const metaAuthor = document.getElementById('itemMetaAuthor');
    if (metaAuthor) metaAuthor.innerText = data.author;

    const rowData = manualRow ? manualRow.dataset : {};

    const statusColors = {
        NEW: 'bg-blue-50 text-blue-700 border-blue-200',
        'IN PROGRESS': 'bg-amber-50 text-amber-700 border-amber-200',
        CLOSED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        DELETED: 'bg-rose-50 text-rose-700 border-rose-200'
    };
    const statusContainer = document.getElementById('itemMetaStatusContainer');
    if (statusContainer) {
        const status = rowData.status || '—';
        statusContainer.innerHTML = `<span class="inline-flex rounded-full border px-2 py-0.5 text-xs font-semibold ${statusColors[status] || 'bg-slate-50 text-slate-700 border-slate-200'}">${escA(window.statusLabel(status))}</span>`;
    }
    // Tags
    const tagsContainer = document.getElementById('itemTagsContainer');
    if (tagsContainer) {
        tagsContainer.innerHTML = `<span class="text-xs text-slate-500">Tag assegnati:</span>` +
            data.tags.map((tag, idx) => idx === 0
                ? `<span class="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">${tag}</span>`
                : `<span class="text-xs bg-teal-50 text-teal-700 px-2 py-0.5 rounded font-medium border border-teal-100">${tag}</span>`
            ).join('');
    }
    const manualDescription = document.getElementById('manualDetailDescription');
    if (manualDescription) manualDescription.textContent = data.subtext || '';

    // Update Integrated Checklist items mirroring the mockup
    const label1 = document.getElementById('checkItemLabel1');
    const label2 = document.getElementById('checkItemLabel2');
    const extraContainer = document.getElementById('extraChecklistItems');

    if (data.checklist && data.checklist.length > 0) {
        if (label1) label1.innerText = data.checklist[0] || 'COMPITO 1';
        if (label2) label2.innerText = data.checklist[1] || 'COMPITO 2';

        if (extraContainer) {
            extraContainer.innerHTML = data.checklist.slice(2).map(task => `
            <label class="flex items-center gap-3 text-slate-800 font-medium text-sm tracking-wide uppercase cursor-pointer select-none group">
              <input type="checkbox" class="w-4 h-4 rounded text-teal-600 focus:ring-teal-500 border-slate-700 cursor-pointer">
              <span class="group-hover:text-teal-700 transition">${task}</span>
            </label>
          `).join('');
        }
    }

    // Activities (checkboxes + management bar)
    if (changedManual) { closeVoceTab(); resetSearch('itemsSearchInput', 'itemsSearchClearBtn'); }
    window.currentManualKey = key; actSel.clear(); renderActivities(key);

    // The Details dropdown keeps whatever open/closed state the user left it in
}

window.openManualActivity = function (key, activityName) {
    const data = manualDataDict[key];
    const act = data && data.activities.find(activity => activity.name === activityName);
    if (!act) return false;
    selectManualItem(key);
    return window.openVoce(key, act);
};

// Startup
document.addEventListener('DOMContentLoaded', () => {
    sortManualRowsById();
    applyAllFilters();
    // Preselect initial manual
    selectManualItem('FINESTRA');
});

// ---------- tickets created from the calendar of the ticket tables ("+ Nuovo Ticket") ----------
function calendarPeople() {
    return [...new Set([...(window.TICKETS || []).map(ticket => ticket.assignee).filter(Boolean), 'Mykhailo Sydorenko', 'Sisto Tavano', 'Alice', 'MYKSYD'])];
}
function createTicketFromCalendar(key, values) {
    const list = window.TICKETS || (window.TICKETS = []), data = manualDataDict[key];
    if (!data) return null;
    const pad = n => String(n).padStart(2, '0'), now = new Date();
    const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
    const author = 'Mykhailo Sydorenko', title = values.title.toLocaleUpperCase();
    const id = list.reduce((max, item) => Math.max(max, Number(item.id) || 0), 539) + 1;
    const template = list.find(item => item.manual === key && item.activity === values.activity) || list.find(item => item.manual === key);
    // a new ticket starts as a copy of a ticket of the same activity (same type, category, team ...)
    const ticket = template ? JSON.parse(JSON.stringify(template)) : { manual: key, type: data.title, planned: 'false', category: '', team: '', planning: 'MANUAL', frequenza: '', snapshot: '' };
    delete ticket.seq; delete ticket.seqTotal; delete ticket.executionReport;
    Object.assign(ticket, {
        id, manual: key, activity: values.activity, title, description: title, assignee: values.assignee, author, status: 'ADDED', result: '', priority: values.priority,
        due: values.due, created: stamp.slice(0, 10), scheduled: '', element: '', attachments: [],
        history: [{ at: stamp, user: author, text: 'Ticket creato dal calendario' }], comments: [],
        users: [{ name: author, role: 'Autore' }].concat(values.assignee ? [{ name: values.assignee, role: 'Assegnatario' }] : [])
    });
    list.push(ticket);
    return ticket;
}
