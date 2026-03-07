import axios from "axios";
import { getToken, logout } from "../state/authStore";

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:8080";
export const api = axios.create({ baseURL });

api.interceptors.request.use((config) => {
  const t = getToken();
  if (t) config.headers.Authorization = `Bearer ${t}`;
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err?.response?.status === 401) logout();
    return Promise.reject(err);
  }
);
