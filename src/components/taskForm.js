import React, { useState } from 'react'

function TaskForm({addTasks}){
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');   
    
    const handleSubmit = (e) => {
        e.preventDefault();
        addTasks(title, description);
        setTitle('');
        setDescription('');
    }
    return <div>
        <form className = "project-form" onSubmit = {handleSubmit}>
            <label>Task Title</label>
            <input className="form-input" type = "text" value = {title} required onChange = {(e) => setTitle(e.target.value)}/>
            <label>Task Description </label>
            <input className="form-input" type = "text" value = {description} required onChange = {(e) => setDescription(e.target.value)}/>
            <input className="form-input" type = "submit" value = "add task"></input>
        </form>
    </div>
}

export default TaskForm;