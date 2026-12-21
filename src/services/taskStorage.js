
import { sampleTasks } from '../data/sampleTasks';

const STORAGE_KEY = 'student_task_manager_tasks';

export function getTasks() {
  try {
    const storedTasks = localStorage.getItem(STORAGE_KEY);

    if (storedTasks !== null) {
      const parsedTasks = JSON.parse(storedTasks);
      if (Array.isArray(parsedTasks)) return parsedTasks;
    }

    saveTasks(sampleTasks);
    return sampleTasks;
  } catch (error) {
    console.error('Error retrieving tasks:', error);
    return sampleTasks;
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch (error) {
    console.error('Error saving tasks:', error);
    return false;
  }
}

export function getTaskById(taskId) {
  return getTasks().find(task => task.id === taskId) || null;
}

export function createTask(taskInput) {
  const tasks = getTasks();

  const newTask = {
    ...taskInput,
    id: crypto.randomUUID(),
    status: 'pending',
  };

  return saveTasks([...tasks, newTask]) ? newTask : null;
}

export function updateTask(taskId, updates) {
  const tasks = getTasks();
  const exists = tasks.some(task => task.id === taskId);

  if (!exists) return null;

  const updatedTasks = tasks.map(task =>
    task.id === taskId
      ? { ...task, ...updates, id: task.id }
      : task
  );

  if (!saveTasks(updatedTasks)) return null;

  return updatedTasks.find(task => task.id === taskId);
}

export function deleteTask(taskId) {
  const tasks = getTasks();
  const updatedTasks = tasks.filter(task => task.id !== taskId);

  if (updatedTasks.length === tasks.length) return false;

  return saveTasks(updatedTasks);
}

export function toggleTaskStatus(taskId) {
  const task = getTaskById(taskId);
  if (!task) return null;

  const status = task.status === 'completed' ? 'pending' : 'completed';

  return updateTask(taskId, { status });
}
