// src/App.jsx
import { useState, useCallback } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = useCallback((text) => {
    if (!text.trim()) return;
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), text, completed: false },
    ]);
  }, []);

  const toggleComplete = useCallback((id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white/80 backdrop-blur rounded-2xl shadow-lg">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
        React To-Do List 📝
      </h1>

      <TaskForm addTask={addTask} />
      <TaskList
        tasks={tasks}
        toggleComplete={toggleComplete}
        deleteTask={deleteTask}
      />

      <p className="text-center text-gray-600 mt-4">
        Total: {tasks.length} | Completed:{" "}
        {tasks.filter((t) => t.completed).length}
      </p>
    </div>
  );
}

export default App;
