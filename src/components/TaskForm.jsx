// src/components/TaskForm.jsx
import { useState, useCallback } from "react";

function TaskForm({ addTask }) {
  const [text, setText] = useState("");

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      addTask(text);
      setText("");
    },
    [text, addTask]
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-3 mb-4"
    >
      <input
        type="text"
        placeholder="Enter a new task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        type="submit"
        className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
      >
        Add
      </button>
    </form>
  );
}

export default TaskForm;
