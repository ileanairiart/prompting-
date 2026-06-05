import { useState } from "react";
import { initialTasks } from "../data/initialTasks";

export const useTasks = () => {
  const [tasks, setTasks] = useState(initialTasks);

  const addTask = (title) => {
    const newTask = {
      id: Date.now(),
      title,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return {
    tasks,
    addTask,
    deleteTask,
    toggleTask,
  };
};