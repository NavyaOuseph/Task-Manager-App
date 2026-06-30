import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "../styles/Dashboard.css";

function Dashboard() {
  const [tasks, setTasks] =useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [filter, setFilter] = useState("all");

  const navigate = useNavigate();

  const fetchTasks = async () => {
    const res = await api.get("tasks/");
    setTasks(res.data);
  };

  useEffect(() => {
    const token = localStorage.getItem("access");

    if (!token) {
        navigate("/");
        return;
    }

    fetchTasks();
    }, []);

  const addTask = async () => {
    if (!title.trim()) return;

    await api.post("tasks/", {
      title: title,
    });

    setTitle("");
    fetchTasks();
  };

  const saveTask = async (task) => {
    await api.put(`tasks/${task.id}/`, {
      title: editTitle,
      completed: task.completed,
    });

    setEditingId(null);
    setEditTitle("");
    fetchTasks();
  };

  const completeTask = async (task) => {
    await api.put(`tasks/${task.id}/`, {
      title: task.title,
      completed: true,
    });

    fetchTasks();
  };

  const deleteTask = async (id) => {
    await api.delete(`tasks/${id}/`);
    fetchTasks();
  };

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/");
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <div className="dashboard">

      <div className="header">
        <h2>Task Manager</h2>

        <button className="logout" onClick={logout}>
          Logout
        </button>
      </div>

      <div className="add-task">

        <input
          type="text"
          placeholder="Enter Task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button onClick={addTask}>
          Add
        </button>

      </div>

      <div className="filters">

        <button onClick={() => setFilter("all")}>
          All
        </button>

        <button onClick={() => setFilter("completed")}>
          Completed
        </button>

        <button onClick={() => setFilter("pending")}>
          Pending
        </button>

      </div>

      {filteredTasks.length === 0 ? (

        <p className="empty">No Tasks Found</p>

      ) : (

        filteredTasks.map((task) => (

          <div className="task-card" key={task.id}>

            {editingId === task.id ? (

              <>
                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />

                <button onClick={() => saveTask(task)}>
                  Save
                </button>

                <button onClick={() => setEditingId(null)}>
                  Cancel
                </button>
              </>
            ) : (
              <>
                <h3>{task.title}</h3>

                {task.completed && (
                  <p className="completed">
                    Completed
                  </p>
                )}

                {!task.completed && (
                  <>
                    <button
                      onClick={() => {
                        setEditingId(task.id);
                        setEditTitle(task.title);
                      }}
                    >
                      Edit
                    </button>

                    <button onClick={() => completeTask(task)}>
                      Complete
                    </button>
                  </>
                )}

                <button onClick={() => deleteTask(task.id)}>
                  Delete
                </button>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;