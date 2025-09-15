import React, { useState } from 'react';

export default function TasksList({ tasks, onDelete, onUpdate }) {
  return (
    <ul className="tasks-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onDelete={onDelete} onUpdate={onUpdate} />
      ))}
    </ul>
  );
}

function TaskItem({ task, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [completed, setCompleted] = useState(task.completed);

  const saveChanges = () => {
    if (!title.trim()) {
      alert('Title cannot be empty.');
      return;
    }
    onUpdate(task.id, { title, description, completed });
    setIsEditing(false);
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            required
          />
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
          />
          <label>
            Completed
            <input
              type="checkbox"
              checked={completed}
              onChange={(e) => setCompleted(e.target.checked)}
            />
          </label>
          <button onClick={saveChanges}>Save</button>
          <button onClick={() => {
            setIsEditing(false);
            setTitle(task.title);
            setDescription(task.description);
            setCompleted(task.completed);
          }}>Cancel</button>
        </>
      ) : (
        <>
          <div>
            <strong>{task.id}. {task.title}</strong>
            {task.completed && <span className="completed-tag">Completed</span>}
          </div>
          <div>{task.description}</div>
          <div>
            <button
              onClick={() => setIsEditing(true)}
              disabled={task.completed}
              title={task.completed ? 'Cannot edit a completed task' : 'Edit task'}
            >
              Edit
            </button>
            <button className="delete-btn" onClick={() => onDelete(task.id)}>Delete</button>
          </div>
        </>
      )}
    </li>
  );
}
