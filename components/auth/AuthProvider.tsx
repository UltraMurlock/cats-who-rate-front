"use client";

import type { User } from "@/types/api";

import { createContext, useContext, useLayoutEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { login as loginRequest } from "@/lib/api/auth";
import { configureApi } from "@/lib/api/client";
import { clearSession, readToken, readUser, writeSession } from "@/lib/auth-storage";

type AuthContextValue = {
  ready: boolean;
  user: User | null;
  login: (loginName: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useLayoutEffect(() => {
    configureApi({
      getToken: readToken,
      onUnauthorized: () => {
        clearSession();
        setUser(null);
        router.replace("/login");
      },
    });
    setUser(readUser());
    setReady(true);
  }, [router]);

  const value = useMemo<AuthContextValue>(
    () => ({
      ready,
      user,
      login: async (loginName, password) => {
        const session = await loginRequest(loginName, password);
        writeSession(session.token, session.user);
        setUser(session.user);
        router.replace("/");
      },
      logout: () => {
        clearSession();
        setUser(null);
        router.replace("/login");
      },
    }),
    [ready, router, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
