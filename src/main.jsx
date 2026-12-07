import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "../src/styles/index.css";
import { initAnalytics } from "./analytics.js";
import { initReveal } from "./reveal.js";

const container = document.getElementById("root");
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

initAnalytics();
initReveal();

// Prerendered pages ship markup inside #root: hydrate it. Otherwise (dev, 404) render.
if (container.firstElementChild) {
  ReactDOM.hydrateRoot(container, app);
} else {
  ReactDOM.createRoot(container).render(app);
}
