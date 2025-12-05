import { createContext, useContext, useMemo, useState } from "react";
import api, { ENDPOINTS } from "./api";
import { toast } from "react-hot-toast";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem("user");
    return u ? JSON.parse(u) : null;
  });
  const [loading, setLoading] = useState(false);

  // ✅ LOGIN
  const login = async (email, password) => {
    setLoading(true);
    try {
      // Backend expects GET with query params
      const res = await api.get(ENDPOINTS.LOGIN, { params: { email, password } });
      const { token, user: userData } = res.data || {};

      if (!token) {
        toast.error("Login failed: no token received");
        return false;
      }

      // Save token + user
      localStorage.setItem("token", token);
      if (userData) localStorage.setItem("user", JSON.stringify(userData));

      setUser(userData || { email });
      toast.success("Logged in successfully");
      return true;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Login failed");
      return false;
    } finally {
      setLoading(false);
    }
  };

  // ✅ REGISTER
  const register = async (name, email, password) => {
    setLoading(true);
    try {
      await api.post(ENDPOINTS.REGISTER, { name, email, password });
      toast.success("Registered! Please login.");
      return true;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Registration failed");
      return false;
    } finally {
      setLoading(false);
    }
  };

  // ✅ LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    toast.success("Logged out");
  };

  // ✅ Create Note (extra helper)
  const createNote = async (title, content) => {
    try {
      const res = await api.post(ENDPOINTS.CREATE_NOTE, { title, content });
      toast.success("Note created");
      return res.data;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to create note");
    }
  };

  // ✅ Get Notes
  const getNotes = async () => {
    try {
      const res = await api.get(ENDPOINTS.GET_NOTES);
      return res.data;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to fetch notes");
      return [];
    }
  };

  const value = useMemo(
    () => ({ user, loading, login, register, logout, createNote, getNotes }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);