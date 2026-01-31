import axios, { type AxiosRequestHeaders } from "axios";

const API_BASE = "http://localhost:8080/api/v1";

// let token: string | null = null;

export const setToken = (jwt: string) => {
  localStorage.setItem("token", jwt);
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const clearToken = () => {
  localStorage.removeItem("token");
};

const api = axios.create({
  baseURL: API_BASE,
});

api.interceptors.request.use((config) => {
    const token = getToken();
  if (token) {
    const headers = (config.headers as AxiosRequestHeaders) || ({} as AxiosRequestHeaders);
    headers.Authorization = `Bearer ${token}`;
    config.headers = headers;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      clearToken();
      if (typeof window !== "undefined") window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default api;
