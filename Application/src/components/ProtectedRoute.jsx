import { Navigate } from "react-router-dom";
import { isLoggedIn } from "../services/authService.js";

// Sends people who are not logged in to the login page
export default function ProtectedRoute({ children }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
