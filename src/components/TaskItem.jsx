// src/components/TaskItem.jsx
function TaskItem({ task, toggleComplete, deleteTask }) {
  return (
    <div
      className={`flex items-center justify-between p-3 rounded-xl shadow-sm border ${
        task.completed ? "bg-green-50 border-green-300" : "bg-white border-gray-200"
      } transition`}
    >
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleComplete(task.id)}
          className="w-5 h-5 accent-blue-600 cursor-pointer"
        />
        <span
          onClick={() => toggleComplete(task.id)}
          className={`cursor-pointer select-none ${
            task.completed
              ? "line-through text-gray-400"
              : "text-gray-700"
          }`}
        >
          {task.text}
        </span>
      </div>

      <button
        onClick={() => deleteTask(task.id)}
        className="text-red-500 hover:text-red-700 text-lg"
      >
        ❌
      </button>
    </div>
  );
}

export default TaskItem;
