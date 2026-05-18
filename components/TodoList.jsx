import TodoItem from "./TodoItem";

export default function TodoList({
  todos,
  onToggle,
  onDelete,
}) {
  if (todos.length === 0) {
    return (
      <div style={styles.empty}>
        No hay tareas todavía 🚀
      </div>
    );
  }

  return (
    <div style={styles.list}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

const styles = {
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  empty: {
    textAlign: "center",
    padding: "20px",
    color: "#64748b",
    background: "#f8fafc",
    borderRadius: "12px",
  },
};