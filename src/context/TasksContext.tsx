import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';

import {
  createTask,
  deleteTask as deleteTaskApi,
  getTasks,
  updateTask as updateTaskApi,
} from '../services/tasksApi';

export type Task = {
  id: string;
  title: string;
  category: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  done: boolean;
};

type TasksContextType = {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  retryLoading: () => void;
  addTask: (
    title: string,
    category: string,
    dueDate: string,
    priority: Task['priority']
  ) => Promise<void>;
  toggleTask: (id: string) => void;
  updateTask: (
    id: string,
    title: string,
    category: string,
    dueDate?: string,
    priority?: Task['priority']
  ) => Promise<void>;
  deleteTask: (id: string) => void;
};

const STORAGE_KEY = 'campusplanner_tasks';

const TasksContext = createContext<TasksContextType | undefined>(undefined);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    async function loadTasks() {
      setLoading(true);
      setError(null);

      try {
        const serverTasks = await getTasks();
        setTasks(serverTasks);

        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(serverTasks)
        );
      } catch (err) {
        console.log('Erreur API:', err);
        setError(
          'Impossible de contacter le serveur. Vérifiez votre connexion.'
        );

        try {
          const savedTasks = await AsyncStorage.getItem(STORAGE_KEY);

          if (savedTasks) {
            setTasks(JSON.parse(savedTasks));
          }
        } catch (localError) {
          console.log('Erreur locale:', localError);
        }
      } finally {
        setLoaded(true);
        setLoading(false);
      }
    }

    loadTasks();
  }, [retry]);

  useEffect(() => {
    if (!loaded) return;

    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(tasks)
    ).catch(error => {
      console.log('Erreur de sauvegarde:', error);
    });
  }, [tasks, loaded]);

  async function addTask(
    title: string,
    category: string,
    dueDate: string,
    priority: Task['priority']
  ) {
    try {
      const newTask = await createTask(title, category, dueDate, priority);
      setTasks(current => [...current, newTask]);
    } catch (error) {
      console.log('Erreur ajout API:', error);
      throw error;
    }
  }

  async function toggleTask(id: string) {
    const task = tasks.find(item => item.id === id);
    if (!task) return;

    try {
      const updatedTask = await updateTaskApi(id, {
        done: !task.done,
      });

      setTasks(current =>
        current.map(item => item.id === id ? updatedTask : item)
      );
    } catch (error) {
      console.log('Erreur modification état:', error);
    }
  }

  async function updateTask(
    id: string,
    title: string,
    category: string,
    dueDate?: string,
    priority?: Task['priority']
  ) {
    try {
      const updatedTask = await updateTaskApi(id, {
        title,
        category,
        ...(dueDate !== undefined && { dueDate }),
        ...(priority !== undefined && { priority }),
      });

      setTasks(current =>
        current.map(item => item.id === id ? updatedTask : item)
      );
    } catch (error) {
      console.log('Erreur modification:', error);
      throw error;
    }
  }

  async function deleteTask(id: string) {
    try {
      await deleteTaskApi(id);

      setTasks(current =>
        current.filter(item => item.id !== id)
      );
    } catch (error) {
      console.log('Erreur suppression:', error);
    }
  }

  return (
  <TasksContext.Provider
    value={{
      tasks,
      loading,
      error,
      retryLoading: () => setRetry(value => value + 1),
      addTask,
      toggleTask,
      updateTask,
      deleteTask,
    }}
  >
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TasksContext);

  if (!context) {
    throw new Error('useTasks doit être utilisé dans TasksProvider');
  }

  return context;
}