function TaskItem({
  task,
  onToggle,
  onDelete,
}) {
  return (
    <li className="task-item">
      <span
        className={
          task.completed
            ? "completed"
            : ""
        }
        onClick={() => onToggle(task.id)}
      >
        {task.title}
      </span>

      <button
        onClick={() => onDelete(task.id)}
      >
        Eliminar
      </button>
    </li>
  );
}

export default TaskItem;