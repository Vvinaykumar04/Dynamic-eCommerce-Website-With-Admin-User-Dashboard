import apiRequest from './api';

export const signup = (userData) => {
    return apiRequest('/signup', {
        method: 'POST',
        body: JSON.stringify(userData),
    });
};

export const login = (userData) => {
    return apiRequest('/login', {
        method: 'POST',
        body: JSON.stringify(userData),
    });
};

export const getProfile = (token) => {
    return apiRequest('/profile', {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};

export const logout = (token) => {
    return apiRequest('/logout', {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};