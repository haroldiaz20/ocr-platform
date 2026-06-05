import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { apiFetch, clearToken, getToken, setToken } from "../lib/api";
import type { LoginRequest, RegisterRequest, TokenResponse, User } from "../types/auth";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (data: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    clearToken();
    setUser(null);
  }, []);

  const applyToken = useCallback(async (token: string) => {
    setToken(token);
    const me = await apiFetch<User>("/api/auth/me");
    setUser(me);
  }, []);

  const login = useCallback(
    async (data: LoginRequest) => {
      const response = await apiFetch<TokenResponse>(
        "/api/auth/login",
        { method: "POST", body: JSON.stringify(data) },
        false,
      );
      await applyToken(response.access_token);
    },
    [applyToken],
  );

  const register = useCallback(
    async (data: RegisterRequest) => {
      const response = await apiFetch<TokenResponse>(
        "/api/auth/register",
        { method: "POST", body: JSON.stringify(data) },
        false,
      );
      await applyToken(response.access_token);
    },
    [applyToken],
  );

  useEffect(() => {
    const token = getToken();
    if (!token) {
      setLoading(false);
      return;
    }

    apiFetch<User>("/api/auth/me")
      .then(setUser)
      .catch(() => clearToken())
      .finally(() => setLoading(false));
  }, []);

  const value = useMemo(
    () => ({ user, loading, login, register, logout }),
    [user, loading, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
