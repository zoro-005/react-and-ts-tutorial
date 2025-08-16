import './App.css';
import ProjectCard from './components/projectCard';
import ProjectForm from './components/projectForm';
import TaskForm from './components/taskForm';
import TaskCard from './components/taskCard';
import { useState, useEffect } from 'react';


function App() {
  const [isBioVisible, setIsBioVisible] = useState(false)
  const [projects, setProjects] = useState(()=>{
    const saved = localStorage.getItem("projects");
    try{
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [tasks, setTasks] = useState(()=>{
    const saved = localStorage.getItem("tasks");
    try {
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const[filter, setFilter] = useState("all")

  const [showCompleted, setShowCompleted] = useState(true);

  const [categoryFilter, setCategoryFilter] = useState("all");

  const toggleTask = (id) => {
    setTasks(tasks => {
      return tasks.map(task => {
        if (task.id === id ){
          return {...task, completed: !task.completed}
        }
        return task
      })
    })
  }

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])
  
  useEffect(()=>{
    localStorage.setItem("projects", JSON.stringify(projects))
  }, [projects])
  
  const handleBio = () =>{
      setIsBioVisible(!isBioVisible)
  }

  const addProject = (title, description) => {
    setProjects([...projects, {id: Date.now(), title, description}]);
  }

  const addTasks = (title, description, category) => {
    setTasks([...tasks, {id: Date.now(), title, description, completed: false, category}])
  }

  const clearProjects = () => {
    localStorage.removeItem("projects");
    setProjects([])
  }

  const clearTasks = () =>{
    localStorage.removeItem("tasks");
    setTasks([])
  }

  const deleteProject = (id) => {
    const updatedProjects = projects.filter(project => project.id !== id)
    setProjects(updatedProjects)
  }

  const deleteTask = (id) => {
    const updatedTasks = tasks.filter(task => task.id !== id)
    setTasks(updatedTasks)
  } 

  const toggleShowCompleted = () => {
    setShowCompleted(!showCompleted);
  }

  const filteredTasks = categoryFilter !== "all"? tasks.filter(task => task.category === categoryFilter):
    !showCompleted ? tasks.filter(task => !task.completed):
    filter === "all" ? tasks :
    filter === "completed" ? tasks.filter(task => task.completed) :
    tasks.filter(task => !task.completed);

  const handleSelection = (e) => {
    setFilter(e.target.value);
  }

  const handleCategory = (e) => {
    setCategoryFilter(e.target.value);
  }

  const completedTaskCount = () =>{
    const completedTasks = tasks.filter(task => task.completed)
    return completedTasks.length;
  }

  const editTask = (id, title, description, category) => {
    const updatedTasks = tasks.map(task => {
      if (task.id === id) {
        return {
          ...task,
          title,
          description,
          category
        };
      }
      return task;
    })
    setTasks(updatedTasks);
  }

  return (
    <div>
      <h1>A SAMPLE PORTFOLIO</h1>

      <button onClick={handleBio}>{isBioVisible? "Hide bio": "Show bio"}</button>

      { isBioVisible && <p className = "bio">computer science graduate in 2026</p>}

      <ProjectForm addProject = {addProject}/>

      <TaskForm addTasks = {addTasks} />

      <button onClick = {clearProjects}>Delete All Projects</button>

      <p className = "bio">Total projects: {projects.length}</p>

      {projects.map((project)=>(
        <ProjectCard key = {project.id} title = {project.title} description = {project.description} deleteProject = {deleteProject} id = {project.id}/>
      ))}

      <p className = "bio">Total Tasks: {tasks.length}</p>

      <p className = "bio">Completed Tasks: {completedTaskCount()}</p>

      <select onChange = {handleSelection}>
        <option value = "all">All</option>
        <option value = "completed">Completed</option>
        <option value = "incomplete">Incomplete</option>
      </select>

      <select onChange = {handleCategory}>
        <option value = "all">All</option>
        <option value = "work">Work</option>
        <option value = "personal">Personal</option>
        <option value = "school">School</option>
        <option value = "uncategorized">Uncategorized</option>
      </select>

      <button className = "button" onClick = {toggleShowCompleted}>{showCompleted ? "Hide Completed" : "Show Completed"}</button>
      
      {filteredTasks.map((task)=> (
        <TaskCard key = {task.id} title = {task.title} description = {task.description} completed = {task.completed} category = {task.category} toggleTask = {toggleTask} id = {task.id} deleteTask = {deleteTask} editTask = {editTask}/>
      ))}

      <button onClick = {clearTasks}>Delete All Tasks</button>
      
    </div>
  );
}
export default App;