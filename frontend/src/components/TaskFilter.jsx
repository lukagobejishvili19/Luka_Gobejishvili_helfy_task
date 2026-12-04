
function TaskFilter({ filter, onFilterChange, tasks }) {
  const filters = [
    { value: 'all', label: 'All tasks', count: tasks.length },
    { value: 'active', label: 'Active', count: tasks.filter(task => !task.completed).length },
    { value: 'completed', label: 'Completed', count: tasks.filter(task => task.completed).length }
  ];

  return (
    <div className="filter-section">
      <div>
        <p className="eyebrow">YOUR WORKLOAD</p>
        <h2>My tasks</h2>
      </div>

      <div className="filter-buttons">
        {filters.map(item => (
          <button
            key={item.value}
            className={filter === item.value ? 'filter-button selected' : 'filter-button'}
            onClick={() => onFilterChange(item.value)}
            type="button"
          >
            {item.label}
            <span>{item.count}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default TaskFilter;
