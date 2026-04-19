import React, { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useApp } from "./context/AppContext.jsx";
import Layout from "./components/Layout/Layout.jsx";
import Home from "./pages/Home.jsx";
import PracticePage from "./pages/PracticePage.jsx";
import ResultPage from "./pages/ResultPage.jsx";
import PerformancePage from "./pages/PerformancePage.jsx";
import Login from "./pages/Login.jsx";

// Protected Route Guard
function ProtectedRoute({ children }) {
  const { state } = useApp();
  if (!state.user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    document.documentElement.setAttribute(
      "data-theme",
      mq.matches ? "dark" : "light",
    );
    const handler = (e) =>
      document.documentElement.setAttribute(
        "data-theme",
        e.matches ? "dark" : "light",
      );
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Home />} />
        <Route path="practice/:companyId" element={<PracticePage />} />
        <Route path="result" element={<ResultPage />} />
        <Route path="performance" element={<PerformancePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
