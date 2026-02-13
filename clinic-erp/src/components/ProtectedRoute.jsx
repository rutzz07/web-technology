import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, role }) {
  const { userRole } = useAuth();

  if (!userRole) {
    return <Navigate to="/" />;
  }

  if (userRole !== role) {
    return <h1>Not Authorized</h1>;
  }

  return children;
}

export default ProtectedRoute;
