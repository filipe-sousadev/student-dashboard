import { PropsWithChildren } from "react";
import { Sidebar } from "./Sidebar";
export function AppLayout({ children }: PropsWithChildren) {
  return (
    <div style={{ display:"flex" }}>
      <Sidebar />
      <main style={{ flex: 1, padding: 24 }}>{children}</main>
    </div>
  );
}
