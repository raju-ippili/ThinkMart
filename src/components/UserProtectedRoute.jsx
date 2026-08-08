import { Navigate } from "react-router-dom";

const UserProtectedRoute = ({ children }) => {
    const role = localStorage.getItem("role");
    if (!role) {
        return;
    }
    if (role == "user") {
        return children;
    } else {
        return <Navigate to="/login" />;
    }

};

export default UserProtectedRoute