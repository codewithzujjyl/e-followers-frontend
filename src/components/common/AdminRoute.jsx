import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

export default function AdminRoute() {
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  
  // Allow both ADMIN and MODERATOR
  if (user?.role !== "ADMIN" && user?.role !== "MODERATOR") {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}