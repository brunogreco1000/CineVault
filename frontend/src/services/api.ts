import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3002",
  withCredentials: true, // 🔑 necesario para cookies httpOnly
  headers: {
    "Content-Type": "application/json",
  },
});

// Manejo global de errores
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 403 || error.response?.status === 401) {
      console.warn("⚠ Usuario no autenticado");
    }
    return Promise.reject(error);
  }
);

export default api;
