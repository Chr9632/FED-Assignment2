import { Navigate } from "react-router-dom";
import { getRole, decodeToken } from "../services/auth";

export default function ProtectedRoute({ token, role, children }) {
    const payload = decodeToken(token);

    if (!payload) {
        return <Navigate to="/login" replace />;
    }

    if (role && getRole(token)?.toLowerCase() !== role.toLowerCase()) {
        return <Navigate to="/home" replace />;
    }

    return children;
}