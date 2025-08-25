import { useParams, Link } from 'react-router-dom';

function TaskDetail({ tasks }) {
  const { id } = useParams();
  const task = tasks.find(task => task.id === parseInt(id));

  if (!task) {
    return <div>Task not found</div>;
  }

  return (
    <div className="task-detail">
      <h2>{task.title}</h2>
      <p>Description: {task.description}</p>
      <p>Category: {task.category}</p>
      <p>Due Date: {task.dueDate || "No due date"}</p>
      <p>Status: {task.completed ? "Completed" : "Incomplete"}</p>
      {task.completed && task.completedAt && <p>Completed At: {task.completedAt}</p>}
      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default TaskDetail;