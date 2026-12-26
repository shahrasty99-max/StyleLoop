import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";

import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from "../api/auth";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Get logged-in user
  useEffect(() => {
    getCurrentUser()
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  // Login
  async function login(credentials) {
    const data = await loginUser(credentials);

    localStorage.setItem("token", data.token);

    setUser(data.user);
  }

  // Register
  async function register(details) {
    await registerUser(details);
  }

  // Logout
  async function logout() {
    await logoutUser();
    localStorage.removeItem("token");
    setUser(null);
  }

  // Refresh user information
  async function refreshUser() {
    const data = await getCurrentUser();
    setUser(data.user);
    return data.user;
  }

  const isAdmin = user?.role === "admin";

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        refreshUser,
        isAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}