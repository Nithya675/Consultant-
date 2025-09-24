import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const session = localStorage.getItem("session");
  if (session) {
    const { token } = JSON.parse(session);
    if (token) config.headers["Authorization"] = `Bearer ${token}`;
  }
  return config;
});

export const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === "true";
