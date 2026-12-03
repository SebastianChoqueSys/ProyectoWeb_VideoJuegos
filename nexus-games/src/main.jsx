import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/styles.css";
import "./styles/navbar-modal.css";
import "./styles/buscador.css";
import "./styles/auth.css";
import "./styles/detalle.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);