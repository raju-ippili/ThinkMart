import { Navigate } from "react-router-dom";

const VendorProtectedRoute = ({ children }) => {
    const role = localStorage.getItem("role");
    if (!role) {
        return;
    }
    if (role == "vendor") {
        return children;
    } else {
        return <Navigate to="/login" />;
    }

};

export default VendorProtectedRoute