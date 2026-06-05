import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { useTasks } from "./hooks/useTasks";
import "./styles/App.css";

function App() {
  const {
    tasks,
    addTask,
    deleteTask,
    toggleTask,
  } = useTasks();

  return (
    <div className="container">
      <h1>Lista de Tareas</h1>

      <TaskForm
        onAddTask={addTask}
      />

      <TaskList
        tasks={tasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
    </div>
  );
}

export default App;