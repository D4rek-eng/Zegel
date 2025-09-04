document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const container = document.getElementById('unitsContainer');
    const filterPeriodo = document.getElementById('filterPeriodo');
    const filterDia = document.getElementById('filterDia');
    const filterModalidad = document.getElementById('filterModalidad');
    const filterDocente = document.getElementById('filterDocente');
    const filterTipo = document.getElementById('filterTipo');
    const filterHorario = document.getElementById('filterHorario');
    const toggleCompact = document.getElementById('toggleCompact');
    const showSoloFavoritos = document.getElementById('showSoloFavoritos');

    let units = [];
    let compact = false;
    let onlyFavorites = false;

    loadUnits();
    restorePreferences();

    searchInput.addEventListener('input', render);
    [filterPeriodo, filterDia, filterModalidad, filterDocente, filterTipo, filterHorario].forEach(sel => sel.addEventListener('change', render));

    toggleCompact.addEventListener('click', () => {
        compact = !compact;
        savePreferences();
        updateViewMode();
    });

    showSoloFavoritos.addEventListener('click', () => {
        onlyFavorites = !onlyFavorites;
        showSoloFavoritos.classList.toggle('btn-primary', onlyFavorites);
        savePreferences();
        render();
    });

    function updateViewMode() {
        container.classList.toggle('compact', compact);
        toggleCompact.classList.toggle('btn-primary', compact);
    }

    function savePreferences() {
        localStorage.setItem('units_compact', String(compact));
        localStorage.setItem('units_only_favs', String(onlyFavorites));
    }

    function restorePreferences() {
        compact = localStorage.getItem('units_compact') === 'true';
        onlyFavorites = localStorage.getItem('units_only_favs') === 'true';
        updateViewMode();
        if (onlyFavorites) showSoloFavoritos.classList.add('btn-primary');
    }

    async function loadUnits() {
        try {
            const res = await fetch('data/units.json', { cache: 'no-store' });
            units = await res.json();
            hydrateFavorites();
            populateFilters(units);
            updateSummary(units);
            buildWeeklyCalendar(units);
            render();
        } catch (e) {
            console.error('Error cargando unidades:', e);
            container.innerHTML = '<div class="coming-soon">No se pudieron cargar las unidades.</div>';
        }
    }

    function hydrateFavorites() {
        const favs = JSON.parse(localStorage.getItem('units_favorites') || '[]');
        units.forEach(u => { u.favorite = favs.includes(u.id); });
    }

    function persistFavorites() {
        const favs = units.filter(u => u.favorite).map(u => u.id);
        localStorage.setItem('units_favorites', JSON.stringify(favs));
    }

    function populateFilters(data) {
        const periodos = Array.from(new Set(data.map(u => u.periodo))).sort();
        const docentes = Array.from(new Set(data.map(u => u.docente))).sort();
        const tipos = Array.from(new Set(data.map(u => u.tipo).filter(Boolean))).sort();
        const horarios = ['Mañana','Tarde','Noche'];
        filterPeriodo.innerHTML = '<option value="">Todos los periodos</option>' + periodos.map(p => `<option value="${p}">${p}</option>`).join('');
        filterDocente.innerHTML = '<option value="">Todos los docentes</option>' + docentes.map(d => `<option value="${d}">${d}</option>`).join('');
        filterTipo.innerHTML = '<option value="">Todos los tipos</option>' + tipos.map(t => `<option value="${t}">${t}</option>`).join('');
        filterHorario.innerHTML = '<option value="">Todos los horarios</option>' + horarios.map(h => `<option value="${h}">${h}</option>`).join('');
    }

    function filterUnits() {
        const q = (searchInput.value || '').toLowerCase();
        return units
            .filter(u => !filterPeriodo.value || u.periodo === filterPeriodo.value)
            .filter(u => !filterDia.value || u.dia === filterDia.value)
            .filter(u => !filterModalidad.value || u.modalidad === filterModalidad.value)
            .filter(u => !filterDocente.value || u.docente === filterDocente.value)
            .filter(u => !filterTipo.value || u.tipo === filterTipo.value)
            .filter(u => !filterHorario.value || classifyHour(u.horario) === filterHorario.value)
            .filter(u => !q || u.nombre.toLowerCase().includes(q) || u.docente.toLowerCase().includes(q))
            .filter(u => !onlyFavorites || u.favorite)
            .sort((a, b) => Number(b.favorite) - Number(a.favorite));
    }

    function classifyHour(hh) {
        // expects format "HH:MM - HH:MM"
        const start = (hh || '').split('-')[0]?.trim();
        const hour = Number((start||'').split(':')[0]) || 0;
        if (hour < 12) return 'Mañana';
        if (hour < 18) return 'Tarde';
        return 'Noche';
    }

    function render() {
        const list = filterUnits();
        if (list.length === 0) {
            container.innerHTML = '<div class="coming-soon">Sin resultados</div>';
            return;
        }
        // Group by periodo
        const groups = {};
        list.forEach(u => { groups[u.periodo] = groups[u.periodo] || []; groups[u.periodo].push(u); });
        container.innerHTML = Object.keys(groups).sort().map(periodo => `
            <section class="units-period">
                <header class="units-period-header"><h3>${periodo}</h3></header>
                <div class="units-grid">${groups[periodo].map(renderCard).join('')}</div>
            </section>
        `).join('');
        attachCardEvents();
    }

    function renderCard(u) {
        const areaColor = u.areaColor || '#4A90E2';
        const progress = Math.max(0, Math.min(100, Number(u.progreso || 0)));
        const estadoClass = u.estado === 'Finalizado' ? 'state-done' : (u.estado === 'Pendiente' ? 'state-pending' : 'state-inprogress');
        const docenteImg = u.docenteFoto || 'foto_perfil.jpg';
        return `
        <article class="unit-card" data-unit-id="${u.id}" data-area-color style="--area-color:${areaColor}">
            <div class="unit-card-header">
                <div>
                    <div class="unit-badge"><i class="fas fa-book"></i>${u.area}</div>
                    <div class="unit-title">${u.nombre}</div>
                </div>
                <div class="d-flex align-center" style="gap:8px">
                    <span class="state-chip ${estadoClass}">${u.estado}</span>
                    <button class="favorite-btn" title="Favorito">
                        <i class="${u.favorite ? 'fas' : 'far'} fa-star"></i>
                    </button>
                </div>
            </div>
            <div class="unit-meta">
                <span title="Modalidad"><i class="fas fa-chalkboard"></i> ${u.modalidad}</span>
                <span title="Horario"><i class="fas fa-clock"></i> ${u.dia} ${u.horario}</span>
                <span title="Docente" class="teacher"><img src="${docenteImg}" alt="${u.docente}"><span>${u.docente}</span></span>
            </div>
            <div class="unit-progress">
                <div class="progress-bar"><div class="progress-bar-fill" style="width:${progress}%"></div></div>
                <div class="progress-label">${progress}%</div>
            </div>
            <div class="unit-actions">
                <div class="unit-quick">
                    <button class="icon-btn" title="Materiales" data-action="materiales"><i class="fas fa-folder-open"></i></button>
                    <button class="icon-btn" title="Tareas" data-action="tareas"><i class="fas fa-list-check"></i></button>
                    <button class="icon-btn" title="Foro" data-action="foro"><i class="fas fa-comments"></i></button>
                    <button class="icon-btn" title="Evaluaciones" data-action="evaluaciones"><i class="fas fa-check-circle"></i></button>
                    <button class="icon-btn" title="Añadir al calendario" data-action="calendar"><i class="fas fa-calendar-plus"></i></button>
                </div>
                <div class="unit-primary">
                    <a class="btn btn-primary" href="#" data-action="ver">
                        Ver mi unidad didáctica
                    </a>
                </div>
            </div>
            <div class="unit-footer">
                <div class="unit-tags">
                    ${(u.etiquetas || []).map(t => `<span class=\"unit-tag\">${t}</span>`).join('')}
                </div>
                <span>
                    <i class="fas fa-hourglass-half"></i> <span class="countdown" data-next="${u.proximaClase || ''}"></span>
                </span>
            </div>
        </article>`;
    }

    function attachCardEvents() {
        container.querySelectorAll('.favorite-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const card = btn.closest('.unit-card');
                const id = card.getAttribute('data-unit-id');
                const unit = units.find(x => String(x.id) === String(id));
                if (!unit) return;
                unit.favorite = !unit.favorite;
                persistFavorites();
                render();
            });
        });

        container.querySelectorAll('[data-action="calendar"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const card = btn.closest('.unit-card');
                const id = card.getAttribute('data-unit-id');
                const unit = units.find(x => String(x.id) === String(id));
                if (!unit) return;
                exportToCalendar(unit);
            });
        });

        // Modal open
        container.querySelectorAll('[data-action="ver"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const card = link.closest('.unit-card');
                const id = card.getAttribute('data-unit-id');
                const unit = units.find(x => String(x.id) === String(id));
                if (!unit) return;
                openUnitModal(unit);
            });
        });

        startCountdowns();
    }

    function exportToCalendar(unit) {
        const title = `${unit.nombre} - Clase`;
        const details = `Docente: ${unit.docente} | Modalidad: ${unit.modalidad}`;
        const location = unit.modalidad === 'Presencial' ? 'Campus Zegel IPAE' : 'Aula Virtual';
        const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;
        window.open(url, '_blank');
    }

    function updateSummary(list) {
        const total = list.length;
        const enCurso = list.filter(u => u.estado === 'En curso').length;
        const promedio = Math.round((list.reduce((a, u) => a + (u.nota || 0), 0) / (list.filter(u => u.nota != null).length || 1)) * 10) / 10;
        document.getElementById('sumTotal').textContent = String(total);
        document.getElementById('sumEnCurso').textContent = String(enCurso);
        document.getElementById('sumPromedio').textContent = isNaN(promedio) ? '-' : String(promedio);
    }

    function buildWeeklyCalendar(list) {
        const grid = document.getElementById('wcGrid');
        if (!grid) return;
        const days = ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
        grid.innerHTML = days.map(d => `<div class="wc-cell"><div class="wc-day">${d}</div></div>`).join('');
        // simple events rendering
        list.forEach(u => {
            const idx = days.indexOf(u.dia);
            if (idx < 0) return;
            const cell = grid.children[idx];
            const ev = document.createElement('div');
            ev.className = 'wc-event';
            ev.textContent = u.nombre;
            ev.addEventListener('click', () => openUnitModal(u));
            cell.appendChild(ev);
        });
    }

    function startCountdowns() {
        const nodes = document.querySelectorAll('.countdown');
        function update() {
            nodes.forEach(node => {
                const next = node.getAttribute('data-next');
                if (!next) { node.textContent = '—'; return; }
                const diff = new Date(next) - new Date();
                if (diff <= 0) { node.textContent = 'En curso o finalizado'; return; }
                const hrs = Math.floor(diff / 36e5);
                const mins = Math.floor((diff % 36e5) / 6e4);
                node.textContent = `${hrs}h ${mins}m`;
            });
        }
        update();
        setInterval(update, 60000);
    }

    // Modal logic
    const unitModal = document.getElementById('unitModal');
    const unitModalClose = document.getElementById('unitModalClose');
    const unitModalCancel = document.getElementById('unitModalCancel');
    const unitModalTitle = document.getElementById('unitModalTitle');
    const unitModalBody = document.getElementById('unitModalBody');
    const unitOpenFull = document.getElementById('unitOpenFull');
    const unitTabs = document.getElementById('unitTabs');
    const unitTabContent = document.getElementById('unitTabContent');

    function openUnitModal(u) {
        unitModalTitle.textContent = u.nombre;
        unitModalBody.innerHTML = `
            <div class="d-flex align-center" style="gap:12px; margin-bottom:12px;">
                <img src="${u.docenteFoto || 'foto_perfil.jpg'}" alt="${u.docente}" style="width:40px;height:40px;border-radius:50%;object-fit:cover;border:1px solid var(--border-color)">
                <div>
                    <div><i class="fas fa-user"></i> ${u.docente}</div>
                    <div><i class="fas fa-clock"></i> ${u.dia} ${u.horario}</div>
                    <div><i class="fas fa-chalkboard"></i> ${u.modalidad}</div>
                </div>
            </div>
        `;
        unitOpenFull.href = '#';
        unitModal.classList.add('active');
        unitModal.style.opacity = '1';
        unitModal.style.visibility = 'visible';

        // Default to materiales
        setActiveTab('materiales');
        renderTab(u, 'materiales');

        // Wire tabs
        unitTabs.querySelectorAll('button').forEach(btn => {
            btn.onclick = () => {
                const tab = btn.getAttribute('data-tab');
                setActiveTab(tab);
                renderTab(u, tab);
            };
        });
    }

    function closeUnitModal() {
        unitModal.classList.remove('active');
        unitModal.style.opacity = '';
        unitModal.style.visibility = '';
    }

    [unitModalClose, unitModalCancel].forEach(btn => btn && btn.addEventListener('click', closeUnitModal));
    unitModal && unitModal.addEventListener('click', (e) => {
        if (e.target === unitModal) closeUnitModal();
    });

    function setActiveTab(tab) {
        unitTabs.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        const btn = unitTabs.querySelector(`[data-tab="${tab}"]`);
        if (btn) btn.classList.add('active');
    }

    function renderTab(unit, tab) {
        const asList = (items, mapper) => items && items.length
            ? `<div class="tab-list">${items.map(mapper).join('')}</div>`
            : `<div class="tab-item">No hay datos</div>`;

        if (tab === 'materiales') {
            unitTabContent.innerHTML = asList(unit.materiales || [], m => `
                <div class="tab-item"><span><i class="fas fa-file"></i> ${m.titulo} (${m.tipo})</span><a href="${m.url}" class="btn btn-secondary btn-sm">Abrir</a></div>`);
        } else if (tab === 'tareas') {
            unitTabContent.innerHTML = asList(unit.tareas || [], t => `
                <div class="tab-item"><span>${t.titulo}</span><span class="meta">Vence: ${t.vence || '-'}</span></div>`);
        } else if (tab === 'foros') {
            unitTabContent.innerHTML = asList(unit.foros || [], f => `
                <div class="tab-item"><span>${f.titulo}</span><span class="meta"><i class="fas fa-message"></i> ${f.mensajes || 0}</span></div>`);
        }
    }
});


