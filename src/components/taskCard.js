function TaskCard(props){
    return <div className = {`task-card ${props.completed? "task-completed": ""}`}>
        <h3>{props.title}</h3>
        <p>{props.description}</p>
        <p>Task Status: {props.completed ?"Completed":"Incomplete"}</p>
        <button onClick = {() => props.toggleTask(props.id)}>Mark task as : {!props.completed ?"Completed":"Incomplete"}</button>
        <button onClick = {()=>props.deleteTask(props.id)}>Delete this task</button>
    </div>
}

export default TaskCard;