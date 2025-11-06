// ========================================
// ÉTAPE 1 : DONNÉES JSON (Priorités et Tâches)
// ========================================

// Données des priorités (avec clés primaires)
let priorities = [];

// Données des tâches (stockées dans localStorage)
let tasks = [];

// Variable pour stocker l'ID de la tâche à supprimer
let taskToDelete = null;

// ========================================
// INITIALISATION DE L'APPLICATION
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Charger les données JSON
    loadPriorities();
    
    // Charger les tâches depuis localStorage
    loadTasksFromLocalStorage();
    
    // Initialiser les écouteurs d'événements
    initEventListeners();
    
    // Afficher les tâches
    renderTasks();
});

// ========================================
// ÉTAPE 1 : CHARGEMENT DES DONNÉES JSON
// ========================================

function loadPriorities() {
    // Charger les priorités depuis data.json
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            priorities = data.priorities;
            
            // Générer dynamiquement les options du select (ÉTAPE 2)
            generatePriorityOptions();
            
            // Initialiser localStorage avec les tâches exemple si vide
            const storedTasks = localStorage.getItem('tasks');
            if (!storedTasks) {
                tasks = data.tasks;
                saveTasksToLocalStorage();
            }
            
            // Afficher les tâches
            renderTasks();
        })
        .catch(error => {
            console.error('Erreur lors du chargement des données:', error);
            showToast('Erreur lors du chargement des données', 'error');
        });
}

// ========================================
// ÉTAPE 2 : GÉNÉRATION DYNAMIQUE DU FORMULAIRE
// ========================================

function generatePriorityOptions() {
    const prioritySelect = document.getElementById('priority');
    
    // Vider les options existantes (sauf la première)
    prioritySelect.innerHTML = '<option value="">Sélectionnez une priorité</option>';
    
    // Générer les options dynamiquement depuis les données JSON
    priorities.forEach(priority => {
        const option = document.createElement('option');
        option.value = priority.id;
        option.textContent = priority.label;
        prioritySelect.appendChild(option);
    });
}

// ========================================
// ÉTAPE 3 : GESTION DU LOCALSTORAGE
// ========================================

// Charger les tâches depuis localStorage
function loadTasksFromLocalStorage() {
    const storedTasks = localStorage.getItem('tasks');
    
    if (storedTasks) {
        // Utiliser JSON.parse() pour reconstituer l'array
        tasks = JSON.parse(storedTasks);
    } else {
        tasks = [];
    }
}

