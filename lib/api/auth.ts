import type { LoginResponse } from "@/types/api";

import { api } from "@/lib/api/client";

export function login(loginName: string, password: string) {
  return api<LoginResponse>("/auth/login", {
    auth: false,
    body: { login: loginName, password },
  });
}
