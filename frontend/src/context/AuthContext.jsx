import { createContext, useContext, useMemo, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("abcUser");
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (role, credentials) => {
    const { data } = await api.post(`/auth/${role}/login`, credentials);
    localStorage.setItem("abcToken", data.token);
    localStorage.setItem("abcUser", JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem("abcToken");
    localStorage.removeItem("abcUser");
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, logout, isAuthenticated: Boolean(user) }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
