import axios from "axios";
import { auth } from "@/lib/firebase";
import { getIdToken } from "firebase/auth";

const axiosInstance = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

axiosInstance.interceptors.request.use(async (config) => {
  if (auth.currentUser) {
    // selalu ambil token terbaru
    const token = await getIdToken(auth.currentUser, true);
    config.headers.Authorization = `${token}`;
  }
  return config;
});

export default axiosInstance;
