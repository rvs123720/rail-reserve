import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../api/client";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const setSession = (payload) => {
    localStorage.setItem("railway_token", payload.token);
    setUser(payload.user);
  };

  const clearSession = () => {
    localStorage.removeItem("railway_token");
    setUser(null);
  };

  const signup = async (formData) => {
    const { data } = await api.post("/auth/signup", formData);
    setSession(data);
    return data;
  };

  const login = async (formData) => {
    const { data } = await api.post("/auth/login", formData);
    setSession(data);
    return data;
  };

  const logout = () => {
    clearSession();
  };

  const refreshSession = async () => {
    const token = localStorage.getItem("railway_token");
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const { data } = await api.get("/auth/me");
      setUser(data.user);
    } catch (error) {
      clearSession();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshSession();
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      signup,
      login,
      logout,
      refreshSession,
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
