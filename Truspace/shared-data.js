(() => {
    const STORAGE_KEY = 'truspace.sharedData.v1';
    const clone = value => JSON.parse(JSON.stringify(value));
    const slug = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'activity';
    const stateLabel = value => ({
        NEW: 'Nuovo', ACTIVE: 'In corso', 'IN PROGRESS': 'In corso', CLOSED: 'Chiuso',
        COMPLETED: 'Chiuso', DEACTIVATED: 'Disattivato', INACTIVE: 'Disattivato', DELETED: 'Eliminato'
    }[String(value || '').toUpperCase()] || value || 'Nuovo');
    const priorityLabel = value => ({
        HIGH: 'Alta', MEDIUM: 'Media', LOW: 'Bassa'
    }[String(value || '').toUpperCase()] || value || 'Bassa');
    const priorityCode = value => /high|alt/i.test(String(value || '')) ? 'HIGH'
        : /medium|medi/i.test(String(value || '')) ? 'MEDIUM' : 'LOW';
    let data = null;
    let applying = false;
    const subscribers = new Set();

    function reportStorageError(error) {
        console.error('Unable to access shared Truspace data.', error);
        window.dispatchEvent(new CustomEvent('truspace:storage-error', { detail: { error } }));
    }

    function readStored() {
        try {
            const value = localStorage.getItem(STORAGE_KEY);
            if (!value) return null;
            const parsed = JSON.parse(value);
            if (parsed && parsed.version === 1 && parsed.manuals && Array.isArray(parsed.tickets)) return parsed;
            reportStorageError(new Error('Stored Truspace data has an unsupported format.'));
            return null;
        } catch (error) {
            reportStorageError(error);
            return null;
        }
    }

    function notify(snapshot) {
        applying = true;
        try {
            subscribers.forEach(callback => callback(clone(snapshot)));
        } finally {
            applying = false;
        }
    }

    function normalizedComparable(value) {
        const comparable = clone(value);
        delete comparable.updatedAt;
        delete comparable.writer;
        return JSON.stringify(comparable);
    }

    function persist(next, writer) {
        if (applying) return false;
        if (data && normalizedComparable(data) === normalizedComparable(next)) return true;
        next.version = 1;
        next.source = 'admin';
        next.writer = writer;
        next.updatedAt = new Date().toISOString();
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            data = next;
            return true;
        } catch (error) {
            reportStorageError(error);
            return false;
        }
    }

    function activityId(key, activity, index, existing) {
        return activity.sharedId || activity.id || existing ||
            `${key}:${slug(activity.name)}${index ? `-${index + 1}` : ''}`;
    }

    function snapshotFromAdmin(manuals, tickets) {
        const previous = data;
        const nextManuals = {};
        Object.entries(manuals || {}).forEach(([key, manual]) => {
            const old = previous && previous.manuals[key];
            const manualRow = [...document.querySelectorAll('.manual-row[data-key]')]
                .find(row => row.dataset.key === key);
            const firstActivity = manual.activities && manual.activities[0];
            const sourceManual = {
                ...manual,
                status: manual.status || (manualRow && manualRow.dataset.status) || '',
                category: manual.category || (firstActivity && firstActivity.categoria) || '',
                team: manual.team || (firstActivity && firstActivity.team) || ''
            };
            const category = window.manualCategoryLabel
                ? window.manualCategoryLabel(sourceManual.category)
                : sourceManual.category;
            const activities = (manual.activities || []).map((activity, index) => {
                const oldActivity = old && old.activities.find(item =>
                    item.id === activity.sharedId || item.source.name === activity.name);
                const id = activityId(key, activity, index, oldActivity && oldActivity.id);
                activity.sharedId = id;
                return {
                    id,
                    name: activity.name || '',
                    description: activity.desc || activity.description || '',
                    priority: priorityCode(activity.prio || activity.priorita || activity.priority || manual.priority),
                    state: activity.state || 'ACTIVE',
                    source: clone(activity),
                    modelData: oldActivity ? oldActivity.modelData : null
                };
            });
            nextManuals[key] = {
                key,
                id: String(manual.id || key),
                title: manual.title || key,
                description: manual.subtext || manual.description || '',
                category: category || (manual.tags && manual.tags[0]) || '',
                team: sourceManual.team || '',
                priority: priorityCode(manual.priority || (activities[0] && activities[0].priority)),
                activities,
                source: clone({ ...sourceManual, activities: undefined }),
                modelData: old ? old.modelData : null
            };
        });
        const activityLookup = new Map();
        Object.values(nextManuals).forEach(manual => manual.activities.forEach(activity =>
            activityLookup.set(`${manual.key}\u0000${activity.name}`, activity.id)));
        const normalizedTickets = (tickets || []).map(ticket => {
            const key = ticket.manualKey || ticket.manual;
            const aid = ticket.activityId || activityLookup.get(`${key}\u0000${ticket.activity}`);
            if (aid) {
                ticket.manualKey = key;
                ticket.activityId = aid;
            }
            return {
                id: String(ticket.id),
                manualKey: key,
                activityId: aid || '',
                title: ticket.title || ticket.activity || '',
                activity: ticket.activity || '',
                status: String(ticket.status || 'NEW').toUpperCase(),
                result: ticket.result || '',
                executionReport: ticket.executionReport ? clone(ticket.executionReport) : null,
                source: clone(ticket)
            };
        });
        return { version: 1, source: 'admin', manuals: nextManuals, tickets: normalizedTickets };
    }

    function adminRecordFromModel(key, manual, existing) {
        const source = existing ? clone(existing.source) : {};
        source.id = String(manual.id || source.id || key);
        source.title = manual.title || source.title || key;
        source.subtext = manual.description || source.subtext || '';
        source.author = manual.author || source.author || '';
        source.created = manual.created || source.created || '';
        source.status = manual.status
            ? ({ 'Nuovo': 'NEW', 'In corso': 'IN PROGRESS', 'Chiuso': 'CLOSED', 'Disattivato': 'DEACTIVATED' })[manual.status] || manual.status
            : source.status || 'NEW';
        source.category = manual.category || source.category || '';
        source.team = manual.team || source.team || '';
        source.priority = priorityCode(manual.priority || source.priority);
        source.checklist = clone(manual.checklist || source.checklist || []);
        const oldActivities = existing ? existing.activities : [];
        const activities = (manual.activities || []).map((activity, index) => {
            const old = oldActivities.find(item => item.id === activity.sharedId) ||
                oldActivities.find(item => item.name === activity.name);
            const id = activityId(key, activity, index, old && old.id);
            activity.sharedId = id;
            const activitySource = old ? clone(old.source) : {};
            activitySource.name = activity.name || '';
            activitySource.desc = activity.description || activity.desc || '';
            activitySource.prio = priorityCode(activity.priority || manual.priority);
            activitySource.priorita = activitySource.prio;
            activitySource.team = activity.team || manual.team || activitySource.team || '';
            activitySource.categoria = activity.category || manual.category || activitySource.categoria || '';
            activitySource.state = activity.state || activitySource.state || 'ACTIVE';
            ['from', 'to', 'planning', 'frequenza', 'assignee', 'checklist', 'comments', 'links', 'users', 'history']
                .forEach(field => {
                    if (activity[field] !== undefined) activitySource[field] = clone(activity[field]);
                });
            return {
                id,
                name: activity.name || '',
                description: activity.description || activity.desc || '',
                priority: priorityCode(activity.priority || manual.priority),
                state: activity.state || 'ACTIVE',
                source: activitySource,
                modelData: clone(activity)
            };
        });
        source.activities = activities.map(activity => clone(activity.source));
        return {
            key,
            id: String(source.id),
            title: source.title,
            description: source.subtext,
            category: source.category,
            team: source.team,
            priority: priorityCode(source.priority),
            activities,
            source,
            modelData: { ...clone(manual), activities: manual.activities.map(activity => clone(activity)) }
        };
    }

    function syncModel(manuals, tickets) {
        if (!data || applying) return false;
        const next = clone(data);
        Object.keys(next.manuals).forEach(key => {
            if (!manuals[key]) delete next.manuals[key];
        });
        Object.entries(manuals || {}).forEach(([key, manual]) => {
            next.manuals[key] = adminRecordFromModel(key, manual, data.manuals[key]);
        });
        const activityByName = new Map();
        Object.values(next.manuals).forEach(manual => manual.activities.forEach(activity =>
            activityByName.set(`${manual.key}\u0000${activity.name}`, activity.id)));
        next.tickets = Object.values(tickets || {}).map(ticket => {
            const manualKey = ticket.manualKey || Object.keys(next.manuals).find(key =>
                next.manuals[key].title === ticket.manual);
            const activityIdValue = ticket.activityId || activityByName.get(`${manualKey}\u0000${ticket.activity}`) || '';
            const previous = data.tickets.find(item => item.id === String(ticket.id));
            const source = previous ? clone(previous.source) : {};
            source.id = String(ticket.id);
            source.manual = manualKey;
            source.manualKey = manualKey;
            source.activityId = activityIdValue;
            source.activity = ticket.activity || '';
            source.title = ticket.title || ticket.activity || '';
            source.status = ({ 'Nuovo': 'NEW', 'In corso': 'ACTIVE', 'Chiuso': 'CLOSED' })[ticket.status] || ticket.status || 'NEW';
            source.assignee = ticket.assignee || '';
            source.result = ticket.report && ticket.report.result === 'PASSED' ? 'PASSED'
                : ticket.report && ticket.report.result === 'FAILED' ? 'FAILED' : ticket.result || '';
            source.priority = priorityCode(ticket.priority || source.priority);
            source.executionReport = ticket.report ? {
                date: ticket.report.date || '',
                time: ticket.report.time || '',
                result: ticket.report.result === 'PASSED' ? 'up' : ticket.report.result === 'FAILED' ? 'down' : '',
                notes: ticket.report.notes || '',
                author: ticket.report.author || ticket.assignee || ticket.author || '',
                status: ticket.status === 'Chiuso' ? 'COMPLETED' : 'SAVED'
            } : (previous && previous.executionReport ? clone(previous.executionReport) : null);
            ['type', 'author', 'created', 'scheduled', 'planned', 'category', 'team', 'due',
                'progress', 'description', 'comments', 'links', 'users', 'history', 'attachments', 'snapshot']
                .forEach(field => {
                    if (ticket[field] !== undefined) source[field] = clone(ticket[field]);
                });
            if (Array.isArray(ticket.checklist)) {
                source.checklist = clone(ticket.checklist);
            } else if (ticket.checklist && typeof ticket.checklist === 'object') {
                source.checklist = Object.entries(ticket.checklist).map(([text, done]) => ({
                    id: `ticket-${ticket.id}-${slug(text)}`,
                    text,
                    done: Boolean(done)
                }));
            }
            return {
                id: String(ticket.id),
                manualKey,
                activityId: activityIdValue,
                title: source.title,
                activity: source.activity,
                status: source.status,
                result: source.result,
                executionReport: source.executionReport ? clone(source.executionReport) : null,
                source
            };
        });
        return persist(next, 'model');
    }

    data = readStored();
    window.TruData = {
        hasData: () => Boolean(data),
        isApplying: () => applying,
        get: () => data ? clone(data) : null,
        subscribe(callback) {
            subscribers.add(callback);
            return () => subscribers.delete(callback);
        },
        seedAdmin(manuals, tickets) {
            if (data) return false;
            return persist(snapshotFromAdmin(manuals, tickets), 'admin');
        },
        saveAdmin(manuals, tickets) {
            if (!data) return false;
            return persist(snapshotFromAdmin(manuals, tickets), 'admin');
        },
        syncModel
    };

    window.addEventListener('storage', event => {
        if (event.key !== STORAGE_KEY) return;
        if (!event.newValue) {
            data = null;
            return;
        }
        try {
            const next = JSON.parse(event.newValue);
            if (!next || next.version !== 1 || !next.manuals || !Array.isArray(next.tickets)) {
                throw new Error('Stored Truspace data has an unsupported format.');
            }
            data = next;
            notify(data);
        } catch (error) {
            reportStorageError(error);
        }
    });

    window.addEventListener('truspace:storage-error', event => {
        const message = 'Shared data could not be saved. Changes may not appear in the other page.';
        const toast = document.getElementById('tkToast') || document.getElementById('ticketToast');
        if (toast) {
            toast.textContent = message;
            toast.hidden = false;
        }
    });

    window.TruDataLabels = { stateLabel, priorityLabel, priorityCode, slug };
})();
