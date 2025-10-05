// src/components/TaskList.jsx
import TaskItem from "./TaskItem";

function TaskList({ tasks, toggleComplete, deleteTask }) {
  if (tasks.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-4">
        No tasks yet. Add one above!
      </p>
    );
  }

  return (
    <div className="space-y-3 mt-2">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleComplete={toggleComplete}
          deleteTask={deleteTask}
        />
      ))}
    </div>
  );
}

export default TaskList;
