import React, { createContext, useContext, useState, useEffect } from "react";

// 1️⃣ Create Context
const ThemeContext = createContext();

// 2️⃣ Provider Component
export function ThemeProvider({ children }) {
  // Get saved theme from localStorage or default to light
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  // 3️⃣ Save theme to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("theme", theme);

    // Apply background and text colors globally
    if (theme === "dark") {
      document.body.style.backgroundColor = "#121212";
      document.body.style.color = "white";
    } else {
      document.body.style.backgroundColor = "white";
      document.body.style.color = "black";
    }
  }, [theme]);

  // 4️⃣ Toggle between light and dark
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 5️⃣ Custom hook for easy use
export const useTheme = () => useContext(ThemeContext);

