import { useParams, Link, useNavigate } from 'react-router-dom'; 
import {useState} from 'react'
import '../App.css'

function TaskDetail({ tasks, editTask, deleteTask }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = tasks.find(task => task.id === Number(id));
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);   
  const [category, setCategory] = useState(task.category); 
  const [dueDate, setDueDate] = useState(task.dueDate);
  const [priority, setPriority] = useState(task.priority);
  const [showConfirm, setShowConfirm] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const editForm = () => {
    setIsEditing(!isEditing);
  }
  const handleSubmit = (e) =>{
    e.preventDefault();
    editTask(task.id, title, description, category, dueDate, priority);
    setIsEditing(false);
    setSuccessMessage("Task Edited");
    setTimeout(()=>{
      setSuccessMessage("");
    }, 3000);
  }
  const handleDelete = () => {
    setShowConfirm(true);
  }
  const confirmDelete = () => {
    setSuccessMessage("Task deleted successfully");
    setTimeout(()=>{navigate("/", {replace : true});}, 3000);
    setTimeout(()=>{deleteTask(task.id)}, 3500);
    setShowConfirm(false)
  }

  if (!task) {
    return <div>Task not found</div>;
  }

  return (
    <div>
      <div className="task-detail">
        <h2>{task.title}</h2>
        <p>Description: {task.description}</p>
        <p>Category: {task.category}</p>
        <p>Due Date: {task.dueDate || "No due date"}</p>
        <p>Status: {task.completed ? "Completed" : "Incomplete"}</p>
        <p>Priority: {task.priority}</p>
        {task.completed && task.completedAt && <p>Completed At: {task.completedAt}</p>}
        <button onClick = {editForm}>Edit task</button>
        <button onClick = {()=> {handleDelete()}}> Delete task</button>
        <Link to="/">Back to Home</Link>
      </div>
      {isEditing && <form onSubmit = {handleSubmit} className = "task-form"> 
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
            <select value = {priority} onChange = {(e)=> setPriority(e.target.value)}>
              <option value = "high">High</option>
              <option value = "medium">Medium</option>
              <option value = "low">Low</option>
            </select>
            <label>Due Date</label>
            <input className = "form-input" type = "date" value = {dueDate} onChange ={(e) => setDueDate(e.target.value)}></input>
            <input className="form-input" type = "submit" value = "edit task"></input>
        </form>}
        {showConfirm && (
        <div className={`confirm-dialog ${showConfirm ? 'fade-in' : ''}`}>
          <p>Are you sure you want to delete this task?</p>
          <button onClick={confirmDelete}>Yes</button>
          <button onClick={() => setShowConfirm(false)}>No</button>
        </div>
      )}
        {successMessage && <div className="completion-message">{successMessage}</div>}
    </div>
  );
}

export default TaskDetail;