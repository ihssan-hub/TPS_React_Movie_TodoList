import { useState } from "react";

function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState("");

  const addTask = (event) => {
    event.preventDefault();
    const text = taskText.trim();

    if (!text) return;

    setTasks((current) => [
      ...current,
      { id: `${Date.now()}-${Math.random()}`, text, completed: false },
    ]);
    setTaskText("");
  };

  const toggleTask = (taskId) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (taskId) => {
    setTasks((current) => current.filter((task) => task.id !== taskId));
  };

  return (
    <section className="mx-auto max-w-2xl p-8 text-white">
      <h1 className="mb-6 text-3xl font-bold">To Do List</h1>

      <form className="mb-6 flex gap-3" onSubmit={addTask}>
        <input
          type="text"
          value={taskText}
          onChange={(event) => setTaskText(event.target.value)}
          placeholder="Ajouter une tâche..."
          className="min-w-0 flex-1 rounded-lg border border-slate-600 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-400"
        />
        <button
          type="submit"
          className="rounded-lg bg-sky-500 px-5 py-3 font-bold text-white hover:bg-sky-400"
        >
          Ajouter
        </button>
      </form>

      {tasks.length === 0 ? (
        <p className="rounded-xl border border-slate-700 bg-slate-900 p-6 text-slate-300">
          Aucune tâche pour le moment.
        </p>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 p-4"
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="h-5 w-5"
                aria-label={`Marquer "${task.text}" comme terminée`}
              />
              <span
                className={`flex-1 ${
                  task.completed ? "text-slate-400 line-through" : "text-white"
                }`}
              >
                {task.text}
              </span>
              <button
                type="button"
                onClick={() => deleteTask(task.id)}
                className="rounded-lg px-3 py-2 text-red-400 hover:bg-red-950 hover:text-red-300"
              >
                Supprimer
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default TodoList;
