const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
let tasks = [
  { id: '1', title: 'Réviser Python', category: 'Études', dueDate: '2026-12-28', priority: 'high', done: false },
  { id: '2', title: 'Préparer le projet mobile', category: 'Projet', dueDate: '2026-12-29', priority: 'high', done: true },
  { id: '3', title: 'Lire le cours de réseaux', category: 'Études', dueDate: '2026-12-25', priority: 'medium', done: true },
  { id: '4', title: 'Faire les exercices', category: 'Devoirs', dueDate: '2026-12-30', priority: 'low', done: true },
  { id: '5', title: 'Préparer le compte rendu', category: 'Projet', dueDate: '2026-12-26', priority: 'medium', done: false },
  { id: '6', title: 'Réviser les mathématiques', category: 'Études', dueDate: '2026-12-31', priority: 'high', done: true },
  { id: '7', title: 'Terminer les exercices JavaScript', category: 'Devoirs', dueDate: '2027-01-02', priority: 'low', done: false },
  { id: '8', title: 'Relire le cours mobile', category: 'Études', dueDate: '2027-01-05', priority: 'medium', done: false },
];
// POST : synchroniser les tâches locales
app.post('/tasks/sync', (req, res) => {
  res.json(tasks);
});
// GET : récupérer toutes les tâches
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// POST : ajouter une tâche
app.post('/tasks', (req, res) => {
  const { title, category, dueDate, priority } = req.body;

  if (
  !title?.trim() ||
  !category?.trim() ||
  !dueDate ||
  Number.isNaN(Date.parse(dueDate)) ||
  !['low', 'medium', 'high'].includes(priority)
) {
    return res.status(400).json({
      message: 'Titre et catégorie obligatoires',
    });
  }
const newTask = {
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
  title: title.trim(),
  category: category.trim(),
  dueDate,
  priority,
  done: false,
};

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PUT : modifier une tâche
app.put('/tasks/:id', (req, res) => {
  const { title, category, dueDate, priority, done } = req.body;

  const task = tasks.find(item => item.id === req.params.id);

  if (!task) {
    return res.status(404).json({ message: 'Tâche introuvable' });
  }

  if (
    (title !== undefined && (typeof title !== 'string' || !title.trim())) ||
    (category !== undefined && (typeof category !== 'string' || !category.trim())) ||
    (dueDate !== undefined && (typeof dueDate !== 'string' || Number.isNaN(Date.parse(dueDate)))) ||
    (priority !== undefined && !['low', 'medium', 'high'].includes(priority)) ||
    (done !== undefined && typeof done !== 'boolean')
  ) {
    return res.status(400).json({
      message: 'Données invalides',
    });
  }

  if (title !== undefined) task.title = title.trim();
  if (category !== undefined) task.category = category.trim();
  if (dueDate !== undefined) task.dueDate = dueDate;
  if (priority !== undefined) task.priority = priority;
  if (done !== undefined) task.done = done;

  res.json(task);
});

// DELETE : supprimer une tâche
app.delete('/tasks/:id', (req, res) => {
  const exists = tasks.some(item => item.id === req.params.id);

  if (!exists) {
    return res.status(404).json({ message: 'Tâche introuvable' });
  }

  tasks = tasks.filter(item => item.id !== req.params.id);

  res.json({ message: 'Tâche supprimée avec succès' });
});

app.listen(3000, '0.0.0.0', () => {
  console.log('API CampusPlanner démarrée sur le port 3000');
});