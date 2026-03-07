import { Navigate } from "react-router-dom";
import { isAuthed } from "../state/authStore";
export function Protected({ children }: { children: JSX.Element }) {
  if (!isAuthed()) return <Navigate to="/login" replace />;
  return children;
}
