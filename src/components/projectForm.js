import React, { useState } from 'react';

function ProjectForm({addProject}){
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        addProject(title, description);
        setTitle('');
        setDescription('');
    }

    return (
        <form className = "project-form" onSubmit = {handleSubmit}>
            <label>Project Title</label>
            <input className="form-input" type = "text" value = {title} required onChange={(e)=>setTitle(e.target.value)}/>
            <label>Project Description</label>
            <input className="form-input" type = "text" value = {description} required onChange={(e)=>setDescription(e.target.value)}/>
            <input className="form-input" type = "submit" value = "add project" /> 
        </form> 
    )
}
export default ProjectForm;