import { v4 as uuidv4 } from "uuid";
import { useState, useEffect } from "react";
import "./App.css";

const App = () => {
  // 1. Initialize State from Local Storage
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      return JSON.parse(savedTasks);
    } else {
      return [];
    }
  });

  const [taskValue, setTaskValue] = useState("");
  const [filterValue, setFilterValue] = useState("all");

  // 2. Save to Local Storage whenever 'tasks' changes

  const clearTasks = () => {
    const userConfirmed = window.confirm(
      "Do you really want to delete all the tasks?",
    );

    if (userConfirmed) {
      setTasks([]);
      localStorage.removeItem("tasks");
    } else {
      alert("Deletion cancelled!");
    }
  };

  const addTask = (e) => {
    e.preventDefault();

    if (taskValue === "") {
      alert("Please enter a task!");
      return;
    }

    const newTask = { id: uuidv4(), value: taskValue, status: "active" };

    setTasks((prev) => {
      const updatedTasks = [...prev, newTask];
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      return updatedTasks;
    });
    setTaskValue("");
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => {
      const deleteTask = prev.filter((task) => task.id !== id);
      localStorage.setItem("tasks", JSON.stringify(deleteTask));
      if (deleteTask.length == 0) {
        localStorage.removeItem("tasks");
      }
      return deleteTask;
    });
  };

  const filteredTasks =
    filterValue === "all"
      ? tasks
      : tasks.filter((taskObject) => taskObject.status === filterValue);

  const handleToggle = (id) => {
    setTasks((prev) => {
      const updatedTasks = prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === "active" ? "completed" : "active",
            }
          : task,
      );
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      return updatedTasks;
    });
  };

  const completedCount = tasks.filter((t) => t.status === "completed").length;

  const handleDeleteCompleted = () => {
    setTasks((prev) => {
      const deleteTask = prev.filter((t) => t.status !== "completed");
      localStorage.removeItem("tasks", JSON.stringify(deleteTask));
      return deleteTask;
    });
  };

  // Common style for the grey buttons
  const filterButtonStyle = {
    backgroundColor: "#e5e7eb",
    color: "#363636",
    padding: "6px 12px",
    border: "none",
    borderRadius: "6px",
    fontSize: "12px",
    cursor: "pointer",
    textAlign: "center",
  };

  return (
    <div id="app-container">
      <div id="card">
        <h1>To-Do List</h1>

        <div id="task-manager">
          <input
            type="text"
            placeholder="Add a new task..."
            value={taskValue}
            onChange={(e) => setTaskValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask(e)}
          />
          <button onClick={addTask}>Add</button>

          {tasks.length > 0 && (
            <button
              onClick={clearTasks}
              style={{
                backgroundColor: "#ef4444",
                textAlign: "center",
                width: "auto", // Fixes the squished text issue
              }}
            >
              Clear
            </button>
          )}
        </div>

        <div id="filter">
          <button
            onClick={() => setFilterValue("all")}
            style={{
              ...filterButtonStyle,
              backgroundColor: filterValue === "all" ? "#3c82f6" : "#e5e7eb",
              color: filterValue === "all" ? "#fff" : "#363636",
            }}
          >
            All
          </button>
          <button
            onClick={() => setFilterValue("active")}
            style={{
              ...filterButtonStyle,
              backgroundColor: filterValue === "active" ? "#3c82f6" : "#e5e7eb",
              color: filterValue === "active" ? "#fff" : "#363636",
            }}
          >
            Active
          </button>
          <button
            onClick={() => setFilterValue("completed")}
            style={{
              ...filterButtonStyle,
              backgroundColor:
                filterValue === "completed" ? "#3c82f6" : "#e5e7eb",
              color: filterValue === "completed" ? "#fff" : "#363636",
            }}
          >
            Completed
          </button>
        </div>

        {tasks.length === 0 && (
          <div id="no-task">No tasks yet. Add one above!</div>
        )}

        <div id="tasks">
          {filteredTasks.map((taskObject, index) => {
            return (
              <div key={index} className="task">
                <input
                  type="checkbox"
                  onChange={() => handleToggle(taskObject.id)}
                  checked={taskObject.status === "completed"}
                />
                <p
                  style={{
                    textDecoration:
                      taskObject.status === "completed" && "line-through",
                  }}
                >
                  {taskObject.value}
                </p>
                <button onClick={() => handleDeleteTask(taskObject.id)}>
                  Delete
                </button>
              </div>
            );
          })}
        </div>

        {/* Updated Summary Section */}
        <div
          id="summary"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "20px",
          }}
        >
          <div style={{ fontSize: "12px", color: "#6b7280" }}>
            {tasks.length > 0 &&
              `${completedCount} / ${tasks.length} tasks completed`}
          </div>
          {completedCount > 0 && (
            <button onClick={handleDeleteCompleted} style={filterButtonStyle}>
              Clear Completed
            </button>
          )}
        </div>

        <p id="footer-text">
          Powered by{" "}
          <a href="https://pinecone.mn/" rel="noreferrer" target="_blank">
            Pinecone Academy
          </a>
        </p>
      </div>
    </div>
  );
};

export default App;
