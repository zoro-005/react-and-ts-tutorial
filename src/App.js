import logo from './logo.svg';
import './App.css';
import ProjectCard from './components/projectCard';

function App() {
  const projects = [{
    id: 1, title: "sample 1", description: "sample description 1"
  },
  {
    id: 2, title: "sample 2", description: "sample description 2"
  },
  {
    id:3, title: "sample 3", description: "sample description 3"
  }]
  return (
    <div>
      <h1>A SAMPLE PORTFOLIO</h1>
      {projects.map((project)=>(
        <ProjectCard key = {project.id} title = {project.title} description = {project.description} />
      ))}
    </div>
  );
}
export default App;
