import GrandParent from "./components/GrandParent";
import { ThemeProvider } from "./hooks/ThemeProvider";

function App() {
  return (
    <>
      <h1>Theme switcher</h1>
      <ThemeProvider>
        <GrandParent />
      </ThemeProvider>
    </>
  );
}

export default App;
