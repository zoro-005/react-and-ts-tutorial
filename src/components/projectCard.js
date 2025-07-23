
function ProjectCard(props){
return <div className = "project-card">
    <h3>{props.title}</h3>
    <p>{props.description}</p>
    <button onClick = {()=> props.deleteProject(props.id)}>Delete this project</button>
</div>
}
  
export default ProjectCard;