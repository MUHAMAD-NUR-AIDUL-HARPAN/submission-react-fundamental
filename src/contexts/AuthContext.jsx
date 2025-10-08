import React, { createContext, useState, useEffect } from "react";
import {
  getAccessToken,
  putAccessToken,
  clearAccessToken,
  putUser,
  getUser,
  clearUser,
} from "../utils/auth";
import {
  login as apiLogin,
  getOwnProfile,
  register as apiRegister,
} from "../utils/network-data";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [authUser, setAuthUser] = useState(null);
  const [token, setToken] = useState(getAccessToken());
  const [loading, setLoading] = useState(false);

  // ambil user dari localStorage saat pertama kali
  useEffect(() => {
    const user = getUser();
    if (user) setAuthUser(user);
  }, []);

  const login = async ({ email, password }) => {
    setLoading(true);
    try {
      const response = await apiLogin({ email, password });
      const accessToken =
        response.data?.accessToken || response.accessToken || response.token;

      putAccessToken(accessToken);
      setToken(accessToken);

      const profile = await getOwnProfile();
      if (profile) {
        putUser(profile);
        setAuthUser(profile);
      }
      return { success: true };
    } catch (err) {
      console.error(err);
      return { success: false, error: err.message || "Login gagal" };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    clearAccessToken();
    clearUser();
    setToken(null);
    setAuthUser(null);
  };

  const register = async ({ name, email, password }) => {
    setLoading(true);
    try {
      const res = await apiRegister({ name, email, password });
      return res;
    } catch (err) {
      console.error(err);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{ authUser, token, login, logout, register, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
}
