// import axios from "axios";

// const api = axios.create({
//   baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:7000",
// });

// // Attach token automatically if present
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export default api;

// /* ------- Centralize endpoints here for easy tweaks ------- */
// export const ENDPOINTS = {
//   REGISTER: "/api/user/register",     // POST  {name,email,password}
//   LOGIN: "/api/user/signIn",          // GET   ?email=&password=
//   CREATE_NOTE: "/api/notes/create",   // POST  {title, content}
//   // If your backend has a list endpoint, set it here:
//   LIST_NOTES: "/api/notes",           // GET   (protected)
//   // If your backend uses a different list URL, just change it.
// };

import axios from "axios";

const API_BASE = "http://localhost:7000/api";

export const ENDPOINTS = {
  REGISTER: "/user/register",
  LOGIN: "/user/signIn",
  CREATE_NOTE: "/notes/create",
  GET_NOTES: "/notes",
};

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true, // for cookies
});

// ✅ Auto attach token to all requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;