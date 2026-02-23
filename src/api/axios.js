// src/api/axios.js
import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api';

const axiosInstance = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true
});

// Request interceptor to add token
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle errors
axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        
        // Handle 401 Unauthorized (token expired)
        if (error.response?.status === 401 && !originalRequest?._retry) {
            if (originalRequest) {
                originalRequest._retry = true;
            }
            
            try {
                const refreshToken = localStorage.getItem('refreshToken');
                if (refreshToken) {
                    const response = await axios.post(`${BASE_URL}/auth/refresh-token`, {}, {
                        headers: { Authorization: `Bearer ${refreshToken}` }
                    });
                    
                    if (response.data.token) {
                        localStorage.setItem('token', response.data.token);
                        if (originalRequest) {
                            originalRequest.headers.Authorization = `Bearer ${response.data.token}`;
                            return axiosInstance(originalRequest);
                        }
                    }
                }
            } catch (refreshError) {
                console.error('Token refresh failed:', refreshError);
            }
            
            // If refresh fails, redirect to login
            localStorage.removeItem('token');
            localStorage.removeItem('refreshToken');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        
        return Promise.reject(error);
    }
);

export default axiosInstance;