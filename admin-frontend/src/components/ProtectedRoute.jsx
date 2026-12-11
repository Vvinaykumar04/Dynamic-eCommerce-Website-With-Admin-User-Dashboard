import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
    const [isAuthenticated, setIsAuthenticated] = useState(null);

    useEffect( () => {
        const verifyToken = async () => {
            const token = localStorage.getItem('adminToken');

            if(!token) {
                setIsAuthenticated(false);
                return;
            }

            try {
    const response = await fetch(
        'http://localhost:5001/api/admin/profile',
        {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    console.log("Response Status:", response.status);
    console.log("Response OK:", response.ok);

    const data = await response.json();
    console.log("Backend Response:", data);

    setIsAuthenticated(response.ok);

} catch (error) {
    console.log("Fetch Error:", error);
    setIsAuthenticated(false);
}
        }
        verifyToken();
    }, []);

    if (isAuthenticated === null) {
        return <h2>Verifying authentication...</h2>;
    }

    if (!isAuthenticated) {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminData');

        return <Navigate to="/login" replace />;
    }
    return children;
}

export default ProtectedRoute;
