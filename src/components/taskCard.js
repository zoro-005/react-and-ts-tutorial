import { useState } from 'react';

function TaskCard(props){
    const [editFormVisible, setEditFormVisible] = useState(false);
    const [title, setTitle] = useState(props.title);
    const [description, setDescription] = useState(props.description);   
    const [category, setCategory] = useState(props.category); 

    const toggleEdit = () => {
        setEditFormVisible(!editFormVisible);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        props.editTask(props.id, title, description, category);
        setEditFormVisible(false);
    }

    return <div className = {`task-card ${props.completed? "task-completed": ""}`}>
        <h3>{props.title}</h3>
        <p>{props.description}</p>
        <p>{props.category}</p>
        <p>Task Status: {props.completed ?"Completed":"Incomplete"}</p>
        <button onClick = {() => props.toggleTask(props.id)}>Mark task as : {!props.completed ?"Completed":"Incomplete"}</button>
        <button onClick = {()=>props.deleteTask(props.id)}>Delete this task</button>
        <button className = "button" onClick = {toggleEdit}>Edit</button>

        {editFormVisible ? <form onSubmit = {handleSubmit}> 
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
            <input className="form-input" type = "submit" value = "edit task"></input>
        </form>:""}
    </div>
}

export default TaskCard;