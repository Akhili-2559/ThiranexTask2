import { useState } from "react";

import {
  FaMoon,
  FaSun,
  FaTasks,
  FaCheckCircle,
  FaChartPie,
  FaEdit,
  FaTrash
} from "react-icons/fa";

import { toast } from "react-toastify";

import Calendar from "react-calendar";

import "react-calendar/dist/Calendar.css";

function Dashboard({ user, setUser }) {

  const [darkMode, setDarkMode] = useState(true);

  const [showProfile, setShowProfile] = useState(false);

  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [category, setCategory] = useState("Study");

  const [dueDate, setDueDate] = useState("");

  const [search, setSearch] = useState("");

  const [date, setDate] = useState(new Date());

  const [editingId, setEditingId] = useState(null);

  /* ADD OR UPDATE TASK */

  const addTask = () => {

    if (!title || !description || !dueDate) {

      toast.error("Fill all fields ❌");

      return;

    }

    /* UPDATE */

    if (editingId) {

      const updatedTasks = tasks.map((task) =>

        task.id === editingId

          ? {
              ...task,
              title,
              description,
              category,
              dueDate
            }

          : task
      );

      setTasks(updatedTasks);

      toast.success("Task Updated ✅");

      setEditingId(null);

    }

    /* ADD */

    else {

      const newTask = {

        id: Date.now(),

        title,

        description,

        category,

        dueDate,

        completed: false,

      };

      setTasks([newTask, ...tasks]);

      toast.success("Task Added 🚀");

    }

    setTitle("");

    setDescription("");

    setCategory("Study");

    setDueDate("");

  };

  /* DELETE */

  const deleteTask = (id) => {

    const filtered =
      tasks.filter((task) => task.id !== id);

    setTasks(filtered);

    toast.success("Task Deleted 🗑️");

  };

  /* COMPLETE */

  const completeTask = (id) => {

    const updated = tasks.map((task) =>

      task.id === id

        ? {
            ...task,
            completed: !task.completed
          }

        : task
    );

    setTasks(updated);

    toast.success("Task Updated ✅");

  };

  /* EDIT */
const editTask = (task) => {

  setEditingId(task.id);

  setTitle(task.title);

  setDescription(task.description);

  setCategory(task.category);

  setDueDate(task.dueDate);

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  toast.info("Editing Task ✏️");

};

  /* FILTER TASKS */

  const filteredTasks = tasks.filter((task) =>

    task.title
      .toLowerCase()
      .includes(search.toLowerCase())

  );

  /* PROGRESS */

  const completedTasks =
    tasks.filter((task) => task.completed).length;

  const progress =
    tasks.length === 0
      ? 0
      : Math.round(
          (completedTasks / tasks.length) * 100
        );

  /* LOGOUT */

  const logout = () => {

    setUser(null);

    toast.success("Logged Out 👋");

  };

  return (

    <div className={darkMode ? "app dark" : "app light"}>

      {/* NAVBAR */}

      <div className="navbar">

        <div className="logo">
          TaskFlow 🚀
        </div>

        <div className="nav-right">

          <input
            type="text"
            placeholder="Search Task..."
            className="search"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <button
            className="theme-btn"
            onClick={() =>
              setDarkMode(!darkMode)
            }
          >

            {
              darkMode
              ?
              <FaSun />
              :
              <FaMoon />
            }

          </button>

          <button
            className="profile-btn"
            onClick={() =>
              setShowProfile(!showProfile)
            }
          >

            {
              user.name
              .charAt(0)
              .toUpperCase()
            }

          </button>

        </div>

        {/* PROFILE DROPDOWN */}

        {

          showProfile &&

          <div className="dropdown">

            <div className="dropdown-item">
              👤 {user.name}
            </div>

            <div className="dropdown-item">
              📧 {user.email}
            </div>

            <div className="dropdown-item">
              📈 Progress : {progress}%
            </div>

            <div className="dropdown-item">
              🔐 Change Password
            </div>

            <div
              className="dropdown-item"
              onClick={logout}
            >
              🚪 Logout
            </div>

          </div>

        }

      </div>

      {/* MAIN */}

      <div className="main">

        {/* SIDEBAR */}

        <div className="sidebar">

          <h3>Menu</h3>

          <div className="menu-item">
            <FaTasks /> All Tasks
          </div>

          <div className="menu-item">
            <FaCheckCircle /> Completed
          </div>

          <div className="menu-item">
            <FaChartPie /> Analytics
          </div>

          <div className="menu-item">
            📚 Study
          </div>

          <div className="menu-item">
            💻 Coding
          </div>

          <div className="menu-item">
            🏋️ Fitness
          </div>

        </div>

        {/* CONTENT */}

        <div className="content">

          {/* PROFILE */}

          <div className="glass profile-card">

            <div className="avatar">

              {
                user.name
                .charAt(0)
                .toUpperCase()
              }

            </div>

            <div>

              <h1>
                Welcome {user.name} 👋
              </h1>

              <p>
                {user.email}
              </p>

            </div>

          </div>

          {/* PROGRESS */}

          <div className="glass progress-container">

            <div
              className="circle"
              style={{
                "--progress": `${progress}%`,
              }}
            >

              <div className="circle-inner">

                {progress}%

              </div>

            </div>

            <div>

              <h2>
                Task Progress
              </h2>

              <h3>

                {completedTasks}
                /
                {tasks.length}

                Tasks Completed

              </h3>

            </div>

          </div>

          {/* TASK FORM */}

          <div className="glass">

            <div className="task-form">

              <input
                type="text"
                placeholder="Task Title"
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
              />

              <textarea
                rows="5"
                placeholder="Task Description"
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
              />

              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
              >

                <option>
                  Study
                </option>

                <option>
                  Coding
                </option>

                <option>
                  Fitness
                </option>

                <option>
                  Personal
                </option>

              </select>

              <input
                type="date"
                value={dueDate}
                onChange={(e) =>
                  setDueDate(e.target.value)
                }
              />

              <button
                className="add-btn"
                onClick={addTask}
              >

                {
                  editingId
                  ?
                  "Update Task"
                  :
                  "Add Task"
                }

              </button>

            </div>

          </div>

          {/* CALENDAR */}

          <div className="glass">

            <h2
              style={{
                marginBottom:"20px"
              }}
            >
              📅 Calendar
            </h2>

            <Calendar
              onChange={setDate}
              value={date}
            />

          </div>

          {/* TASKS */}

          <div className="glass">

            <h2
              style={{
                marginBottom:"20px"
              }}
            >
              Tasks
            </h2>

            {

              filteredTasks.length === 0

              ?

              <h3>
                No Tasks Found 😴
              </h3>

              :

              filteredTasks.map((task) => (

                <div
                  className="task-card"
                  key={task.id}
                >

                  <div className="task-top">

                    <div>

                      <h2>
                        {task.title}
                      </h2>

                      <p>
                        {task.description}
                      </p>

                    </div>

                    <div
                      className={
                        task.completed
                        ?
                        "badge completed"
                        :
                        "badge pending"
                      }
                    >

                      {
                        task.completed
                        ?
                        "Completed"
                        :
                        "Pending"
                      }

                    </div>

                  </div>

                  <br />

                  <p>
                    📂 {task.category}
                  </p>

                  <p
                    className={
                      new Date(task.dueDate)
                      <
                      new Date()

                      ?

                      "high"

                      :

                      "low"
                    }
                  >

                    ⏰ Due :
                    {" "}
                    {task.dueDate}

                  </p>

                  <div className="task-buttons">

                    <button
                      className="edit-btn"
                      onClick={() =>
                        editTask(task)
                      }
                    >

                      <FaEdit />
                      {" "}
                      Edit

                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteTask(task.id)
                      }
                    >

                      <FaTrash />
                      {" "}
                      Delete

                    </button>

                    <button
                      className="complete-btn"
                      onClick={() =>
                        completeTask(task.id)
                      }
                    >

                      <FaCheckCircle />
                      {" "}
                      Complete

                    </button>

                  </div>

                </div>

              ))

            }

          </div>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;