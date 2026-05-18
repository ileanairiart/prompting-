import { useState } from "react";

export default function TodoForm({ onAddTodo }) {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedText = input.trim();

    if (!trimmedText) {
      setError("La tarea no puede estar vacía");
      return;
    }

    onAddTodo(trimmedText);
    setInput("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div style={styles.inputGroup}>
        <input
          type="text"
          placeholder="Agregar nueva tarea..."
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            if (e.target.value.trim()) setError("");
          }}
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Agregar
        </button>
      </div>

      {error && <p style={styles.error}>{error}</p>}
    </form>
  );
}

const styles = {
  form: {
    marginBottom: "20px",
  },

  inputGroup: {
    display: "flex",
    gap: "10px",
  },

  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
    outline: "none",
    fontSize: "15px",
  },

  button: {
    padding: "12px 18px",
    border: "none",
    borderRadius: "10px",
    background: "#2563eb",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  },

  error: {
    marginTop: "8px",
    color: "#dc2626",
    fontSize: "14px",
  },
};