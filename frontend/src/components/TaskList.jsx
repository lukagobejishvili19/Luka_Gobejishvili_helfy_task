
import TaskItem from './TaskItem';

function TaskList({ tasks, onToggle, onDelete, onUpdate }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <h3>No tasks here yet</h3>
        <p>Add a task above and it will appear here.</p>
      </div>
    );
  }

  const shouldLoop = tasks.length >= 4;

  const renderTasks = (copy = false) =>
    tasks.map(task => (
      <TaskItem
        key={copy ? `copy-${task.id}` : task.id}
        task={task}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    ));

  return (
    <div className="carousel-window">
      <div className={`carousel-track ${shouldLoop ? 'is-looping' : ''}`}>
        <div className="carousel-group">
          {renderTasks()}
        </div>

        {shouldLoop && (
          <div className="carousel-group" aria-hidden="true">
            {renderTasks(true)}
          </div>
        )}
      </div>
    </div>
  );
}

export default TaskList;
