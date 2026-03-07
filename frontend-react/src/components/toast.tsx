import React, { createContext, PropsWithChildren, useCallback, useContext, useMemo, useState } from "react";
type ToastTone = "success" | "error" | "info";
type Toast = { id: string; title: string; message?: string; tone: ToastTone; };
type ToastContextValue = { push: (t: Omit<Toast, "id">) => void; };
const ToastContext = createContext<ToastContextValue | null>(null);
export function useToast() { const ctx = useContext(ToastContext); if (!ctx) throw new Error("useToast must be used inside ToastProvider"); return ctx; }
function toneStyles(tone: ToastTone): React.CSSProperties {
  if (tone === "success") return { borderColor: "rgba(0,255,163,.25)", background: "rgba(0,255,163,.10)" };
  if (tone === "error") return { borderColor: "rgba(255,77,77,.25)", background: "rgba(255,77,77,.10)" };
  return { borderColor: "rgba(255,255,255,.12)", background: "rgba(255,255,255,.06)" };
}
export function ToastProvider({ children }: PropsWithChildren) {
  const [items, setItems] = useState<Toast[]>([]);
  const push = useCallback((t: Omit<Toast, "id">) => {
    const id = String(Date.now()) + Math.random().toString(16).slice(2);
    setItems((prev) => [...prev, { ...t, id }]);
    setTimeout(() => setItems((prev) => prev.filter((x) => x.id !== id)), 3200);
  }, []);
  const value = useMemo(() => ({ push }), [push]);
  return (
    <ToastContext.Provider value={value}>
      {children}
      <div style={{ position: "fixed", right: 18, bottom: 18, display: "grid", gap: 10, zIndex: 9999 }}>
        {items.map((t) => (
          <div key={t.id} style={{ width: 320, padding: "12px 12px", borderRadius: 16, border: "1px solid", boxShadow: "0 20px 60px rgba(0,0,0,.55)", backdropFilter: "blur(10px)", ...toneStyles(t.tone) }}>
            <div style={{ fontWeight: 800 }}>{t.title}</div>
            {t.message && <div style={{ marginTop: 6, fontSize: 12, color: "var(--muted)", lineHeight: 1.5 }}>{t.message}</div>}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
