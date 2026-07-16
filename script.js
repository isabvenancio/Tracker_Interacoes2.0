/* ==========================================================================
   PROJECT CONTROL LOGIC & DATABASE (NEW UPGRADED STRUCTURE)
   ========================================================================== */

// 10 Active Projects matching image 4
const activeProjects = [
    {
        id: 'p1',
        name: 'Sistema de Monitoramento',
        priority: 'Alta',
        type: 'Normal',
        sector: 'Interno',
        external: false,
        responsibleName: 'Ana Silva',
        responsibleRole: 'Engenheira de Software',
        responsibleInitials: 'AS',
        start: '01/05',
        end: '15/05',
        percent: 75,
        stage: 'Desenvolvimento',
        impediments: 'Aguardando aprovação da infraestrutura',
        currentWeekInteractions: '3/5',
        previousWeekInteractions: '3/5',
        weekdayLogs: [
            { day: 'SEG', done: true, confirmed: true },
            { day: 'TER', done: false, confirmed: false },
            { day: 'QUA', done: true, confirmed: false },
            { day: 'QUI', done: true, confirmed: true },
            { day: 'SEX', done: false, confirmed: false }
        ]
    },
    {
        id: 'p2',
        name: 'Automação de Processos',
        priority: 'Média',
        type: 'Rápido',
        sector: 'Interno',
        external: false,
        responsibleName: 'Bruno Costa',
        responsibleRole: 'Analista QA',
        responsibleInitials: 'BC',
        start: '28/04',
        end: '20/05',
        percent: 45,
        stage: 'Testes Integrados',
        impediments: 'Bloqueios do projeto',
        currentWeekInteractions: '3/5',
        previousWeekInteractions: '2/5',
        weekdayLogs: [
            { day: 'SEG', done: true, confirmed: true },
            { day: 'TER', done: false, confirmed: false },
            { day: 'QUA', done: true, confirmed: true },
            { day: 'QUI', done: false, confirmed: false },
            { day: 'SEX', done: true, confirmed: true }
        ]
    },
    {
        id: 'p3',
        name: 'Dashboard Analytics',
        priority: 'Baixa',
        type: 'Normal',
        sector: 'Interno',
        external: false,
        responsibleName: 'Diana Rocha',
        responsibleRole: 'UI/UX Designer',
        responsibleInitials: 'DR',
        start: '10/04',
        end: '30/05',
        percent: 30,
        stage: 'Pausado',
        impediments: 'Falta de recursos de design',
        currentWeekInteractions: '2/5',
        previousWeekInteractions: '1/5',
        weekdayLogs: [
            { day: 'SEG', done: true, confirmed: true },
            { day: 'TER', done: false, confirmed: false },
            { day: 'QUA', done: false, confirmed: false },
            { day: 'QUI', done: false, confirmed: false },
            { day: 'SEX', done: true, confirmed: true }
        ]
    },
    {
        id: 'p4',
        name: 'PIT - Virginia',
        priority: 'Alta',
        type: 'Rápido',
        sector: 'Interno',
        external: false,
        responsibleName: 'Helena Martins',
        responsibleRole: 'Coordenadora de Projetos',
        responsibleInitials: 'HM',
        start: '20/04',
        end: '18/05',
        percent: 85,
        stage: 'Finalização',
        impediments: 'Bloqueios do projeto',
        currentWeekInteractions: '4/5',
        previousWeekInteractions: '4/5',
        weekdayLogs: [
            { day: 'SEG', done: true, confirmed: true },
            { day: 'TER', done: true, confirmed: true },
            { day: 'QUA', done: true, confirmed: true },
            { day: 'QUI', done: false, confirmed: false },
            { day: 'SEX', done: true, confirmed: true }
        ]
    },
    {
        id: 'p5',
        name: 'Sistema de Compliance',
        priority: 'Média',
        type: 'Normal',
        sector: 'Interno',
        external: false,
        responsibleName: 'Julia Alves',
        responsibleRole: 'Especialista em Compliance',
        responsibleInitials: 'JA',
        start: '01/05',
        end: '22/05',
        percent: 40,
        stage: 'Levantamento de Requisitos',
        impediments: 'Bloqueios do projeto',
        currentWeekInteractions: '2/5',
        previousWeekInteractions: '2/5',
        weekdayLogs: [
            { day: 'SEG', done: true, confirmed: false },
            { day: 'TER', done: false, confirmed: false },
            { day: 'QUA', done: false, confirmed: false },
            { day: 'QUI', done: true, confirmed: true },
            { day: 'SEX', done: false, confirmed: false }
        ]
    },
    {
        id: 'p6',
        name: 'Infraestrutura Cloud',
        priority: 'Alta',
        type: 'Rápido',
        sector: 'Interno',
        external: false,
        responsibleName: 'Kevin Rocha',
        responsibleRole: 'Engenheiro DevOps',
        responsibleInitials: 'KR',
        start: '28/04',
        end: '08/08',
        percent: 20,
        stage: 'Planejamento Inicial',
        impediments: 'Falta de documentação técnica',
        currentWeekInteractions: '2/5',
        previousWeekInteractions: '1/5',
        weekdayLogs: [
            { day: 'SEG', done: false, confirmed: false },
            { day: 'TER', done: false, confirmed: false },
            { day: 'QUA', done: true, confirmed: false },
            { day: 'QUI', done: false, confirmed: false },
            { day: 'SEX', done: true, confirmed: true }
        ]
    },
    {
        id: 'p7',
        name: 'Portal do Cliente',
        priority: 'Alta',
        type: 'Super Rápido',
        sector: 'Externo',
        external: true,
        responsibleName: 'Carlos Mendes',
        responsibleRole: 'Gerente de Produto',
        responsibleInitials: 'CM',
        start: '15/04',
        end: '10/05',
        percent: 90,
        stage: 'Homologação',
        impediments: 'Feedback do cliente pendente',
        currentWeekInteractions: '3/5',
        previousWeekInteractions: '4/5',
        weekdayLogs: [
            { day: 'SEG', done: false, confirmed: false },
            { day: 'TER', done: true, confirmed: true },
            { day: 'QUA', done: true, confirmed: true },
            { day: 'QUI', done: true, confirmed: false },
            { day: 'SEX', done: false, confirmed: false }
        ]
    },
    {
        id: 'p8',
        name: 'Integração API Externa',
        priority: 'Média',
        type: 'Rápido',
        sector: 'Externo',
        external: true,
        responsibleName: 'Eduardo Santos',
        responsibleRole: 'Arquiteto de Integração',
        responsibleInitials: 'ES',
        start: '05/05',
        end: '25/05',
        percent: 60,
        stage: 'Integração',
        impediments: 'Documentação da API incompleta',
        currentWeekInteractions: '2/5',
        previousWeekInteractions: '2/5',
        weekdayLogs: [
            { day: 'SEG', done: true, confirmed: false },
            { day: 'TER', done: false, confirmed: false },
            { day: 'QUA', done: true, confirmed: true },
            { day: 'QUI', done: false, confirmed: false },
            { day: 'SEX', done: false, confirmed: false }
        ]
    },
    {
        id: 'p9',
        name: 'PIT - Phyto Green',
        priority: 'Alta',
        type: 'Super Rápido',
        sector: 'Externo',
        external: true,
        responsibleName: 'Igor Santos',
        responsibleRole: 'Desenvolvedor Frontend',
        responsibleInitials: 'IS',
        start: '25/04',
        end: '12/05',
        percent: 55,
        stage: 'Desenvolvimento Acelerado',
        impediments: 'Aguardando liberação de recursos',
        currentWeekInteractions: '3/5',
        previousWeekInteractions: '3/5',
        weekdayLogs: [
            { day: 'SEG', done: false, confirmed: false },
            { day: 'TER', done: true, confirmed: true },
            { day: 'QUA', done: true, confirmed: true },
            { day: 'QUI', done: true, confirmed: false },
            { day: 'SEX', done: false, confirmed: false }
        ]
    },
    {
        id: 'p10',
        name: 'Portal de Vendas',
        priority: 'Média',
        type: 'Normal',
        sector: 'Externo',
        external: true,
        responsibleName: 'Laura Dias',
        responsibleRole: 'Product Owner',
        responsibleInitials: 'LD',
        start: '15/04',
        end: '30/05',
        percent: 15,
        stage: 'Pausado',
        impediments: 'Aguardando definição de escopo',
        currentWeekInteractions: '0/5',
        previousWeekInteractions: '0/5',
        weekdayLogs: [
            { day: 'SEG', done: false, confirmed: false },
            { day: 'TER', done: false, confirmed: false },
            { day: 'QUA', done: false, confirmed: false },
            { day: 'QUI', done: false, confirmed: false },
            { day: 'SEX', done: false, confirmed: false }
        ]
    }
];

