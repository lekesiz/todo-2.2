# To-Do List - Application Front-End (Vanilla JavaScript)

Application de gestion de tâches développée en **HTML, CSS et JavaScript pur** (vanilla JavaScript), utilisant l'API LocalStorage pour la persistance des données. Ce projet a été réalisé dans le cadre du cours de développement web à l'Université de Strasbourg.

## 🎯 Objectifs Pédagogiques

Ce projet illustre les concepts fondamentaux du développement Front-End :
- Structure de données JSON avec clés primaires et étrangères
- Manipulation du DOM avec JavaScript
- Gestion des événements
- Persistance des données avec LocalStorage API
- Design responsive et moderne
- Formulaires dynamiques

## ✨ Fonctionnalités

### Gestion des Tâches
- ✅ **Ajout de tâches** avec titre, description, priorité et date d'échéance
- ✅ **Affichage des tâches** dans une liste interactive
- ✅ **Marquage des tâches** comme terminées ou actives
- ✅ **Suppression de tâches** avec dialogue de confirmation
- ✅ **Filtrage** : Toutes, Actives, Terminées
- ✅ **Tri** : Par date ou par priorité
- ✅ **Indicateur de retard** pour les tâches en retard

### Système de Priorités
- 🔴 **Importante** (rouge - #ef4444)
- 🟠 **Moyenne** (orange - #f59e0b)
- 🟢 **Peu importante** (vert - #10b981)

### Persistance des Données
- Toutes les données sont stockées dans le **LocalStorage** du navigateur
- Les données persistent même après fermeture du navigateur
- Pas besoin de base de données externe ou de serveur

## 📁 Structure du Projet

```
todo-list-vanilla/
├── index.html          # Structure HTML de l'application
├── style.css           # Styles CSS (responsive et moderne)
├── app.js              # Logique JavaScript (vanilla JS)
├── data.json           # Données initiales (priorités et tâches exemple)
└── README.md           # Ce fichier
```

## 📊 Structure des Données JSON

### Priorités (Clé Primaire : id)
```json
{
  "id": 1,
  "label": "Importante",
  "color": "#ef4444"
}
```

### Tâches (Clé Primaire : id, Clé Étrangère : priority_id)
```json
{
  "id": 1,
  "title": "Terminer le projet",
  "description": "Compléter toutes les étapes",
  "priority_id": 1,
  "date": "2025-11-10",
  "status": "active",
  "created_at": "2025-11-06T16:00:00Z"
}
```

## 🚀 Installation et Utilisation

### Méthode 1 : Serveur Local Simple

```bash
# Avec Python 3
python3 -m http.server 8000

# Avec PHP
php -S localhost:8000

# Avec Node.js (npx)
npx serve
```

Puis ouvrez `http://localhost:8000` dans votre navigateur.

### Méthode 2 : Ouvrir Directement

Vous pouvez simplement ouvrir `index.html` dans votre navigateur, mais certaines fonctionnalités (comme le chargement de `data.json`) peuvent nécessiter un serveur local.

### Méthode 3 : Hébergement

Hébergez gratuitement sur :
- **GitHub Pages**
- **Netlify**
- **Vercel**
- **AlwaysData** (utilisé dans votre cours)

## 💻 Technologies Utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Design moderne et responsive
- **JavaScript (Vanilla)** - Logique applicative pure (pas de framework)
- **LocalStorage API** - Persistance des données côté client
- **JSON** - Format de données

## 📱 Responsive Design

L'application s'adapte à tous les écrans :
- 📱 **Mobile** (< 640px) : Layout en colonne, optimisé pour le tactile
- 💻 **Tablette** (640px - 1024px) : Layout adaptatif
- 🖥️ **Desktop** (> 1024px) : Layout en 2 colonnes (formulaire + liste)

## 🎨 Design

- **Palette de couleurs** : Violet (#8b5cf6) comme couleur principale
- **Typographie** : Système de polices natives (-apple-system, Segoe UI, etc.)
- **Espacement** : Cohérent et aéré
- **Animations** : Transitions fluides sur les interactions
- **Accessibilité** : Contraste suffisant, labels clairs

## 🔧 Fonctionnement Technique

### ÉTAPE 1 : Structure des Données JSON

Les données sont organisées en deux structures :

1. **Priorités** : Tableau d'objets avec id (clé primaire), label et color
2. **Tâches** : Tableau d'objets avec id (clé primaire), priority_id (clé étrangère), et autres propriétés

Cette structure imite une base de données relationnelle avec des clés primaires et étrangères.

### ÉTAPE 2 : Formulaire de Saisie

#### Formulaire Statique
Le formulaire HTML est écrit "à la main" avec tous les champs :
```html
<input type="text" id="title" name="title" required>
<select id="priority" name="priority" required>
<input type="date" id="date" name="date" required>
```

#### Formulaire Dynamique
Les options du `<select>` de priorité sont générées dynamiquement depuis les données JSON :
```javascript
function generatePriorityOptions() {
    priorities.forEach(priority => {
        const option = document.createElement('option');
        option.value = priority.id;
        option.textContent = priority.label;
        prioritySelect.appendChild(option);
    });
}
```

### ÉTAPE 3 : Enregistrement dans LocalStorage

Le bouton "Ajouter la tâche" exécute une fonction JavaScript qui :

1. **Lit les valeurs** du formulaire
```javascript
const title = document.getElementById('title').value;
const priorityId = parseInt(document.getElementById('priority').value);
```

2. **Lit le localStorage** et reconstitue l'array avec `JSON.parse()`
```javascript
const storedTasks = localStorage.getItem('tasks');
tasks = JSON.parse(storedTasks);
```

3. **Gère l'auto-incrémentation** de l'ID
```javascript
const newId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
```

4. **Ajoute la nouvelle tâche** au tableau
```javascript
const newTask = { id: newId, title, description, priority_id, date, status: 'active', created_at: new Date().toISOString() };
tasks.push(newTask);
```

5. **Sauvegarde dans localStorage** avec `JSON.stringify()`
```javascript
localStorage.setItem('tasks', JSON.stringify(tasks));
```

### ÉTAPE 4 : Gestion des Tâches

#### Affichage
Les tâches sont affichées dynamiquement en créant des éléments DOM :
```javascript
function createTaskCard(task) {
    const card = document.createElement('div');
    card.className = 'task-card';
    card.innerHTML = `...`;
    return card;
}
```

#### Filtrage
```javascript
let filteredTasks = tasks.filter(task => {
    if (filterStatus === 'all') return true;
    return task.status === filterStatus;
});
```

#### Tri
```javascript
filteredTasks.sort((a, b) => {
    if (sortBy === 'date') return new Date(a.date) - new Date(b.date);
    if (sortBy === 'priority') return a.priority_id - b.priority_id;
});
```

#### Modification du Statut
```javascript
function toggleTaskStatus(taskId) {
    const task = tasks.find(t => t.id === taskId);
    task.status = task.status === 'active' ? 'completed' : 'active';
    saveTasksToLocalStorage();
}
```

#### Suppression
```javascript
function confirmDeleteTask() {
    tasks = tasks.filter(t => t.id !== taskToDelete);
    saveTasksToLocalStorage();
}
```

## 📝 Étapes de Développement

### ✅ Étape 1 : Structure des Données JSON
- Définition des structures pour priorités et tâches
- Création d'un jeu de données exemple dans `data.json`
- Utilisation de clés primaires (id) et étrangères (priority_id)

### ✅ Étape 2 : Formulaire de Saisie
- Formulaire HTML statique avec tous les champs requis
- Design responsive et moderne avec CSS
- Génération dynamique des options de priorité avec JavaScript
- Validation des champs

### ✅ Étape 3 : Enregistrement LocalStorage
- Lecture des valeurs du formulaire
- Gestion de l'auto-incrémentation des IDs
- Utilisation de `JSON.parse()` et `JSON.stringify()`
- Sauvegarde dans le localStorage

### ✅ Étape 4 : Gestion des Tâches
- Affichage dynamique des tâches
- Tri par date ou priorité
- Filtrage par statut
- Marquage comme terminée
- Suppression avec confirmation
- Dashboard ergonomique

## 🎓 Concepts Pédagogiques

Ce projet démontre :
- **Manipulation du DOM** : `createElement`, `appendChild`, `innerHTML`
- **Événements JavaScript** : `addEventListener`, `onclick`
- **JSON** : `JSON.parse()`, `JSON.stringify()`
- **LocalStorage API** : `getItem()`, `setItem()`
- **Tableaux JavaScript** : `map()`, `filter()`, `sort()`, `find()`
- **Fonctions fléchées** : `() => {}`
- **Template literals** : `` `${variable}` ``
- **Responsive Design** : Media queries CSS
- **Formulaires HTML** : Validation, événements submit

## 🌐 Hébergement

### GitHub Pages

1. Créez un dépôt sur GitHub
2. Poussez votre code
3. Allez dans Settings > Pages
4. Sélectionnez la branche `main` et le dossier `/root`
5. Votre site sera disponible à `https://username.github.io/repo-name/`

### Netlify

1. Créez un compte sur Netlify
2. Glissez-déposez le dossier du projet
3. Votre site est en ligne instantanément !

### Vercel

1. Créez un compte sur Vercel
2. Importez votre dépôt GitHub
3. Déploiement automatique à chaque push

## 🐛 Débogage

### Consulter le LocalStorage

Ouvrez les DevTools de votre navigateur (F12) :
1. Allez dans l'onglet **Application** (Chrome) ou **Storage** (Firefox)
2. Cliquez sur **Local Storage**
3. Sélectionnez votre domaine
4. Vous verrez la clé `tasks` avec toutes vos tâches en JSON

### Réinitialiser les Données

Pour effacer toutes les tâches :
```javascript
// Dans la console du navigateur
localStorage.removeItem('tasks');
location.reload();
```

## 📚 Ressources

- [MDN - LocalStorage](https://developer.mozilla.org/fr/docs/Web/API/Window/localStorage)
- [MDN - JSON](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON)
- [MDN - DOM](https://developer.mozilla.org/fr/docs/Web/API/Document_Object_Model)
- [MDN - Événements](https://developer.mozilla.org/fr/docs/Web/Events)

## 👨‍🎓 Projet Académique

**Université** : Université de Strasbourg  
**Formation** : Développement Web Front-End  
**Année** : 2025  
**Technologies** : HTML5, CSS3, JavaScript (Vanilla)

## 📄 Licence

Ce projet est réalisé dans un cadre pédagogique.

---

**Note** : Ce projet démontre les principes d'une application Front-End pure avec JavaScript vanilla. Une version avec React/TypeScript est également disponible pour comparaison des approches modernes.

## 🔍 Différences avec la Version React

| Aspect | Vanilla JS | React |
|--------|-----------|-------|
| **Manipulation DOM** | Manuelle (`createElement`, `appendChild`) | Déclarative (JSX) |
| **État** | Variables globales | `useState`, `useEffect` |
| **Réactivité** | Manuelle (`renderTasks()`) | Automatique |
| **Composants** | Fonctions | Components React |
| **Styling** | CSS pur | Tailwind CSS + shadcn/ui |
| **Complexité** | Simple, direct | Plus structuré |
| **Performance** | Bonne pour petites apps | Optimisée pour grandes apps |

Les deux versions sont valides et fonctionnelles. La version vanilla est plus proche de ce qui est enseigné dans les cours de base, tandis que la version React représente les pratiques professionnelles modernes.
