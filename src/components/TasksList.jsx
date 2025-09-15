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

  const saveChanges = () => {
    if (!title.trim()) {
      alert('Title cannot be empty.');
      return;
    }
    onUpdate(task.id, { title, description });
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
            disabled={task.completed} // Optional: disable input if completed
          />
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            disabled={task.completed} // Optional: disable input if completed
          />
          <button onClick={saveChanges} disabled={task.completed}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <div>
            <strong>{task.id}. {task.title}</strong>
          </div>
          <div>{task.description}</div>
          <div>
            <label>
              Completed:
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onUpdate(task.id, { completed: !task.completed })}
              />
            </label>
            {/* Disable Edit button if task is completed */}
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
