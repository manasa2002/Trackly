
import axios from "axios";

const api = axios.create({
    baseURL:
        import.meta.env.VITE_API_BASE_URL ||
        "http://localhost:5000/api",
    headers: {
        "Content-Type": "application/json",
    },
});

// Attach the token to request headers if it exists.
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("trackly-token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
