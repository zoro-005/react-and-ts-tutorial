import React, { useState } from 'react'

function TaskForm({addTasks}){
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');   
    const [category, setCategory] = useState('work');   
    const [dueDate, setDueDate] = useState('');   
    
    const handleSubmit = (e) => {
        e.preventDefault();
        addTasks(title, description, category, dueDate);
        setTitle('');
        setDescription('');
        setCategory('work')
        setDueDate('');
    }
    return <div>
        <form className = "task-form" onSubmit = {handleSubmit}>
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
            <label>Due Date</label>
            <input className = "form-input" type = "date" value = {dueDate} onChange ={(e) => setDueDate(e.target.value)}></input>
            <input className="form-input" type = "submit" value = "add task"></input>
        </form>
    </div>
}

export default TaskForm;