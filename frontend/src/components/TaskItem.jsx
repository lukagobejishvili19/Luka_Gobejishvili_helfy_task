
import { useState } from 'react';

function TaskItem({ task, onToggle, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [priority, setPriority] = useState(task.priority);

  async function saveEdit(event) {
    event.preventDefault();

    if (!title.trim()) return;

    const success = await onUpdate(task.id, {
        title: title.trim(),
        description,
        priority
    });

    if (success) {
        setEditing(false);
    }
  }

  function confirmDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${task.title}"?`
    );

    if (confirmed) {
      onDelete(task.id);
    }
  }

  return (
    <article className={`task-card ${task.completed ? 'is-completed' : ''}`}>
      <div className="task-card-top">
        <span className={`priority priority-${task.priority}`}>
          <span className="priority-dot"></span>
          {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
        </span>

        <span className="task-date">
          {new Date(task.createdAt).toLocaleDateString()}
        </span>
      </div>

      {editing ? (
        <form className="edit-form" onSubmit={saveEdit}>
          <input
            value={title}
            onChange={event => setTitle(event.target.value)}
          />

          <textarea
            value={description}
            onChange={event => setDescription(event.target.value)}
          />

          <select
            value={priority}
            onChange={event => setPriority(event.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <div className="task-actions">
            <button type="submit" className="small-button save-button">
              Save
            </button>

            <button
              type="button"
              className="small-button"
              onClick={() => setEditing(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <h3>{task.title}</h3>

          <p className="task-description">
            {task.description || 'No description provided.'}
          </p>

          <div className="task-card-bottom">
            <button
              type="button"
              className="complete-button"
              onClick={() => onToggle(task.id)}
            >
              {task.completed ? '↶ Reopen' : '✓ Complete'}
            </button>

            <div className="task-actions">
              <button
                type="button"
                className="icon-button"
                onClick={() => setEditing(true)}
                title="Edit task"
              >
                ✎
              </button>

              <button
                type="button"
                className="icon-button delete-button"
                onClick={confirmDelete}
                title="Delete task"
              >
                ×
              </button>
            </div>
          </div>
        </>
      )}
    </article>
  );
}

export default TaskItem;
