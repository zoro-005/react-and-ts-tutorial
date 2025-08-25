import TaskCard from './taskCard';

function TaskList({
  filteredTasks,
  completionMessage,
  filter,
  showCompleted,
  categoryFilter,
  sortBy,
  sortOrder,
  toggleTask,
  deleteTask,
  editTask,
  toggleShowCompleted,
  handleSelection,
  handleCategory,
  handleSortCategory,
  toggleSort,
  clearTasks
}) {
  return (
    <div>
      <div className="filter-controls">
        {completionMessage && <div className="completion-message">Task Completed</div>}
        <select onChange={handleSelection} value={filter}>
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="incomplete">Incomplete</option>
        </select>
        <select onChange={handleCategory} value={categoryFilter}>
          <option value="all">All</option>
          <option value="work">Work</option>
          <option value="personal">Personal</option>
          <option value="school">School</option>
          <option value="uncategorized">Uncategorized</option>
        </select>
        <select onChange={handleSortCategory} value={sortBy}>
          <option value="title">By title</option>
          <option value="dueDate">By due date</option>
        </select>
        <button onClick={toggleSort}>Sort order: {sortOrder ? 'Ascending' : 'Descending'}</button>
        <button className="button" onClick={toggleShowCompleted}>
          {showCompleted ? "Hide Completed" : "Show Completed"}
        </button>
        <button className="button" onClick={clearTasks}>Delete All Tasks</button>
      </div>
      <div className="task-list">
        {filteredTasks.map((task) => (
          <TaskCard
            key={task.id}
            title={task.title}
            description={task.description}
            completed={task.completed}
            category={task.category}
            toggleTask={toggleTask}
            id={task.id}
            deleteTask={deleteTask}
            editTask={editTask}
            dueDate={task.dueDate}
            completedAt={task.completedAt}
          />
        ))}
      </div>
    </div>
  );
}

export default TaskList;