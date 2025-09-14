import { createContext, useContext, useEffect, useState } from "react";
import { ThemeData } from "../constant/ThemeData";
import { ThemeClass } from "../constant/ThemeClass";
import "../App.css";

const ThemeContext = createContext(ThemeData);
function ThemeProvider({ children }) {
  const [selectedTheme, setSelectedTheme] = useState(ThemeData.light_mode);

  useEffect(() => {
    addThemeSelection(ThemeClass[selectedTheme]);
  }, []);

  function removeThemeSelection(body, className) {
    if (!className) return;
    body.classList.remove(className);
  }

  function addThemeSelection(className, removeClassName) {
    const body = document.getElementsByTagName("body")[0];
    removeThemeSelection(body, removeClassName);
    body.classList.add(className);
  }

  function toggleTheme() {
    const newTheme =
      selectedTheme === ThemeData.light_mode
        ? ThemeData.dark_mode
        : ThemeData.light_mode;
    setSelectedTheme(newTheme);
    const removeClassName = ThemeClass[selectedTheme];
    addThemeSelection(ThemeClass[newTheme], removeClassName);
  }
  return (
    <ThemeContext.Provider value={{ selectedTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export { ThemeProvider };

export default function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
