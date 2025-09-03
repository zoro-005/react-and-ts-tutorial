import { Task } from './types'
import './App.css';
import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './components/home';
import TaskDetail from './components/taskDetail';

function App() {
  const [isBioVisible, setIsBioVisible] = useState(false);  
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem("projects");
    try {
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("tasks");
    try {
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState("all");
  const [showCompleted, setShowCompleted] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [lastFilter, setLastFilter] = useState("none");
  const [sortBy, setSortBy] = useState("title");
  const [sortOrder, setSortOrder] = useState(true);
  const [completionMessage, setCompletionMessage] = useState("");

  const toggleTask = (id: number) => {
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
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  const handleBio = () => {
    setIsBioVisible(!isBioVisible);
  };

  const addProject = (title: string, description: string): void => {
    setProjects([...projects, { id: Date.now(), title, description }]);
  };

  const addTasks = (title: string, description: string, category: string, dueDate: string | undefined, priority: string): void => {
    setTasks([...tasks, { id: Date.now(), title, description, completed: false, category, dueDate, completedAt: "" , priority}]);
  };

  const clearProjects = () => {
    localStorage.removeItem("projects");
    setProjects([]);
  };

  const clearTasks = () => {
    localStorage.removeItem("tasks");
    setTasks([]);
  };

  const deleteProject = (id: number): void => {
    const updatedProjects = projects.filter(project => project.id !== id);
    setProjects(updatedProjects);
  };

  const deleteTask = (id: number): void => {
    const updatedTasks = tasks.filter(task => task.id !== id);
    setTasks(updatedTasks);
  };

  const toggleShowCompleted = () => {
    setShowCompleted(!showCompleted);
    setLastFilter('showCompleted');
  };

  const handleSelection = (e) => {
    setFilter(e.target.value);
    setLastFilter('completion');
  };

  const handleCategory = (e) => {
    setCategoryFilter(e.target.value);
    setLastFilter('category');
  };

  const completedTaskCount = () => {
    const completedTasks = tasks.filter(task => task.completed);
    return completedTasks.length;
  };

  const handleSortCategory = (e) => {
    setSortBy(e.target.value);
  };

  const toggleSort = () => {
    setSortOrder(!sortOrder);
  };

  const editTask = (id: number, title: string, description: string, category: string, dueDate: string | undefined, priority: string): void=> {
    const updatedTasks = tasks.map(task => {
      if (task.id === id) {
        return { ...task, title, description, category, dueDate, priority };
      }
      return task;
    });
    setTasks(updatedTasks);
  };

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
    if (sortBy === "title") {
      if (sortOrder) {
        result = [...result].sort((a, b) => a.title.localeCompare(b.title));
      } else {
        result = [...result].sort((a, b) => b.title.localeCompare(a.title));
      }
    } else if (sortBy === "dueDate") {
      if (sortOrder) {
        result = [...result].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
      } else {
        result = [...result].sort((a, b) => b.dueDate.localeCompare(a.dueDate));
      }
    }
    return result;
  })();

  return (
    <Routes>
      <Route path="/" element={
        <Home
          isBioVisible={isBioVisible}
          handleBio={handleBio}
          projects={projects}
          addProject={addProject}
          clearProjects={clearProjects}
          deleteProject={deleteProject}
          tasks={tasks}
          addTasks={addTasks}
          clearTasks={clearTasks}
          filteredTasks={filteredTasks}
          completionMessage={completionMessage}
          filter={filter}
          showCompleted={showCompleted}
          categoryFilter={categoryFilter}
          lastFilter={lastFilter}
          sortBy={sortBy}
          sortOrder={sortOrder}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
          editTask={editTask}
          toggleShowCompleted={toggleShowCompleted}
          handleSelection={handleSelection}
          handleCategory={handleCategory}
          handleSortCategory={handleSortCategory}
          toggleSort={toggleSort}
          completedTaskCount={completedTaskCount}
        />
      } />
      <Route path="/task/:id" element={<TaskDetail tasks={tasks} editTask = {editTask} deleteTask={deleteTask} />} />
    </Routes>
  );
}

export default App;