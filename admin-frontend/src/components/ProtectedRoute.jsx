
import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import API_URL from "../config/api";

function ProtectedRoute({ children }) {
    const [isAuthenticated, setIsAuthenticated] = useState(null);

    useEffect(() => {
        const verifyToken = async () => {
            const token = localStorage.getItem("adminToken");

            if (!token) {
                setIsAuthenticated(false);
                return;
            }

            try {
                const response = await fetch(
                    `${API_URL}/api/admin/profile`,
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                console.log("Profile Response:", data);

                setIsAuthenticated(response.ok);

            } catch (error) {
                console.error("Fetch Error:", error);
                setIsAuthenticated(false);
            }
        };

        verifyToken();
    }, []);

    if (isAuthenticated === null) {
        return <h2>Verifying authentication...</h2>;
    }

    if (!isAuthenticated) {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminData");

        return <Navigate to="/admin/login" replace />;
    }

    return children;
}

export default ProtectedRoute;
