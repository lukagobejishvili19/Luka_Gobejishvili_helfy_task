
import { useState, useEffect } from 'react';

import {
  getTasks,
  createTask,
  updateTask,
  toggleTask,
  deleteTask
} from '../services/taskService';

import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import TaskFilter from '../components/TaskFilter';

import '../styles/App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function loadTasks() {
      try {
        const data = await getTasks();
        setTasks(data);
      } catch (err) {
        setError('Could not load tasks. Check that the backend is running.');
      } finally {
        setLoading(false);
      }
    }

    loadTasks();
  }, []);

  async function handleCreate(taskData) {
    try {
      const newTask = await createTask(taskData);
      setTasks(current => [...current, newTask]);
      setError('');
      return true;
    } catch (err) {
      setError('Could not create task.');
      return false;
    }
  }

  async function handleToggle(id) {
    try {
      const updatedTask = await toggleTask(id);
      setTasks(current =>
        current.map(task => task.id === id ? updatedTask : task)
      );
    } catch (err) {
      setError('Could not update task.');
    }
  }

  async function handleUpdate(id, taskData) {
    try {
      const updatedTask = await updateTask(id, taskData);

      setTasks(current =>
        current.map(task => task.id === id ? updatedTask : task)
      );

      setError('');
      return true;
    } catch (err) {
      setError('Could not edit task.');
      return false;
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTask(id);
      setTasks(current => current.filter(task => task.id !== id));
    } catch (err) {
      setError('Could not delete task.');
    }
  }

  const filteredTasks = tasks.filter(task => {
    const matchesFilter =
      filter === 'active' ? !task.completed :
      filter === 'completed' ? task.completed :
      true;

    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      task.title.toLowerCase().includes(searchText) ||
      task.description.toLowerCase().includes(searchText);

    return matchesFilter && matchesSearch;
  });

  return (
    <main className="app">
      <header className="app-header">
        <div>
          <p className="eyebrow">YOUR PERSONAL WORKSPACE</p>
          <h1>Task Manager<span>.</span></h1>
        </div>

        <div className="task-counter">
          <strong>{tasks.length}</strong>
          <span>Total tasks</span>
        </div>
      </header>

      <section className="dashboard">
        <TaskForm onCreate={handleCreate} />

        <TaskFilter
          filter={filter}
          onFilterChange={setFilter}
          tasks={tasks}
        />

        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Search tasks..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
        </div>

        {error && <p className="error-message">{error}</p>}

        {loading ? (
          <p className="loading-message">Loading your tasks...</p>
        ) : (
          <TaskList
            tasks={filteredTasks}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onUpdate={handleUpdate}
          />
        )}
      </section>
    </main>
  );
}

export default App;
