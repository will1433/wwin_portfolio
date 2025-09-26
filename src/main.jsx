import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import '@fontsource/inter';
import '@fontsource/space-grotesk';

console.log("[main] booting…");
const rootEl = document.getElementById("root");
if (!rootEl) console.error("❌ #root not found");
createRoot(rootEl).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

