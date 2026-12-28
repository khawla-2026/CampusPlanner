import type { Task } from '../context/TasksContext';
const API_URL = 'http://192.168.1.39:3000';
export async function getTasks(): Promise<Task[]> {
  const response = await fetch(`${API_URL}/tasks`);
  if (!response.ok) {
    throw new Error('Erreur lors du chargement des tâches');
  }
  return response.json();
}
export async function createTask(
  title: string,
  category: string,
  dueDate: string,
  priority: Task['priority']
): Promise<Task> {
  const response = await fetch(`${API_URL}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, category, dueDate, priority }),
  });
  if (!response.ok) {
    throw new Error('Erreur lors de l’ajout');
  }
  return response.json();
}
export async function updateTask(
  id: string,
  updates: Partial<Pick<Task, 'title' | 'category' | 'dueDate' | 'priority' | 'done'>>
): Promise<Task> {
  const response = await fetch(`${API_URL}/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  if (!response.ok) {
    throw new Error('Erreur lors de la modification');
  }
  return response.json();
}
export async function deleteTask(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/tasks/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Erreur lors de la suppression');
  }
};