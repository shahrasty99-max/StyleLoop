import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Layout from "./components/layout/Layout";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Terms from "./pages/Terms";
import Dashboard from "./pages/Dashboard";
import AdminUsers from "./pages/AdminUsers";
import Clothes from "./pages/Clothes";
import Profile from "./pages/Profile";

import { api } from "./api/client";

import ProtectedRoute from "./routes/ProtectedRoute";
import RoleRoute from "./routes/RoleRoute";

export default function App() {
  useEffect(() => {
    api("/health")
      .then(console.log)
      .catch(console.error);
  }, []);

  return (
    <Routes>
      <Route element={<Layout />}>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/terms" element={<Terms />} />

        <Route path="/dashboard" element={<Dashboard />} />

        {/* Admin Routes */}
        <Route element={<RoleRoute roles={["admin"]} />}>
          <Route path="/admin/users" element={<AdminUsers />} />
        </Route>

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/clothes" element={<Clothes />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* Not Found */}
        <Route path="*" element={<NotFound />} />

      </Route>
    </Routes>
  );
}