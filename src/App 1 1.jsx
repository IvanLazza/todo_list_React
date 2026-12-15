import { useState } from "react";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  function addTask(event) {
    event.preventDefault();

    const text = newTask.trim();
    if (!text) return;

    setTasks([...tasks, { id: crypto.randomUUID(), text, completed: false }]);
    setNewTask("");
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <main className="app">
      <section className="todo-card">
        <h1>La mia lista</h1>
        <p className="subtitle">Organizza le cose da fare</p>

        <form className="task-form" onSubmit={addTask}>
          <input
            type="text"
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
            placeholder="Aggiungi un’attività..."
            aria-label="Nuova attività"
          />
          <button type="submit">Aggiungi</button>
        </form>

        {tasks.length === 0 ? 
        (<p className="empty">Nessuna attività. Aggiungine una!</p>) 
        :
        (<ul className="task-list">
            {tasks.map((task) => (
              <li className="task" key={task.id}>
                <label className={task.completed ? "completed" : ""}>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span>{task.text}</span>
                </label>

                <button
                  className="delete-button"
                  onClick={() => deleteTask(task.id)}
                  aria-label={`Elimina ${task.text}`}
                  title="Elimina"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}

        <p className="counter">
          Completate: {tasks.filter((task) => task.completed).length} /{" "}{tasks.length}
        </p>
      </section>
    </main>
  );
}