// Archived Projects matching image 3
const archivedProjects = [
    {
        id: 'p_arch1',
        name: 'Migração de Dados Legacy',
        priority: 'Baixa',
        type: 'Normal',
        sector: 'Interno',
        external: false,
        responsibleName: 'Fernanda Lima',
        responsibleRole: 'Analista de Banco de Dados',
        responsibleInitials: 'FL',
        start: '15/03',
        end: '01/04',
        percent: 100,
        stage: 'Concluido',
        impediments: 'Bloqueios do projeto',
        currentWeekInteractions: '0/5',
        previousWeekInteractions: '0/5',
        weekdayLogs: [
            { day: 'SEG', done: false, confirmed: false },
            { day: 'TER', done: false, confirmed: false },
            { day: 'QUA', done: false, confirmed: false },
            { day: 'QUI', done: false, confirmed: false },
            { day: 'SEX', done: false, confirmed: false }
        ]
    },
    {
        id: 'p_arch2',
        name: 'App Mobile Redesign',
        priority: 'Alta',
        type: 'Super Rápido',
        sector: 'Externo',
        external: true,
        responsibleName: 'Gabriel Freitas',
        responsibleRole: 'UX Designer',
        responsibleInitials: 'GF',
        start: '01/03',
        end: '28/03',
        percent: 100,
        stage: 'Concluido',
        impediments: 'Bloqueios do projeto',
        currentWeekInteractions: '0/5',
        previousWeekInteractions: '0/5',
        weekdayLogs: [
            { day: 'SEG', done: false, confirmed: false },
            { day: 'TER', done: false, confirmed: false },
            { day: 'QUA', done: false, confirmed: false },
            { day: 'QUI', done: false, confirmed: false },
            { day: 'SEX', done: false, confirmed: false }
        ]
    }
];

// Memory References
let selectedProject = null;
const chartInstances = {};

/* ==========================================================================
   TABS NAV LOGIC
   ========================================================================== */
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            // Set buttons active state
            tabButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            // Set content active state
            tabContents.forEach(content => {
                content.classList.remove('active');
            });
            const activeContent = document.getElementById(`tab-${targetTab}`);
            activeContent.classList.add('active');

            setTimeout(() => {
                activeContent.style.opacity = '1';
            }, 10);

            // Re-render and draw charts for current visible tab
            initTabCharts(targetTab);
            renderViews();
        });
    });
}

/* ==========================================================================
   COLLAPSIBLE TABLES LOGIC
   ========================================================================== */
function initCollapsibleSections() {
    const headers = document.querySelectorAll('.collapsible-header');
    headers.forEach(header => {
        // Remove previous listeners to avoid duplicates
        const newHeader = header.cloneNode(true);
        header.parentNode.replaceChild(newHeader, header);

        newHeader.addEventListener('click', () => {
            const isExpanded = newHeader.getAttribute('aria-expanded') === 'true';
            newHeader.setAttribute('aria-expanded', !isExpanded);
        });
    });
}

/* ==========================================================================
   RENDER & FILTERING VIEWS
   ========================================================================== */
