import React from "react";
import AddTask from "../components/AddTask.jsx";
import TaskList from "../components/TaskList.jsx";
import { useTasks } from "../context/TaskContext.jsx";

export default function Home() {
  const { tasks, addTask, deleteTask } = useTasks();

  return (
    <main
      style={{
        padding: "40px",
        maxWidth: "600px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>✅ Task Manager</h1>

      {/* Add Task Form */}
      <AddTask onAdd={addTask} />

      {/* Task List */}
      <TaskList tasks={tasks} onDelete={deleteTask} />
    </main>
  );
}
