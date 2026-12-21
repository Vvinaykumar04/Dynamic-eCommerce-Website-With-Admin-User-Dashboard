
import API_URL from '../config/api';

const ADMIN_API = `${API_URL}/api/admin`;

export const loginAdmin = async (email, password) => {
    const response = await fetch(`${ADMIN_API}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email,
            password
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Login failed.');
    }

    return data;
};
