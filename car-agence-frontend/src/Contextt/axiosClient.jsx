import axios from "axios";
import { API_BASE_URL } from "../config";

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
});

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("ACCESS_TOKEN");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status } = error.response;

      if (status === 401) {
        localStorage.removeItem("ACCESS_TOKEN");
        // window.location.reload();
      } else if (status === 404) {
        // Show not found, optionally log or handle it
        console.warn("Resource not found.");
      }
    } else if (error.request) {
      // No response received
      console.error("No response received from the server.");
    } else {
      // Something went wrong in setting up the request
      console.error("Request setup error:", error.message);
    }

    // Always reject so it can be handled where the request is made
    return Promise.reject(error);
  }
);

export default axiosClient;