function renderViews() {
    // 1. Render Active Tab Elements
    const activePriority = document.getElementById('filter-priority-active').value;
    const activeType = document.getElementById('filter-type-active').value;
    const activeSearch = document.getElementById('input-search-active').value.toLowerCase();

    // Toggle active filters indicators
    const activeFilterTag = document.getElementById('active-filters-tag');
    if (activePriority !== 'Todas' || activeType !== 'Todos' || activeSearch !== '') {
        activeFilterTag.style.display = 'inline-flex';
    } else {
        activeFilterTag.style.display = 'none';
    }

    const filteredActive = activeProjects.filter(p => {
        const matchesPriority = activePriority === 'Todas' || p.priority === activePriority;
        const matchesType = activeType === 'Todos' || p.type === activeType;
        const matchesSearch = p.name.toLowerCase().includes(activeSearch) || p.responsibleName.toLowerCase().includes(activeSearch);
        return matchesPriority && matchesType && matchesSearch;
    });

    const activeInternos = filteredActive.filter(p => p.sector === 'Interno');
    const activeExternos = filteredActive.filter(p => p.sector === 'Externo');

    document.getElementById('count-internos-active').textContent = activeInternos.length;
    document.getElementById('count-externos-active').textContent = activeExternos.length;

    renderProjectRows(activeInternos, 'active-internos-body');
    renderProjectRows(activeExternos, 'active-externos-body');

    // 2. Render Archived Tab Elements
    const archPriority = document.getElementById('filter-priority-archived').value;
    const archType = document.getElementById('filter-type-archived').value;
    const archSearch = document.getElementById('input-search-archived').value.toLowerCase();

    const archFilterTag = document.getElementById('archived-filters-tag');
    if (archPriority !== 'Todas' || archType !== 'Todos' || archSearch !== '') {
        archFilterTag.style.display = 'inline-flex';
    } else {
        archFilterTag.style.display = 'none';
    }

    const filteredArch = archivedProjects.filter(p => {
        const matchesPriority = archPriority === 'Todas' || p.priority === archPriority;
        const matchesType = archType === 'Todos' || p.type === archType;
        const matchesSearch = p.name.toLowerCase().includes(archSearch) || p.responsibleName.toLowerCase().includes(archSearch);
        return matchesPriority && matchesType && matchesSearch;
    });

    const archInternos = filteredArch.filter(p => p.sector === 'Interno');
    const archExternos = filteredArch.filter(p => p.sector === 'Externo');

    document.getElementById('count-internos-archived').textContent = archInternos.length;
    document.getElementById('count-externos-archived').textContent = archExternos.length;

    renderProjectRows(archInternos, 'archived-internos-body');
    renderProjectRows(archExternos, 'archived-externos-body');
    
    // Setup Chevron arrows
    initCollapsibleSections();
}

