import React from "react";
import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext.jsx";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: theme === "light" ? "#eaeaea" : "#333",
        color: theme === "light" ? "#000" : "#fff",
        padding: "10px 20px",
      }}
    >
      <div>
        <NavLink
          to="/"
          end
          style={({ isActive }) => ({
            marginRight: "15px",
            color: isActive ? "dodgerblue" : theme === "light" ? "#000" : "#fff",
            textDecoration: "none",
          })}
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          style={({ isActive }) => ({
            color: isActive ? "dodgerblue" : theme === "light" ? "#000" : "#fff",
            textDecoration: "none",
          })}
        >
          About
        </NavLink>
      </div>

      <button onClick={toggleTheme}>
        {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
      </button>
    </nav>
  );
}

