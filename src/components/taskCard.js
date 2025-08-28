import { useState } from 'react';
import { Link } from 'react-router-dom';

function TaskCard(props){
    const [editFormVisible, setEditFormVisible] = useState(false);
    const [title, setTitle] = useState(props.title);
    const [description, setDescription] = useState(props.description);   
    const [category, setCategory] = useState(props.category); 
    const [priority, setPriority] = useState(props.priority); 
    const [dueDate, setDueDate] = useState(props.dueDate); 

    const toggleEdit = () => {
        setEditFormVisible(!editFormVisible);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        props.editTask(props.id, title, description, category, dueDate, priority);
        setEditFormVisible(false);
    }

    return <div className = {`task-card ${props.completed? "task-completed": ""}`}>
        <h2><Link to={`/task/${props.id}`}>{props.title}</Link></h2>
        <p>{props.description}</p>
        <p>Category: {props.category}</p>
        <p>Due date: {props.dueDate || "no due date"}</p>
        <p>Task Status: {props.completed ?"Completed":"Incomplete"}</p>
        <p>Task Priority: {props.priority}</p>
        {props.completed && props.completedAt && <p>Task completed at: {props.completedAt}</p>}
        <button onClick = {() => props.toggleTask(props.id)}>Mark task as : {!props.completed ?"Completed":"Incomplete"}</button>
        <button onClick = {()=>props.deleteTask(props.id)}>Delete this task</button>
        <button className = "button" onClick = {toggleEdit}>Edit</button>

        {editFormVisible ? <form onSubmit = {handleSubmit} className = "task-form"> 
            <label>Task Title</label>
            <input className="form-input" type = "text" value = {title} required onChange = {(e) => setTitle(e.target.value)}/>
            <label>Task Description </label>
            <input className="form-input" type = "text" value = {description} required onChange = {(e) => setDescription(e.target.value)}/>
            <label>Task Category </label>
            <select value = {category}onChange = {(e) => setCategory(e.target.value)}>
                <option value = "work">Work</option>
                <option value = "personal">Personal</option>
                <option value = "school">School</option>
                <option value = "uncategorized">Uncategorized</option>
            </select>
            <label>Task Priority</label>
            <select value  = {priority} onChange = {(e) => setPriority(e.target.value)}>
                <option value = "high">High</option>
                <option value = "medium">Medium</option>
                <option value = "low">Low</option>
            </select>
            <label>Due Date</label>
            <input className = "form-input" type = "date" value = {dueDate} onChange ={(e) => setDueDate(e.target.value)}></input>
            <input className="form-input" type = "submit" value = "edit task"></input>
        </form>:""}
    </div>
}

export default TaskCard;