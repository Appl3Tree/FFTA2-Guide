import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/index.css";
import { initTheme } from "./components/ui/ThemeToggle";
import App from "./App";

initTheme();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
