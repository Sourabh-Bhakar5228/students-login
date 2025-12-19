import axios from "axios";

const API = axios.create({
  baseURL: "https://localhost:5000",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("profile")
    ? JSON.parse(localStorage.getItem("profile")).token
    : null;
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
