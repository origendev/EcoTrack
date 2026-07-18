import axios from "axios";
import { getToken } from "../utils/authToken";
const api = axios.create({
  baseURL: "https://ecotrack-leo.vercel.app/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(async (config) => {
  const token = await getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;