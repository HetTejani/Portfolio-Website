import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// hide the preloader (if present) once React has mounted
const rootElement = document.getElementById("root")!;
createRoot(rootElement).render(<App />);
const preloader = document.getElementById("preloader");
if (preloader) {
  // simple fade-out could be added later, for now just remove
  preloader.remove();
}
