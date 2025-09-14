import useTheme from "../hooks/ThemeProvider";

const Child = () => {
  const { selectedTheme, toggleTheme } = useTheme();
  const text = selectedTheme === "light" ? "Dark Mode" : "Light Mode";
  console.log("Child - selectedTheme", selectedTheme);
  return <button onClick={toggleTheme}>{text}</button>;
};

export default Child;
