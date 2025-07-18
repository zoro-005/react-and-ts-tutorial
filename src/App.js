import './App.css';
import ProjectCard from './components/projectCard';
import ProjectForm from './components/projectForm';
import { useState } from 'react'


function App() {
  const [isBioVisible, setIsBioVisible] = useState(false)
  const [projects, setProjects] = useState([{
    id: 1, title: "sample 1", description: "sample description 1"
  },
  {
    id: 2, title: "sample 2", description: "sample description 2"
  },
  {
    id:3, title: "sample 3", description: "sample description 3"
  }]);
  
  const handleBio = () =>{
      setIsBioVisible(!isBioVisible)
  }

  const addProject = (title, description) => {
    setProjects([...projects, {id: Date.now(), title, description}]);
  }

  return (
    <div>
      <h1>A SAMPLE PORTFOLIO</h1>
      <button onClick={handleBio}>{isBioVisible? "Hide bio": "Show bio"}</button>
      { isBioVisible && <p className = "bio">computer science graduate in 2026</p>}
      <ProjectForm addProject = {addProject}/>
      {projects.map((project)=>(
        <ProjectCard key = {project.id} title = {project.title} description = {project.description} />
      ))}
    </div>
  );
}
export default App;
