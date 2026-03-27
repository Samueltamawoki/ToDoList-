// Atalho para selecionar elementos
const el = id => document.getElementById(id);

// Estado da aplicação
let tasks = JSON.parse(localStorage.getItem('kanban_tasks')) || [];
const config = {
    todo:  { next: 'doing', icon: '📌', color: '#ffb347' },
    doing: { next: 'done',  icon: '🔨', color: '#3498db' },
    done:  { next: null,    icon: '✅', color: '#2ecc71' }
};

// --- Lógica do Kanban ---
const render = () => {
    ['todo', 'doing', 'done'].forEach(status => {
        const filtered = tasks.filter(t => t.status === status);
        el(`${status}Count`).innerText = filtered.length;
        el(`${status}List`).innerHTML = filtered.map(t => `
            <div class="task-card" style="border-left-color: ${config[status].color}" onclick="moveTask('${t.id}')">
                <span>${config[status].icon} ${t.title}</span>
                <button onclick="event.stopPropagation(); deleteTask('${t.id}')">🗑️</button>
            </div>
        `).join('') || '<div style="text-align:center; opacity:0.3; padding:10px;">Vazio</div>';
    });
    localStorage.setItem('kanban_tasks', JSON.stringify(tasks));
};

window.addTask = () => {
    const input = el('taskInput');
    if (!input.value.trim()) return;
    tasks.push({ id: Date.now().toString(), title: input.value, status: el('statusSelect').value });
    input.value = '';
    render();
};

window.moveTask = id => {
    const task = tasks.find(t => t.id === id);
    if (config[task.status].next) {
        task.status = config[task.status].next;
        render();
    }
};

window.deleteTask = id => {
    tasks = tasks.filter(t => t.id !== id);
    render();
};

// --- Lógica do Nome (O que você adicionou por último) ---
const atualizarSaudacao = () => {
    const nome = localStorage.nome1;
    el('headerTitle').innerText = nome ? `Kanban de ${nome}` : "Kanban Flow";
};

// Eventos de clique
el('addBtn').onclick = addTask;
el('clearAllBtn').onclick = () => { if(confirm("Limpar tudo?")) { tasks = []; render(); } };

// Inicialização
render();
atualizarSaudacao();