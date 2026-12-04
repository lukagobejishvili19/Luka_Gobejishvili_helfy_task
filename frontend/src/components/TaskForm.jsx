
import { useState } from 'react';

function TaskForm({ onCreate }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');

  async function handleSubmit(event) {
    event.preventDefault();
    
    if (!title.trim()) return;
    
    const success = await onCreate({
        title: title.trim(),
        description: description.trim(),
        priority
    });

    if (success) {
        setTitle('');
        setDescription('');
        setPriority('medium');
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <p className="eyebrow">PLAN YOUR DAY</p>
          <h2>Create a task</h2>
        </div>
        <span className="form-icon">＋</span>
      </div>

      <input
        type="text"
        placeholder="What needs to get done?"
        value={title}
        onChange={event => setTitle(event.target.value)}
        required
      />

      <textarea
        placeholder="Add a description"
        value={description}
        onChange={event => setDescription(event.target.value)}
        rows="2"
      />

      <div className="form-bottom">
        <label>
          Priority
          <select
            value={priority}
            onChange={event => setPriority(event.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>

        <button type="submit" className="primary-button">
          Add task <span>＋</span>
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