// Sauvegarder les tâches dans localStorage
function saveTasksToLocalStorage() {
    // Utiliser JSON.stringify() pour convertir en chaîne de texte
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// ========================================
// ÉTAPE 3 : AJOUT D'UNE NOUVELLE TÂCHE
// ========================================

function initEventListeners() {
    // Formulaire d'ajout de tâche
    const taskForm = document.getElementById('taskForm');
    taskForm.addEventListener('submit', handleFormSubmit);
    
    // Filtres et tri
    const filterStatus = document.getElementById('filterStatus');
    const sortBy = document.getElementById('sortBy');
    
    filterStatus.addEventListener('change', renderTasks);
    sortBy.addEventListener('change', renderTasks);
    
    // Modale de suppression
    const cancelDelete = document.getElementById('cancelDelete');
    const confirmDelete = document.getElementById('confirmDelete');
    
    cancelDelete.addEventListener('click', closeDeleteModal);
    confirmDelete.addEventListener('click', confirmDeleteTask);
}

function handleFormSubmit(event) {
    event.preventDefault();
    
    // Lecture des valeurs saisies dans les champs de formulaire
    const title = document.getElementById('title').value.trim();
    const description = document.getElementById('description').value.trim();
    const priorityId = parseInt(document.getElementById('priority').value);
    const date = document.getElementById('date').value;
    
    // Validation
    if (!title || !priorityId || !date) {
        showToast('Veuillez remplir tous les champs obligatoires', 'error');
        return;
    }
    
    // Lecture du localStorage (tâches précédemment enregistrées)
    loadTasksFromLocalStorage();
    
    // Gestion de l'identifiant (clé primaire) - Auto-increment
    // ID = nombre de tâches + 1
    const newId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
    
    // Création de la nouvelle tâche au format JSON
    const newTask = {
        id: newId,
        title: title,
        description: description,
        priority_id: priorityId, // Clé étrangère vers priorities
        date: date,
        status: 'active',
        created_at: new Date().toISOString()
    };
    
    // Ajout de la nouvelle tâche comme nouvel élément de l'array
    tasks.push(newTask);
    
    // Écriture du localStorage avec JSON.stringify()
    saveTasksToLocalStorage();
    
    // Réinitialiser le formulaire
    document.getElementById('taskForm').reset();
    
    // Afficher un message de succès
    showToast('Tâche ajoutée avec succès !', 'success');
    
    // Re-rendre la liste des tâches
    renderTasks();
}

// ========================================
// ÉTAPE 4 : AFFICHAGE ET GESTION DES TÂCHES
// ========================================

function renderTasks() {
    const tasksList = document.getElementById('tasksList');
    const emptyState = document.getElementById('emptyState');
    const filterStatus = document.getElementById('filterStatus').value;
    const sortBy = document.getElementById('sortBy').value;
    
    // Charger les tâches depuis localStorage
    loadTasksFromLocalStorage();
    
    // Filtrage des tâches
    let filteredTasks = tasks.filter(task => {
        if (filterStatus === 'all') return true;
        return task.status === filterStatus;
    });
    
    // Tri des tâches
    filteredTasks.sort((a, b) => {
        if (sortBy === 'date') {
            return new Date(a.date) - new Date(b.date);
        } else if (sortBy === 'priority') {
            return a.priority_id - b.priority_id;
        }
        return 0;
    });
    
    // Vider la liste
    tasksList.innerHTML = '';
    
    // Afficher l'état vide si aucune tâche
    if (filteredTasks.length === 0) {
        emptyState.style.display = 'block';
        tasksList.style.display = 'none';
        return;
    } else {
        emptyState.style.display = 'none';
        tasksList.style.display = 'flex';
    }
    
    // Afficher chaque tâche
    filteredTasks.forEach(task => {
        const taskCard = createTaskCard(task);
        tasksList.appendChild(taskCard);
    });
    
    // Mettre à jour les compteurs dans les filtres
    updateFilterCounts();
}

function createTaskCard(task) {
    // Récupérer la priorité (relation clé étrangère)
    const priority = priorities.find(p => p.id === task.priority_id);
    
    // Créer la carte de tâche
    const card = document.createElement('div');
    card.className = 'task-card';
    if (task.status === 'completed') {
        card.classList.add('completed');
    }
    
    // Vérifier si la tâche est en retard
    const isOverdue = isTaskOverdue(task);
    
    // Contenu HTML de la carte
    card.innerHTML = `
        <div class="task-header">
            <div class="task-checkbox ${task.status === 'completed' ? 'checked' : ''}" 
                 onclick="toggleTaskStatus(${task.id})">
                ${task.status === 'completed' ? '✓' : ''}
            </div>
            <div class="task-content">
                <div class="task-title">${escapeHtml(task.title)}</div>
                ${task.description ? `<div class="task-description">${escapeHtml(task.description)}</div>` : ''}
                <div class="task-meta">
                    ${priority ? `
                        <span class="task-priority" style="background-color: ${priority.color}20; color: ${priority.color}; border: 1px solid ${priority.color};">
                            <span class="priority-dot" style="background-color: ${priority.color};"></span>
                            ${priority.label}
                        </span>
                    ` : ''}
                    <span class="task-date ${isOverdue ? 'overdue' : ''}">
                        📅 ${formatDate(task.date)}
                        ${isOverdue ? ' (En retard)' : ''}
                    </span>
                </div>
            </div>
        </div>
        <div class="task-actions">
            <button class="btn-icon" onclick="deleteTask(${task.id})" title="Supprimer">
                🗑️
            </button>
        </div>
    `;
    
    return card;
}

// ========================================
// FONCTIONS DE GESTION DES TÂCHES
// ========================================

// Marquer une tâche comme terminée ou active
function toggleTaskStatus(taskId) {
    loadTasksFromLocalStorage();
    
    // Trouver la tâche et modifier son statut
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.status = task.status === 'active' ? 'completed' : 'active';
        saveTasksToLocalStorage();
        renderTasks();
        
        const message = task.status === 'completed' 
            ? 'Tâche marquée comme terminée' 
            : 'Tâche marquée comme active';
        showToast(message, 'success');
    }
}

// Supprimer une tâche (avec confirmation)
function deleteTask(taskId) {
    taskToDelete = taskId;
    const modal = document.getElementById('deleteModal');
    modal.classList.add('show');
}

function closeDeleteModal() {
    const modal = document.getElementById('deleteModal');
    modal.classList.remove('show');
    taskToDelete = null;
}

function confirmDeleteTask() {
    if (taskToDelete !== null) {
        loadTasksFromLocalStorage();
        
        // Filtrer pour supprimer la tâche
        tasks = tasks.filter(t => t.id !== taskToDelete);
        
        saveTasksToLocalStorage();
        renderTasks();
        showToast('Tâche supprimée', 'success');
        
        closeDeleteModal();
    }
}

// ========================================
// FONCTIONS UTILITAIRES
// ========================================

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

function isTaskOverdue(task) {
    if (task.status === 'completed') return false;
    
    const taskDate = new Date(task.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return taskDate < today;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function updateFilterCounts() {
    const filterStatus = document.getElementById('filterStatus');
    const allCount = tasks.length;
    const activeCount = tasks.filter(t => t.status === 'active').length;
    const completedCount = tasks.filter(t => t.status === 'completed').length;
    
    filterStatus.options[0].text = `Toutes (${allCount})`;
    filterStatus.options[1].text = `Actives (${activeCount})`;
    filterStatus.options[2].text = `Terminées (${completedCount})`;
}

// Afficher une notification toast
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
