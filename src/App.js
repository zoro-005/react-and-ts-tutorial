import './App.css';
import ProjectCard from './components/projectCard';
import ProjectForm from './components/projectForm';
import TaskForm from './components/taskForm';
import TaskCard from './components/taskCard';
import { useState, useEffect } from 'react';


function App() {
  const [isBioVisible, setIsBioVisible] = useState(false)
  const [projects, setProjects] = useState(()=>{
    const saved = localStorage.getItem("projects");
    try{
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [tasks, setTasks] = useState(()=>{
    const saved = localStorage.getItem("tasks");
    try {
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const[filter, setFilter] = useState("all")

  const [showCompleted, setShowCompleted] = useState(true);

  const [categoryFilter, setCategoryFilter] = useState("all");

  const [lastFilter, setLastFilter] = useState("none");

  const[sortBy, setSortBy] = useState("title");

  const[sortOrder, setSortOrder] = useState(true);

  const [completionMessage, setCompletionMessage] = useState(""); 

  const toggleTask = (id) => {
    setTasks(tasks => {
      return tasks.map(task => {
        if (task.id === id) {
          if (!task.completed) {
            const now = new Date(Date.now() + 330 * 60000);
            setCompletionMessage("Task Completed");
            return {
              ...task,
              completed: !task.completed,
              completedAt: now.toISOString().slice(0, 16).replace('T', ' ')
            };
          } else {
            return {
              ...task,
              completed: !task.completed,
              completedAt: ""
            };
          }
        }
        return task;
      });
    });
    setTimeout(() => {
      setCompletionMessage("");
    }, 3000);
};

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])
  
  useEffect(()=>{
    localStorage.setItem("projects", JSON.stringify(projects))
  }, [projects])
  
  const handleBio = () =>{
      setIsBioVisible(!isBioVisible)
  }

  const addProject = (title, description) => {
    setProjects([...projects, {id: Date.now(), title, description}]);
  }

  const addTasks = (title, description, category, dueDate) => {
    setTasks([...tasks, {id: Date.now(), title, description, completed: false, category, dueDate, completedAt: ""}])
  }

  const clearProjects = () => {
    localStorage.removeItem("projects");
    setProjects([])
  }

  const clearTasks = () =>{
    localStorage.removeItem("tasks");
    setTasks([])
  }

  const deleteProject = (id) => {
    const updatedProjects = projects.filter(project => project.id !== id)
    setProjects(updatedProjects)
  }

  const deleteTask = (id) => {
    const updatedTasks = tasks.filter(task => task.id !== id)
    setTasks(updatedTasks)
  } 

  const toggleShowCompleted = () => {
    setShowCompleted(!showCompleted);
    setLastFilter('showCompleted')
  }

  const handleSelection = (e) => {
    setFilter(e.target.value);
    setLastFilter('completion');
  }

  const handleCategory = (e) => {
    setCategoryFilter(e.target.value);
    setLastFilter('category');
  }

  const completedTaskCount = () =>{
    const completedTasks = tasks.filter(task => task.completed)
    return completedTasks.length;
  }

  const handleSortCategory = (e) => {
    setSortBy(e.target.value)
  }

  const toggleSort = () => {
    setSortOrder(!sortOrder);
  }

  const editTask = (id, title, description, category, dueDate) => {
    const updatedTasks = tasks.map(task => {
      if (task.id === id) {
        return {
          ...task,
          title,
          description,
          category,
          dueDate
        };
      }
      return task;
    })
    setTasks(updatedTasks);
  }

  const filteredTasks = (() => {
    let result = tasks;
    if (lastFilter === "category" && categoryFilter !== "all") {
      result = result.filter(task => task.category === categoryFilter);
      if (showCompleted === false) {
        result = result.filter(task => !task.completed);
      } else if (filter !== "all") {
        result = result.filter(task => filter === "completed" ? task.completed : !task.completed);
      }
    } else if (lastFilter === "showCompleted" && showCompleted === false) {
      result = result.filter(task => !task.completed);
      if (categoryFilter !== "all") {
        result = result.filter(task => task.category === categoryFilter);
      }
    } else if (lastFilter === "showCompleted" && showCompleted === true) {
      if (categoryFilter !== "all") {
        result = result.filter(task => task.category === categoryFilter);
      }
      if (filter !== "all") {
        result = result.filter(task => filter === "completed" ? task.completed : !task.completed);
      }
    } else if (lastFilter === "completion") {
      if (filter !== "all") {
        result = result.filter(task => filter === "completed" ? task.completed : !task.completed);
      }
      if (categoryFilter !== "all") {
        result = result.filter(task => task.category === categoryFilter);
      }
      if (showCompleted === false) {
        result = result.filter(task => !task.completed);
      }
    } else {
      if (categoryFilter !== "all") {
        result = result.filter(task => task.category === categoryFilter);
      }
      if (showCompleted === false) {
        result = result.filter(task => !task.completed);
      } else if (filter !== "all") {
        result = result.filter(task => filter === "completed" ? task.completed : !task.completed);
      }
    }
    if (sortBy === "title"){
      if (sortOrder){
        result = [...result].sort((a, b) => a.title.localeCompare(b.title));
      } else {
        result = [...result].sort((a, b) => b.title.localeCompare(a.title));
      }
    } else if (sortBy === "dueDate"){
      if (sortOrder){
        result = [...result].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
      } else {
        result = [...result].sort((a, b) => b.dueDate.localeCompare(a.dueDate));
      }
    }
    return result;
  })();

  return (
    <div>
      <h1>A SAMPLE PORTFOLIO</h1>

      <button onClick={handleBio}>{isBioVisible? "Hide bio": "Show bio"}</button>

      { isBioVisible && <p className = "bio">computer science graduate in 2026</p>}

      <ProjectForm addProject = {addProject}/>

      <TaskForm addTasks = {addTasks} />

      <button className="button" onClick = {clearProjects}>Delete All Projects</button>

      <p className = "bio">Total projects: {projects.length}</p>

      {projects.map((project)=>(
        <ProjectCard key = {project.id} title = {project.title} description = {project.description} deleteProject = {deleteProject} id = {project.id}/>
      ))}

      <p className = "bio">Total Tasks: {tasks.length}</p>

      <p className = "bio">Completed Tasks: {completedTaskCount()}</p>

      <div className = "filter-controls">
        {completionMessage && <div className = "completion-message">
          Task marked completed
        </div>}

        <select onChange = {handleSelection}>
          <option value = "all">All</option>
          <option value = "completed">Completed</option>
          <option value = "incomplete">Incomplete</option>
        </select>

        <select onChange = {handleCategory}>
          <option value = "all">All</option>
          <option value = "work">Work</option>
          <option value = "personal">Personal</option>
          <option value = "school">School</option>
          <option value = "uncategorized">Uncategorized</option>
        </select>

        <select onChange = {handleSortCategory}>
          <option value = "title">By title</option>
          <option value = "dueDate">By due date</option>
        </select>

        <button onClick = {toggleSort}>Sort order: {sortOrder ? 'Ascending': 'Descending'}</button>

        <button className = "button" onClick = {toggleShowCompleted}>{showCompleted ? "Hide Completed" : "Show Completed"}</button>

        <button className="button" onClick = {clearTasks}>Delete All Tasks</button>
      </div>
      
      {filteredTasks.map((task)=> (
        <TaskCard key = {task.id} title = {task.title} description = {task.description} completed = {task.completed} category = {task.category} toggleTask = {toggleTask} id = {task.id} deleteTask = {deleteTask} editTask = {editTask} dueDate = {task.dueDate} completedAt = {task.completedAt}/>
      ))}

      
      
    </div>
  );
}
export default App;