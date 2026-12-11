import React from "react";
import { createRoot } from "react-dom/client";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/home.css";
import "./styles/commerce.css";
import "./styles/management.css";
import "./styles/themes.css";
import App from "./App";
import { applySitePreferences } from "./lib";

applySitePreferences();

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
