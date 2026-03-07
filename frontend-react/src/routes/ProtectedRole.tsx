import { Navigate } from "react-router-dom";
import { getUser, isAuthed } from "../state/authStore";

export function ProtectedRole({ role, children }: { role: string; children: JSX.Element }) {
  if (!isAuthed()) return <Navigate to="/login" replace />;
  const user = getUser();
  if (!user || user.role !== role) return <Navigate to="/" replace />;
  return children;
}
