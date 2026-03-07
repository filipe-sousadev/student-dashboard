import { api } from "./api";

export type AuthUser = { id: number; email: string; role: string; tenantId: string };
export type AuthResponse = { token: string; user: AuthUser };

export async function registerTenant(payload: { orgName: string; adminEmail: string; adminPassword: string; }): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("/auth/register-tenant", payload);
  return data;
}

export async function loginApi(payload: { email: string; password: string; }): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("/auth/login", payload);
  return data;
}
