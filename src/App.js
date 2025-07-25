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

  const addTasks = (title, description) => {
    setTasks([...tasks, {id: Date.now(), title, description}])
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

  const clearProjects = () => {
    localStorage.removeItem("projects");
    setProjects([])
  }

  const deleteProject = (id) => {
    const updatedProjects = projects.filter(project => project.id !== id)
    setProjects(updatedProjects)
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

      {projects && projects.map((project)=>(
        <ProjectCard key = {project.id} title = {project.title} description = {project.description} deleteProject = {deleteProject} id = {project.id}/>
      ))}
      
      {tasks && tasks.map((task)=> (
        <TaskCard key = {task.id} title = {task.title} description = {task.description} />
      ))}
    </div>
  );
}
export default App;