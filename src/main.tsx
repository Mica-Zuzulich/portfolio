import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import App from "./App.tsx";
import ProjectDetail from "./pages/ProjectDetail.tsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/gasgo" element={<Navigate to="/projects/gasgo" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
