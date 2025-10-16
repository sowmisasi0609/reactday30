import React from "react";

export default function About() {
  return (
    <section
      style={{
        padding: "40px",
        textAlign: "center",
      }}
    >
      <h1>About This App</h1>
      <p>
        This Task Manager app was built using React, Context API, and
        localStorage. It allows you to add, delete, and persist tasks even after
        refreshing the page.
      </p>
    </section>
  );
}
