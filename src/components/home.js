import ProjectForm from './projectForm';
import ProjectCard from './projectCard';
import TaskForm from './taskForm';
import TaskList from './taskList';

function Home({
  isBioVisible,
  handleBio,
  projects,
  addProject,
  clearProjects,
  deleteProject,
  tasks,
  addTasks,
  clearTasks,
  filteredTasks,
  completionMessage,
  filter,
  showCompleted,
  categoryFilter,
  lastFilter,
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
  completedTaskCount
}) {
  return (
    <div>
      <h1>A SAMPLE PORTFOLIO</h1>
      <button onClick={handleBio}>{isBioVisible ? "Hide bio" : "Show bio"}</button>
      {isBioVisible && <p className="bio">computer science graduate in 2026</p>}
      <ProjectForm addProject={addProject} />
      <button className="button" onClick={clearProjects}>Delete All Projects</button>
      <p className="bio">Total projects: {projects.length}</p>
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          title={project.title}
          description={project.description}
          deleteProject={deleteProject}
          id={project.id}
        />
      ))}
      <TaskForm addTasks={addTasks} />
      <p className="bio">Total Tasks: {tasks.length}</p>
      <p className="bio">Completed Tasks: {completedTaskCount()}</p>
      <TaskList
        filteredTasks={filteredTasks}
        completionMessage={completionMessage}
        filter={filter}
        showCompleted={showCompleted}
        categoryFilter={categoryFilter}
        sortBy={sortBy}
        sortOrder={sortOrder}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
        editTask={editTask}
        toggleShowCompleted={toggleShowCompleted}
        handleSelection={handleSelection}
        handleCategory={handleCategory}
        handleSortCategory={handleSortCategory}
        toggleSort={toggleSort}
      />
    </div>
  );
}

export default Home;