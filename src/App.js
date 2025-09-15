import React, { useState, useEffect } from 'react';
import TasksList from './components/TasksList';
import AddTaskForm from './components/AddTaskForm';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3030/api/tasks')
      .then((res) => res.json())
      .then(setTasks)
      .catch(console.error);
  }, []);

  const addTask = (task) => {
    fetch('http://localhost:3030/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task),
    })
      .then((res) => res.json())
      .then((newTask) => setTasks((prev) => [...prev, newTask]))
      .catch(console.error);
  };

  const updateTask = (id, updatedFields) => {
    fetch(`http://localhost:3030/api/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedFields),
    })
      .then((res) => res.json())
      .then(updatedTask => setTasks(prev => prev.map(t => (t.id === id ? updatedTask : t))))
      .catch(console.error);
  };

  const deleteTask = (id) => {
    fetch(`http://localhost:3030/api/tasks/${id}`, { method: 'DELETE' })
      .then(() => setTasks((prev) => prev.filter((t) => t.id !== id)))
      .catch(console.error);
  };

  return (
    <div className="app-container">
      <h1>Task Manager</h1>
      <AddTaskForm onAdd={addTask} />
      <TasksList tasks={tasks} onDelete={deleteTask} onUpdate={updateTask} />
    </div>
  );
}

export default App;