function renderProjectRows(list, containerId) {
    const tbody = document.getElementById(containerId);
    tbody.innerHTML = '';

    if (list.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="14" style="text-align: center; color: var(--color-text-muted); padding: 24px;">
                    Nenhum projeto encontrado correspondente aos filtros.
                </td>
            </tr>
        `;
        return;
    }

    list.forEach(project => {
        const tr = document.createElement('tr');
        
        // Priority Badge CSS mapping
        let pClass = 'badge-media';
        if (project.priority === 'Alta') pClass = 'badge-alta';
        else if (project.priority === 'Baixa') pClass = 'badge-baixa';

        // Type Badge CSS mapping
        let tClass = '';
        if (project.type === 'Rápido') tClass = 'type-rapido';
        else if (project.type === 'Super Rápido') tClass = 'type-super';

        // Impediment Style Mapping
        const hasImpediment = project.impediments && project.impediments.toLowerCase() !== 'nenhum impedimento' && project.impediments.trim() !== '';
        const impedimentsHTML = hasImpediment 
            ? `<span class="td-impediments warning-active">${project.impediments}</span>`
            : `<span class="td-impediments no-impediment">Nenhum Impedimento</span>`;

        // Start HTML row elements construction
        tr.innerHTML = `
            <td class="td-project-name">
                <div>${project.name}</div>
                <div class="project-meta-badges">
                    <span class="project-priority-badge ${pClass}">${project.priority}</span>
                    ${project.type !== 'Normal' ? `<span class="project-type-badge ${tClass}">${project.type}</span>` : ''}
                </div>
            </td>
            <td class="td-responsible">
                <span class="responsible-badge">${project.responsibleInitials}</span>
                <span>${project.responsibleName}</span>
            </td>
            <td class="td-dates">
                <div><i data-lucide="calendar" style="width:11px; height:11px;"></i> Início: ${project.start}</div>
                <div style="margin-top: 4px;"><i data-lucide="clock" style="width:11px; height:11px;"></i> Fim: ${project.end}</div>
            </td>
            <td>
                <div class="progress-bar-container">
                    <div class="progress-bar-track">
                        <div class="progress-bar-fill" style="width: ${project.percent}%"></div>
                    </div>
                    <span>${project.percent}%</span>
                </div>
            </td>
            <td class="td-stage">${project.stage}</td>
            <td>${impedimentsHTML}</td>
            
            <!-- SEG to SEX interaction checkbox grid columns -->
            ${project.weekdayLogs.map((log, index) => `
                <td class="checkbox-cell">
                    <div class="week-checkbox-wrapper">
                        <div class="custom-checkbox ${log.done ? 'checked' : ''}" 
                             onclick="event.stopPropagation(); toggleWeekdayCheckbox('${project.id}', ${index})">
                        </div>
                        <span class="response-badge-mini ${log.confirmed ? 'active' : ''}" 
                              onclick="event.stopPropagation(); toggleClientConfirmBadge('${project.id}', ${index})">R</span>
                    </div>
                </td>
            `).join('')}
            
            <td style="font-weight:600; text-align:center;">${project.currentWeekInteractions}</td>
            
            <!-- Actions row buttons -->
            <td>
                <div class="action-buttons-group">
                    <button class="btn-row-action action-details" title="Ver Detalhes" onclick="event.stopPropagation(); openProjectDetails('${project.id}')">
                        <i data-lucide="file-text"></i>
                    </button>
                    <button class="btn-row-action action-edit" title="Editar" onclick="event.stopPropagation(); openProjectDetails('${project.id}')">
                        <i data-lucide="pencil"></i>
                    </button>
                    <button class="btn-row-action action-delete" title="Excluir" onclick="event.stopPropagation(); triggerDeleteProject('${project.id}')">
                        <i data-lucide="trash-2"></i>
                    </button>
                </div>
            </td>
        `;

        // Row clicks open the details drawer
        tr.addEventListener('click', () => {
            openDrawer(project);
        });

        tbody.appendChild(tr);
    });

    lucide.createIcons();
}

/* ==========================================================================
   INTERACTIVE GRID BUTTONS & INLINE ACTIONS
   ========================================================================== */
window.toggleWeekdayCheckbox = function(projectId, dayIndex) {
    const p = findProjectById(projectId);
    if (p) {
        const log = p.weekdayLogs[dayIndex];
        log.done = !log.done;
        
        // Auto toggle confirmation status off if unchecked
        if (!log.done) {
            log.confirmed = false;
        }
        
        // Update values
        recalculateProjectInteractions(p);
        saveProjectMemory();
        renderViews();
        updateKPIs();
        updateAllChartsData();
    }
};

window.toggleClientConfirmBadge = function(projectId, dayIndex) {
    const p = findProjectById(projectId);
    if (p) {
        const log = p.weekdayLogs[dayIndex];
        
        // Only allow confirming responses if interaction checkbox is done/checked
        if (!log.done) {
            showToast('Marque a interação semanal primeiro antes de responder!');
            return;
        }

        log.confirmed = !log.confirmed;
        
        saveProjectMemory();
        renderViews();
        updateKPIs();
        updateAllChartsData();

        if (log.confirmed) {
            showToast(`Resposta do cliente confirmada para "${p.name}" na ${log.day}!`);
        }
    }
};

function recalculateProjectInteractions(project) {
    const checkedCount = project.weekdayLogs.filter(l => l.done).length;
    project.currentWeekInteractions = `${checkedCount}/5`;
}

function findProjectById(id) {
    return activeProjects.find(p => p.id === id) || archivedProjects.find(p => p.id === id);
}

// Open Details directly from links/actions
window.openProjectDetails = function(projectId) {
    const p = findProjectById(projectId);
    if (p) openDrawer(p);
};

window.triggerDeleteProject = function(projectId) {
    const p = findProjectById(projectId);
    if (p) {
        if (confirm(`Deseja realmente excluir o projeto "${p.name}"?`)) {
            deleteProject(projectId);
        }
    }
};

function deleteProject(id) {
    let index = activeProjects.findIndex(p => p.id === id);
    if (index !== -1) {
        activeProjects.splice(index, 1);
    } else {
        index = archivedProjects.findIndex(p => p.id === id);
        if (index !== -1) {
            archivedProjects.splice(index, 1);
        }
    }
    
    saveProjectMemory();
    renderViews();
    updateKPIs();
    updateAllChartsData();
    showToast('Projeto excluído com sucesso!');
}

/* ==========================================================================
   RESET WEEKLY INTERACTIVE CHECKS
   ========================================================================== */
function resetWeeklyInteractions(tabType) {
    const list = tabType === 'arquivados' ? archivedProjects : activeProjects;
    
    list.forEach(p => {
        p.weekdayLogs.forEach(log => {
            log.done = false;
            log.confirmed = false;
        });
        recalculateProjectInteractions(p);
    });

    saveProjectMemory();
    renderViews();
    updateKPIs();
    updateAllChartsData();
    showToast('A semana atual foi resetada com sucesso para todos os projetos do painel!');
}

/* ==========================================================================
   DRAWER INTERACTIVITY (CIRCULAR PROGRESS & CRONOGRAMA)
   ========================================================================== */
const drawer = document.getElementById('project-drawer');
const overlay = document.getElementById('project-drawer-overlay');
const closeBtn = document.getElementById('btn-close-drawer');

function openDrawer(project) {
    selectedProject = project;

    // Title & status tags
    document.getElementById('drawer-project-title').textContent = project.name;
    document.getElementById('drawer-current-week-value').textContent = project.currentWeekInteractions;
    document.getElementById('drawer-previous-week-value').textContent = project.previousWeekInteractions;

    // Cronograma Dates (NEW)
    document.getElementById('drawer-start-date').value = project.start;
    document.getElementById('drawer-end-date').value = project.end;

    // SVG Circular Donut Progress (NEW)
    const donutRing = document.getElementById('drawer-donut-ring');
    const percentText = document.getElementById('drawer-completion-percent');
    
    percentText.textContent = `${project.percent}%`;
    
    // Set circle offset based on percentage (Radius is 55, Circumference is 345.57)
    const circumference = 2 * Math.PI * 55;
    donutRing.style.strokeDasharray = `${circumference} ${circumference}`;
    const offset = circumference - (project.percent / 100) * circumference;
    donutRing.style.strokeDashoffset = offset;

    // Responsible avatar & inputs
    document.getElementById('drawer-responsible-name').value = project.responsibleName;
    document.getElementById('drawer-responsible-role').value = project.responsibleRole;
    document.getElementById('drawer-responsible-avatar').textContent = project.responsibleInitials;

    // Stage & Impediments textareas
    document.getElementById('drawer-current-stage').value = project.stage;
    document.getElementById('drawer-impediments').value = project.impediments;

    // Badges Row
    const badgesContainer = document.getElementById('drawer-status-badges');
    badgesContainer.innerHTML = '';
    
    if (project.percent === 100) {
        badgesContainer.innerHTML += `<span class="badge badge-success">Concluido</span>`;
    } else if (project.percent < 40) {
        badgesContainer.innerHTML += `<span class="badge badge-danger">Crítico</span>`;
    } else {
        badgesContainer.innerHTML += `<span class="badge badge-warning">Em Progresso</span>`;
    }

    if (project.external) {
        badgesContainer.innerHTML += `<span class="badge badge-purple">Externo</span>`;
    } else {
        badgesContainer.innerHTML += `<span class="badge badge-gray">Interno</span>`;
    }

    // Render Weekday list items
    const weekdayList = document.getElementById('drawer-weekday-list');
    weekdayList.innerHTML = '';

    project.weekdayLogs.forEach((log, index) => {
        const li = document.createElement('li');
        li.className = 'weekday-item';
        li.style.cursor = 'pointer';
        li.title = 'Clique para alternar interação';
        
        const statusClass = log.done ? 'day-status interacted' : 'day-status';
        li.innerHTML = `
            <span class="day-label">${log.day}</span>
            <span class="${statusClass}">${log.status}</span>
        `;
        
        // Add click listener directly to toggle log.done
        li.addEventListener('click', () => {
            log.done = !log.done;
            if (!log.done) log.confirmed = false;
            log.status = log.done ? 'Interação realizada' : 'Sem interação';
            
            recalculateProjectInteractions(project);
            openDrawer(project); // refresh drawer values
            saveProjectMemory();
            renderViews();
            updateKPIs();
            updateAllChartsData();
        });

        weekdayList.appendChild(li);
    });

    // Toggle Overlay Animation class
    overlay.classList.add('open');
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
}

function closeDrawer() {
    if (!selectedProject) return;

    // Save inputs back to memory model
    selectedProject.responsibleName = document.getElementById('drawer-responsible-name').value;
    selectedProject.responsibleRole = document.getElementById('drawer-responsible-role').value;
    
    // Auto-update initials
    const nameParts = selectedProject.responsibleName.trim().split(' ');
    if (nameParts.length >= 2) {
        selectedProject.responsibleInitials = (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase();
    } else if (nameParts.length === 1 && nameParts[0].length > 0) {
        selectedProject.responsibleInitials = nameParts[0][0].toUpperCase() + (nameParts[0][1] || '').toUpperCase();
    }

    selectedProject.start = document.getElementById('drawer-start-date').value;
    selectedProject.end = document.getElementById('drawer-end-date').value;
    selectedProject.stage = document.getElementById('drawer-current-stage').value;
    selectedProject.impediments = document.getElementById('drawer-impediments').value;

    // Reset layout class
    overlay.classList.remove('open');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');

    saveProjectMemory();
    renderViews();
    updateKPIs();
    updateAllChartsData();

    selectedProject = null;
}

closeBtn.addEventListener('click', closeDrawer);
overlay.addEventListener('click', closeDrawer);

/* ==========================================================================
   MODAL DIALOG: "NOVO PROJETO" (NEW)
   ========================================================================== */
const newProjectModalOverlay = document.getElementById('new-project-modal-overlay');
const newProjectModal = document.getElementById('new-project-modal');
const btnCloseModal = document.getElementById('btn-close-modal');
const btnCancelModal = document.getElementById('btn-cancel-modal');
const formNewProject = document.getElementById('form-new-project');
const formProjectSector = document.getElementById('form-project-sector');

const btnToggleInterno = document.getElementById('btn-toggle-interno');
const btnToggleExterno = document.getElementById('btn-toggle-externo');

function openNewProjectModal() {
    formNewProject.reset();
    
    // Default Toggle states
    btnToggleInterno.classList.add('active');
    btnToggleExterno.classList.remove('active');
    formProjectSector.value = 'Interno';

    newProjectModalOverlay.classList.add('open');
    newProjectModal.classList.add('open');
    newProjectModal.setAttribute('aria-hidden', 'false');
}

function closeNewProjectModal() {
    newProjectModalOverlay.classList.remove('open');
    newProjectModal.classList.remove('open');
    newProjectModal.setAttribute('aria-hidden', 'true');
}

// Toggle Buttons Event Listeners
btnToggleInterno.addEventListener('click', () => {
    btnToggleInterno.classList.add('active');
    btnToggleExterno.classList.remove('active');
    formProjectSector.value = 'Interno';
});

btnToggleExterno.addEventListener('click', () => {
    btnToggleExterno.classList.add('active');
    btnToggleInterno.classList.remove('active');
    formProjectSector.value = 'Externo';
});

// Modal Actions Listeners
btnCloseModal.addEventListener('click', closeNewProjectModal);
btnCancelModal.addEventListener('click', closeNewProjectModal);
newProjectModalOverlay.addEventListener('click', closeNewProjectModal);

// Submit Form Handler
formNewProject.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-project-name').value;
    const sector = formProjectSector.value;
    const start = document.getElementById('form-start-date').value;
    const end = document.getElementById('form-end-date').value;
    
    const rawPriority = document.getElementById('form-priority').value;
    const priority = rawPriority.replace(/[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD00-\uDFFF]/g, '').trim(); // strip emojis
    const type = document.getElementById('form-project-type').value;

    const respName = document.getElementById('form-responsible-name').value;
    const respRole = document.getElementById('form-responsible-role').value;
    const initialStage = document.getElementById('form-initial-stage').value;

    // Get responsible initials
    let initials = 'SR';
    const nameParts = respName.trim().split(' ');
    if (nameParts.length >= 2) {
        initials = (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase();
    } else if (nameParts.length === 1 && nameParts[0].length > 0) {
        initials = nameParts[0].substring(0, 2).toUpperCase();
    }

    // Determine target array based on selected sector tab
    const newProj = {
        id: 'p_' + Date.now(),
        name: name,
        priority: priority,
        type: type,
        sector: sector,
        external: sector === 'Externo',
        responsibleName: respName,
        responsibleRole: respRole,
        responsibleInitials: initials,
        start: start,
        end: end,
        percent: 0,
        stage: initialStage,
        impediments: 'Nenhum Impedimento',
        currentWeekInteractions: '0/5',
        previousWeekInteractions: '0/5',
        weekdayLogs: [
            { day: 'SEG', done: false, confirmed: false },
            { day: 'TER', done: false, confirmed: false },
            { day: 'QUA', done: false, confirmed: false },
            { day: 'QUI', done: false, confirmed: false },
            { day: 'SEX', done: false, confirmed: false }
        ]
    };

    activeProjects.push(newProj);
    
    saveProjectMemory();
    closeNewProjectModal();
    renderViews();
    updateKPIs();
    updateAllChartsData();
    showToast(`Projeto "${name}" criado com sucesso!`);
});

// Setup modal triggers for open buttons
document.getElementById('btn-open-modal-active').addEventListener('click', openNewProjectModal);
document.getElementById('btn-open-modal-archived').addEventListener('click', openNewProjectModal);

/* ==========================================================================
   QUICK CREATION LOGIC (NEW)
   ========================================================================== */
function setupQuickAdd(inputElId, btnElId, sectorDefault) {
    const input = document.getElementById(inputElId);
    const btn = document.getElementById(btnElId);

    btn.addEventListener('click', () => {
        const name = input.value.trim();
        if (name === '') {
            showToast('Digite um nome para criar o projeto rapidamente!');
            return;
        }

        const newProj = {
            id: 'p_' + Date.now(),
            name: name,
            priority: 'Média',
            type: 'Normal',
            sector: sectorDefault,
            external: sectorDefault === 'Externo',
            responsibleName: 'Sem Responsável',
            responsibleRole: 'Não Definido',
            responsibleInitials: 'SR',
            start: '01/05',
            end: '30/05',
            percent: 0,
            stage: 'Planejamento',
            impediments: 'Nenhum Impedimento',
            currentWeekInteractions: '0/5',
            previousWeekInteractions: '0/5',
            weekdayLogs: [
                { day: 'SEG', done: false, confirmed: false },
                { day: 'TER', done: false, confirmed: false },
                { day: 'QUA', done: false, confirmed: false },
                { day: 'QUI', done: false, confirmed: false },
                { day: 'SEX', done: false, confirmed: false }
            ]
        };

        if (sectorDefault === 'Externo') {
            archivedProjects.push(newProj); // archived tab quick add targets archived list
        } else {
            activeProjects.push(newProj);
        }

        input.value = '';
        saveProjectMemory();
        renderViews();
        updateKPIs();
        updateAllChartsData();
        showToast(`Projeto "${name}" adicionado com sucesso!`);
    });

    // Quick add trigger key listener
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') btn.click();
    });
}

/* ==========================================================================
   LOCAL MEMORY PERSISTENCE & TOASTS
   ========================================================================== */
function saveProjectMemory() {
    localStorage.setItem('activeProjects', JSON.stringify(activeProjects));
    localStorage.setItem('archivedProjects', JSON.stringify(archivedProjects));
}

function loadProjectMemory() {
    const storedActive = localStorage.getItem('activeProjects');
    const storedArchived = localStorage.getItem('archivedProjects');
    
    if (storedActive) {
        activeProjects.length = 0;
        activeProjects.push(...JSON.parse(storedActive));
    }
    if (storedArchived) {
        archivedProjects.length = 0;
        archivedProjects.push(...JSON.parse(storedArchived));
    }
}

// Action Button Listeners in Drawer
document.getElementById('btn-export-pdf').addEventListener('click', () => {
    if (selectedProject) {
        showToast(`Relatório PDF gerado com sucesso para "${selectedProject.name}"!`);
    }
});

document.getElementById('btn-sharepoint').addEventListener('click', () => {
    if (selectedProject) {
        showToast(`Pasta do SharePoint aberta para "${selectedProject.name}".`);
    }
});

// Toast System
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `
        <div class="toast-body">
            <i data-lucide="info" class="toast-info-icon"></i>
            <span>${message}</span>
        </div>
    `;
    document.body.appendChild(toast);
    
    // Style toast dynamically
    toast.style.position = 'fixed';
    toast.style.bottom = '24px';
    toast.style.right = '24px';
    toast.style.backgroundColor = '#1e293b';
    toast.style.color = '#ffffff';
    toast.style.padding = '12px 20px';
    toast.style.borderRadius = '8px';
    toast.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
    toast.style.zIndex = '9999';
    toast.style.display = 'flex';
    toast.style.alignItems = 'center';
    toast.style.fontSize = '0.875rem';
    toast.style.fontWeight = '500';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.25s ease';
    
    lucide.createIcons();

    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
    }, 50);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        setTimeout(() => toast.remove(), 250);
    }, 3500);
}

// Helpers for opening drawer from other tabs
window.openProjectDetailsByName = function(name) {
    const project = activeProjects.find(p => p.name === name) || archivedProjects.find(p => p.name === name);
    if (project) {
        openDrawer(project);
    }
};

/* ==========================================================================
   KPI OVERALL INDICATORS SUMMARY
   ========================================================================== */
function updateKPIs() {
    const activeCount = activeProjects.length;
    const archivedCount = archivedProjects.length;
    
    // Total interactions count
    let totalInteractions = 0;
    let totalConfirmed = 0;
    activeProjects.forEach(p => {
        totalInteractions += p.weekdayLogs.filter(d => d.done).length;
        totalConfirmed += p.weekdayLogs.filter(d => d.confirmed).length;
    });

    const interactionRate = activeProjects.length > 0 
        ? Math.round((totalInteractions / (activeProjects.length * 5)) * 100) 
        : 0;

    document.getElementById('kpi-active-projects').textContent = activeCount;
    document.getElementById('kpi-archived-projects').textContent = archivedCount;
    document.getElementById('kpi-interactions').textContent = totalInteractions;
    document.getElementById('kpi-respostas').textContent = totalConfirmed; // matches client answers confirmed
    document.getElementById('kpi-rate').textContent = `${interactionRate}%`;

    // Duplicate alerts warning count verification
    const portalVendas = activeProjects.find(p => p.name === 'Portal de Vendas');
    const warningAlert = document.getElementById('alert-no-interactions');
    const warningAlertProj = document.getElementById('alert-no-interactions-projects');

    const showWarning = portalVendas && portalVendas.weekdayLogs.every(l => !l.done);
    
    if (warningAlert) warningAlert.style.display = showWarning ? 'flex' : 'none';
    if (warningAlertProj) warningAlertProj.style.display = showWarning ? 'flex' : 'none';
}

/* ==========================================================================
   CHART.JS LAYOUT CONFIG & SETUP
   ========================================================================== */
const chartTheme = {
    fontFamily: "'Inter', sans-serif",
    textColor: '#64748b',
    gridColor: '#f1f5f9',
    primaryColor: '#1e5adb',
    successColor: '#16a34a',
    dangerColor: '#ef4444',
    warningColor: '#f97316',
    grayColor: '#64748b'
};

function getCommonOptions(customOptions = {}) {
    return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: '#1e293b',
                titleFont: { family: chartTheme.fontFamily, size: 12 },
                bodyFont: { family: chartTheme.fontFamily, size: 12 },
                padding: 10,
                cornerRadius: 6
            }
        },
        scales: {
            x: {
                grid: { color: chartTheme.gridColor, drawBorder: false },
                ticks: { font: { family: chartTheme.fontFamily, size: 11 }, color: chartTheme.textColor }
            },
            y: {
                grid: { color: chartTheme.gridColor, drawBorder: false },
                ticks: { font: { family: chartTheme.fontFamily, size: 11 }, color: chartTheme.textColor }
            }
        },
        ...customOptions
    };
}

function initTabCharts(tabName) {
    if (tabName === 'dashboard') {
        initDashboardCharts();
    } else if (tabName === 'graficos') {
        initDetailedCharts();
    }
}

function initDashboardCharts() {
    // 1. Donut: Status Distribution
    const ctxStatus = document.getElementById('chart-status-distribution').getContext('2d');
    if (chartInstances['status']) chartInstances['status'].destroy();
    
    const inProgress = activeProjects.filter(p => p.stage !== 'Pausado' && p.percent < 100).length;
    const paused = activeProjects.filter(p => p.stage === 'Pausado').length;
    const completed = activeProjects.filter(p => p.percent === 100).length;

    chartInstances['status'] = new Chart(ctxStatus, {
        type: 'doughnut',
        data: {
            labels: ['Em Andamento', 'Parado', 'Concluído'],
            datasets: [{
                data: [inProgress, paused, completed],
                backgroundColor: [chartTheme.primaryColor, chartTheme.grayColor, chartTheme.successColor],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '72%',
            plugins: {
                legend: { display: false },
                tooltip: { backgroundColor: '#1e293b', padding: 10, cornerRadius: 6 }
            }
        }
    });

    // 2. Horizontal Bars: Internal vs External
    const ctxPerf = document.getElementById('chart-performance-io').getContext('2d');
    if (chartInstances['performance']) chartInstances['performance'].destroy();
    
    const internalCount = activeProjects.filter(p => !p.external).length;
    const externalCount = activeProjects.filter(p => p.external).length;

    chartInstances['performance'] = new Chart(ctxPerf, {
        type: 'bar',
        data: {
            labels: ['Projetos Internos', 'Projetos Externos'],
            datasets: [{
                data: [internalCount, externalCount],
                backgroundColor: '#10b981',
                borderRadius: 4,
                barThickness: 24
            }]
        },
        options: getCommonOptions({
            indexAxis: 'y',
            scales: {
                x: {
                    grid: { color: chartTheme.gridColor, drawBorder: false },
                    ticks: { stepSize: 2, font: { family: chartTheme.fontFamily }, color: chartTheme.textColor },
                    max: 8
                },
                y: {
                    grid: { display: false, drawBorder: false },
                    ticks: { font: { family: chartTheme.fontFamily, weight: '500' }, color: chartTheme.textColor }
                }
            }
        })
    });

    // 3. Vertical Bars: Interactions Comparison
    const ctxInter = document.getElementById('chart-interactions-comparison').getContext('2d');
    if (chartInstances['interactions']) chartInstances['interactions'].destroy();
    
    let currentInterCount = 0;
    activeProjects.forEach(p => {
        currentInterCount += p.weekdayLogs.filter(d => d.done).length;
    });

    chartInstances['interactions'] = new Chart(ctxInter, {
        type: 'bar',
        data: {
            labels: ['Semana Atual', 'Semana Anterior'],
            datasets: [{
                data: [currentInterCount, 22],
                backgroundColor: chartTheme.primaryColor,
                borderRadius: 4,
                barThickness: 50
            }]
        },
        options: getCommonOptions({
            scales: {
                x: {
                    grid: { display: false, drawBorder: false },
                    ticks: { font: { family: chartTheme.fontFamily, weight: '500' }, color: chartTheme.textColor }
                },
                y: {
                    grid: { color: chartTheme.gridColor, drawBorder: false },
                    ticks: { stepSize: 6, font: { family: chartTheme.fontFamily }, color: chartTheme.textColor },
                    max: 30
                }
            }
        })
    });

    // 4. Vertical Bars: Avg Completion by Sector
    const ctxAvg = document.getElementById('chart-avg-completion').getContext('2d');
    if (chartInstances['avgCompletion']) chartInstances['avgCompletion'].destroy();

    const internals = activeProjects.filter(p => !p.external);
    const externals = activeProjects.filter(p => p.external);
    
    const avgInternal = Math.round(internals.reduce((sum, p) => sum + p.percent, 0) / (internals.length || 1));
    const avgExternal = Math.round(externals.reduce((sum, p) => sum + p.percent, 0) / (externals.length || 1));

    chartInstances['avgCompletion'] = new Chart(ctxAvg, {
        type: 'bar',
        data: {
            labels: ['Interno', 'Externo'],
            datasets: [{
                data: [avgInternal, avgExternal],
                backgroundColor: '#10b981',
                borderRadius: 4,
                barThickness: 60
            }]
        },
        options: getCommonOptions({
            scales: {
                x: {
                    grid: { display: false, drawBorder: false },
                    ticks: { font: { family: chartTheme.fontFamily, weight: '500' }, color: chartTheme.textColor }
                },
                y: {
                    grid: { color: chartTheme.gridColor, drawBorder: false },
                    ticks: { stepSize: 25, font: { family: chartTheme.fontFamily }, color: chartTheme.textColor },
                    max: 100
                }
            }
        })
    });
}

function initDetailedCharts() {
    // 5. Full Width: % Concluída
    const ctxCompleted = document.getElementById('chart-percent-completed').getContext('2d');
    if (chartInstances['completedAll']) chartInstances['completedAll'].destroy();

    const labels = activeProjects.map(p => p.name.toUpperCase());
    const dataValues = activeProjects.map(p => p.percent);
    
    const barColors = dataValues.map(val => {
        if (val >= 75) return chartTheme.successColor;
        if (val >= 40) return chartTheme.dangerColor;
        return chartTheme.grayColor;
    });

    chartInstances['completedAll'] = new Chart(ctxCompleted, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                data: dataValues,
                backgroundColor: barColors,
                borderRadius: 4,
                barThickness: 16
            }]
        },
        options: getCommonOptions({
            scales: {
                x: {
                    grid: { display: false, drawBorder: false },
                    ticks: {
                        font: { family: chartTheme.fontFamily, size: 8, weight: '600' },
                        color: chartTheme.textColor,
                        maxRotation: 45,
                        minRotation: 45
                    }
                },
                y: {
                    grid: { color: chartTheme.gridColor, drawBorder: false },
                    ticks: { stepSize: 20, font: { family: chartTheme.fontFamily }, color: chartTheme.textColor },
                    max: 100
                }
            }
        })
    });

    // 6. STMGO % Concluída
    const ctxStmgo = document.getElementById('chart-stmgo-progress').getContext('2d');
    if (chartInstances['stmgo']) chartInstances['stmgo'].destroy();

    const stmgoProjects = ['Sistema de Monitoramento', 'Automação de Processos', 'Dashboard Analytics', 'PIT - Virginia', 'Sistema de Compliance', 'Infraestrutura Cloud'];
    const stmgoLabels = stmgoProjects.map(name => name.substring(0, 14).toUpperCase());
    const stmgoData = stmgoProjects.map(name => {
        const p = activeProjects.find(item => item.name === name);
        return p ? p.percent : 0;
    });

    chartInstances['stmgo'] = new Chart(ctxStmgo, {
        type: 'bar',
        data: {
            labels: stmgoLabels,
            datasets: [{
                data: stmgoData,
                backgroundColor: chartTheme.primaryColor,
                borderRadius: 3,
                barThickness: 12
            }]
        },
        options: getCommonOptions({
            scales: {
                x: {
                    grid: { display: false, drawBorder: false },
                    ticks: {
                        font: { family: chartTheme.fontFamily, size: 8, weight: '600' },
                        color: chartTheme.textColor,
                        maxRotation: 45,
                        minRotation: 45
                    }
                },
                y: {
                    grid: { color: chartTheme.gridColor, drawBorder: false },
                    ticks: { stepSize: 20, font: { family: chartTheme.fontFamily }, color: chartTheme.textColor },
                    max: 100
                }
            }
        })
    });

    // 7. Projetos Relâmpagos Semáforo
    const ctxLight = document.getElementById('chart-lightning-semaphore').getContext('2d');
    if (chartInstances['lightning']) chartInstances['lightning'].destroy();

    const lightProjects = ['Automação de Processos', 'Portal do Cliente', 'Integração API Externa', 'PIT - Virginia', 'PIT - Phyto Green', 'Infraestrutura Cloud'];
    const lightLabels = lightProjects.map(name => name.toUpperCase());
    const lightData = lightProjects.map(name => {
        const p = activeProjects.find(item => item.name === name);
        return p ? p.percent : 0;
    });

    chartInstances['lightning'] = new Chart(ctxLight, {
        type: 'bar',
        data: {
            labels: lightLabels,
            datasets: [{
                data: lightData,
                backgroundColor: '#1e293b',
                borderRadius: 3,
                barThickness: 12
            }]
        },
        options: getCommonOptions({
            scales: {
                x: {
                    grid: { display: false, drawBorder: false },
                    ticks: {
                        font: { family: chartTheme.fontFamily, size: 8, weight: '600' },
                        color: chartTheme.textColor,
                        maxRotation: 45,
                        minRotation: 45
                    }
                },
                y: {
                    grid: { color: chartTheme.gridColor, drawBorder: false },
                    ticks: { stepSize: 20, font: { family: chartTheme.fontFamily }, color: chartTheme.textColor },
                    max: 100
                }
            }
        })
    });
}

function updateAllChartsData() {
    const activeTab = document.querySelector('.tab-btn.active').getAttribute('data-tab');
    initTabCharts(activeTab);
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    // Load local storage edits if any
    loadProjectMemory();
    
    // Setup tab listeners
    initTabs();

    // Setup input key listeners for search and filters
    const searchActive = document.getElementById('input-search-active');
    const searchArch = document.getElementById('input-search-archived');
    const prioActive = document.getElementById('filter-priority-active');
    const typeActive = document.getElementById('filter-type-active');
    const prioArch = document.getElementById('filter-priority-archived');
    const typeArch = document.getElementById('filter-type-archived');

    [searchActive, searchArch].forEach(el => el.addEventListener('input', renderViews));
    [prioActive, typeActive, prioArch, typeArch].forEach(el => el.addEventListener('change', renderViews));

    // Setup Quick creation logic
    setupQuickAdd('input-quick-add-active', 'btn-quick-add-active', 'Interno');
    setupQuickAdd('input-quick-add-archived', 'btn-quick-add-archived', 'Externo');

    // Setup Reset Week buttons
    document.getElementById('btn-reset-week-active').addEventListener('click', () => resetWeeklyInteractions('active'));
    document.getElementById('btn-reset-week-archived').addEventListener('click', () => resetWeeklyInteractions('arquivados'));

    // Render tables and sections
    renderViews();
    
    // Calculate and draw initial KPIs & charts
    updateKPIs();
    initTabCharts('dashboard');
    
    // Setup vector icons
    lucide.createIcons();
});
