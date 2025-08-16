import React, { useState } from 'react'

function TaskForm({addTasks}){
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');   
    const [category, setCategory] = useState('work');   
    
    const handleSubmit = (e) => {
        e.preventDefault();
        addTasks(title, description, category);
        setTitle('');
        setDescription('');
        setCategory('work')
    }
    return <div>
        <form className = "project-form" onSubmit = {handleSubmit}>
            <label>Task Title</label>
            <input className="form-input" type = "text" value = {title} required onChange = {(e) => setTitle(e.target.value)}/>
            <label>Task Description </label>
            <input className="form-input" type = "text" value = {description} required onChange = {(e) => setDescription(e.target.value)}/>
            <label>Task Category </label>
            <select value = {category} onChange = {(e) => setCategory(e.target.value)}>
                <option value = "work">Work</option>
                <option value = "personal">Personal</option>
                <option value = "school">School</option>
                <option value = "uncategorized">Uncategorized</option>
            </select>
            <input className="form-input" type = "submit" value = "add task"></input>
        </form>
    </div>
}

export default TaskForm;