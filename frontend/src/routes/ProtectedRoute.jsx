import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Wait until authentication finishes loading
  if (loading) {
    return (
      <p className="p-10 text-center text-slate-600">
        Loading...
      </p>
    );
  }

  // Redirect users who are not logged in
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // Customers must upload a profile picture
  if (
    user.role === "customer" &&
    !user.profile_picture &&
    location.pathname !== "/profile"
  ) {
    return <Navigate to="/profile" replace />;
  }

  // Allow access
  return <Outlet />;
}