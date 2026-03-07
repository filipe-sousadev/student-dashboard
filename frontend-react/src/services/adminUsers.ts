import { api } from "./api";

export type Role = "ADMIN" | "MANAGER" | "USER";
export type AdminUser = {
  id: number;
  email: string;
  role: Role;
  tenantId: string;
};

export async function listAdminUsers(): Promise<AdminUser[]> {
  const { data } = await api.get<AdminUser[]>("/admin/users");
  return data;
}

export async function createAdminUser(payload: { email: string; password: string; role: Role }): Promise<AdminUser> {
  const { data } = await api.post<AdminUser>("/admin/users", payload);
  return data;
}

export async function updateAdminUserRole(id: number, role: Role): Promise<AdminUser> {
  const { data } = await api.put<AdminUser>(`/admin/users/${id}/role`, { role });
  return data;
}

export async function deleteAdminUser(id: number): Promise<void> {
  await api.delete(`/admin/users/${id}`);
}
