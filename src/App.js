import React, { useState, useEffect } from 'react';
import TasksList from './components/TasksList';
import AddTaskForm from './components/AddTaskForm';
import Pagination from './components/Pagination';
import './App.css';

const PAGE_SIZE = 5;

function App() {
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalTasks, setTotalTasks] = useState(0);

  useEffect(() => {
    fetch(`http://localhost:3030/api/tasks?page=${page}&limit=${PAGE_SIZE}`)
      .then(res => res.json())
      .then(data => {
        setTasks(data.tasks || data || []);
        setTotalPages(data.totalPages);
        setTotalTasks(data.totalTasks);
      });
  }, [page]);

  const addTask = (task) => {
    fetch('http://localhost:3030/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task),
    })
      .then((res) => res.json())
      // .then(newTask => setTasks(prev => [...prev, newTask]))
      .then(() => {
        // Refetch after add to get updated pagination data
        fetch(`http://localhost:3030/api/tasks?page=${page}&limit=${PAGE_SIZE}`)
          .then(res => res.json())
          .then(data => {
            setTasks(data.tasks);
            setTotalPages(data.totalPages);
            setTotalTasks(data.totalTasks);
          });
      })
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
      <TasksList tasks={tasks || []} onDelete={deleteTask} onUpdate={updateTask} />
      {totalTasks > PAGE_SIZE && (
        <Pagination currentPage={page} totalPages={totalPages} setPage={setPage} />
      )}
    </div>
  );
}

export default App;
