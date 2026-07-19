import { useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Edit states
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  // Search state
  const [search, setSearch] = useState("");

  const [darkMode, setDarkMode] = useState(false);


  // Add Task
  const handleAddTask = () => {

    if (task.trim() === "") return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: task,
        completed: false,
      },
    ]);

    setTask("");

  };


  // Delete Task
  const handleDeleteTask = (id) => {

    const updatedTasks = tasks.filter(
      (task) => task.id !== id
    );

    setTasks(updatedTasks);

  };


  // Complete Task
  const handleToggleComplete = (id) => {

    const updatedTasks = tasks.map((task) => {

      if(task.id === id){

        return {
          ...task,
          completed: !task.completed,
        };

      }

      return task;

    });


    setTasks(updatedTasks);

  };



  // Edit Task
  const handleEditTask = (task) => {

    setEditingId(task.id);
    setEditText(task.text);

  };



  // Save Edited Task
  const handleSaveTask = () => {

    if(editText.trim()==="") return;


    const updatedTasks = tasks.map((task)=>

      task.id === editingId
      ? {...task,text:editText}
      : task

    );


    setTasks(updatedTasks);

    setEditingId(null);

    setEditText("");

  };



  // Search Filter
  const filteredTasks = tasks.filter((task)=>

    task.text
    .toLowerCase()
    .includes(search.toLowerCase())

  );



  return (

    <div className={darkMode ? "app dark" : "app light"}>

      <div className="todo-container">


        {/* Header */}
        <div className="header">

          <h1>📝 Todo List</h1>


          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >

            {darkMode ? <FaSun /> : <FaMoon />}

          </button>


        </div>



        <TodoForm

          task={task}

          setTask={setTask}

          handleAddTask={handleAddTask}

          search={search}

          setSearch={setSearch}

        />



        <TodoList

          tasks={filteredTasks}

          handleToggleComplete={handleToggleComplete}

          handleDeleteTask={handleDeleteTask}

          handleEditTask={handleEditTask}

          handleSaveTask={handleSaveTask}

          editingId={editingId}

          editText={editText}

          setEditText={setEditText}

        />


      </div>


    </div>

  );

}


export default App;