export default function TodoItem({
  todo,
  onToggle,
  onDelete,
}) {
  return (
    <div
      style={{
        ...styles.item,
        opacity: todo.completed ? 0.6 : 1,
      }}
    >
      <label style={styles.content}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          style={styles.checkbox}
        />

        <span
          style={{
            ...styles.text,
            textDecoration: todo.completed
              ? "line-through"
              : "none",
          }}
        >
          {todo.text}
        </span>
      </label>

      <button
        onClick={() => onDelete(todo.id)}
        style={styles.deleteButton}
      >
        ✕
      </button>
    </div>
  );
}

const styles = {
  item: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px",
    background: "#f8fafc",
    borderRadius: "12px",
    transition: "0.3s",
  },

  content: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flex: 1,
    cursor: "pointer",
  },

  checkbox: {
    width: "18px",
    height: "18px",
    cursor: "pointer",
  },

  text: {
    fontSize: "16px",
    color: "#0f172a",
    wordBreak: "break-word",
  },

  deleteButton: {
    border: "none",
    background: "#ef4444",
    color: "#fff",
    width: "34px",
    height: "34px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
  },
};