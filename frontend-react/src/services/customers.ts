import { api } from "./api";
export type CustomerStatus = "LEAD" | "ACTIVE" | "INACTIVE";
export type Customer = { id: number; name: string; email: string; company?: string; status: CustomerStatus; };
export type CustomerCreate = Omit<Customer, "id">;
export type CustomerUpdate = { name: string; company?: string; status: CustomerStatus; };
export async function listCustomers(): Promise<Customer[]> { const { data } = await api.get<Customer[]>("/customers"); return data; }
export async function createCustomer(payload: CustomerCreate): Promise<Customer> { const { data } = await api.post<Customer>("/customers", payload); return data; }
export async function updateCustomer(id: number, payload: CustomerUpdate): Promise<Customer> { const { data } = await api.put<Customer>(`/customers/${id}`, payload); return data; }
export async function deleteCustomer(id: number): Promise<void> { await api.delete(`/customers/${id}`); }
