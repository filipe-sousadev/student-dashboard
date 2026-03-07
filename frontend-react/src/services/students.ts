import { api } from "./api";
export type StudentStatus = "ACTIVE" | "INACTIVE";
export type Student = { id: number; name: string; email: string; course: string; status: StudentStatus; };
export type StudentCreate = Omit<Student, "id">;
export type StudentUpdate = { name: string; course: string; status: StudentStatus; };
export async function listStudents(): Promise<Student[]> { const { data } = await api.get<Student[]>("/students"); return data; }
export async function createStudent(payload: StudentCreate): Promise<Student> { const { data } = await api.post<Student>("/students", payload); return data; }
export async function updateStudent(id: number, payload: StudentUpdate): Promise<Student> { const { data } = await api.put<Student>(`/students/${id}`, payload); return data; }
export async function deleteStudent(id: number): Promise<void> { await api.delete(`/students/${id}`); }
