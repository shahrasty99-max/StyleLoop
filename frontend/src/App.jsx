import Home from "./pages/Home";

import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Terms from "./pages/Terms";
import Dashboard from "./pages/Dashboard";
// Routing with Routes and Route from "react-router-dom".
// Layout is the parent route, so the Navbar and Footer show on every page.
import { useEffect } from "react";
import {api} from "./api/client";
import GuestRoute from "./routes/GuestRoute";
import ProtectedRoute from "./routes/ProtectedRoute";
import RoleRoute from "./routes/RoleRoute";
import AdminUsers from "./pages/AdminUsers";
import Clothes from "./pages/Clothes";
export default function App() {
  useEffect(() => {
    api("/health").then(console.log).catch(console.error);
  }, []);
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route element={<RoleRoute roles={["admin"]} />}>
          <Route path="/admin/users" element={<AdminUsers />} />
        </Route>
        <Route element={<ProtectedRoute />}>
  <Route path="/clothes" element={<Clothes />} />
</Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}