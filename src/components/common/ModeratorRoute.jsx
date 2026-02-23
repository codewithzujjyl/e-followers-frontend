import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

export default function ModeratorRoute() {
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  
  // Allow only MODERATOR role
  if (user?.role !== "MODERATOR") {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}