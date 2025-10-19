import axios from "axios";

const API = axios.create({
  baseURL: "https://sanoat-production.up.railway.app/api",
});

// Har bir so‘rov oldidan tokenni headerga qo‘shamiz
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // login bo‘lganda token saqlansin
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
