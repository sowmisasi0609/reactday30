import React, { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";

// 1️⃣ Create the context
const TaskContext = createContext();

// 2️⃣ Provider component
export function TaskProvider({ children }) {
  // Persist tasks in localStorage
  const [tasks, setTasks] = useLocalStorage("tasks", []);

  // Add new task
  const addTask = (text) => {
    setTasks([...tasks, { id: Date.now(), text }]);
  };

  // Delete task by ID
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
}

// 3️⃣ Custom hook to use the context easily
export const useTasks = () => useContext(TaskContext);

