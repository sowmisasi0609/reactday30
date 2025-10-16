import React from "react";

export default function Task({ task, onDelete }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#f4f4f4",
        marginBottom: "10px",
        padding: "10px",
        borderRadius: "5px",
      }}
    >
      <h3 style={{ margin: 0 }}>{task.text}</h3>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </div>
  );
}
