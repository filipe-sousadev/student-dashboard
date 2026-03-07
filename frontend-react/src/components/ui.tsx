import React, { PropsWithChildren } from "react";
export function Card({ children, glow }: PropsWithChildren & { glow?: boolean }) {
  return (
    <div style={{ padding: 16, borderRadius: "var(--radius)", background: "linear-gradient(180deg, rgba(255,255,255,.05), rgba(255,255,255,.02))", border: "1px solid var(--border)", boxShadow: "var(--shadow)", position: "relative", overflow: "hidden", transition: "transform .18s ease, box-shadow .18s ease, border-color .18s ease" }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.borderColor = "rgba(0,255,163,.18)"; e.currentTarget.style.boxShadow = "0 26px 70px rgba(0,0,0,.55)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.boxShadow = "var(--shadow)"; }}>
      {glow && <div style={{ position:"absolute", inset:-40, background:"radial-gradient(closest-side, rgba(0,255,163,.18), transparent 65%)", filter:"blur(14px)", opacity:.65, pointerEvents:"none", animation:"floatGlow 5.2s ease-in-out infinite" }}/>}
      <div style={{ position:"relative" }}>{children}</div>
    </div>
  );
}
export function Button({ children, variant="primary", ...props }: PropsWithChildren & React.ButtonHTMLAttributes<HTMLButtonElement> & {variant?: "primary" | "ghost" | "danger"}) {
  const styles: Record<string, React.CSSProperties> = {
    primary: { border: "1px solid rgba(0,255,163,.35)", background: "rgba(0,255,163,.12)", color: "rgba(255,255,255,.92)", boxShadow: "0 0 26px rgba(0,255,163,.12)" },
    ghost: { border: "1px solid var(--border)", background: "rgba(255,255,255,.02)", color: "rgba(255,255,255,.9)" },
    danger: { border: "1px solid rgba(255,77,77,.35)", background: "rgba(255,77,77,.10)", color: "rgba(255,255,255,.92)" }
  };
  return (
    <button {...props} style={{ padding: "10px 12px", borderRadius: 14, cursor: "pointer", transition: "transform .08s ease, background .18s ease, box-shadow .18s ease", ...(styles[variant]), ...(props.style || {}) }}
      onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}>
      {children}
    </button>
  );
}
export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input {...props} style={{ width:"100%", padding:"10px 12px", borderRadius:14, border:"1px solid var(--border)", background:"rgba(255,255,255,.02)", color:"var(--text)", outline:"none", boxShadow:"inset 0 0 0 1px rgba(255,255,255,.02)", ...(props.style || {}) }}
      onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(0,255,163,.25)")}
      onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")} />
  );
}
export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select {...props} style={{ width:"100%", padding:"10px 12px", borderRadius:14, border:"1px solid var(--border)", background:"rgba(255,255,255,.02)", color:"var(--text)", outline:"none", ...(props.style || {}) }} />
  );
}
export function Badge({ children, tone="accent" }: PropsWithChildren & {tone?: "accent" | "muted" | "danger"}) {
  const s = tone === "accent"
    ? { border:"1px solid rgba(0,255,163,.25)", background:"rgba(0,255,163,.10)", color:"rgba(0,255,163,.92)"}
    : tone === "danger"
    ? { border:"1px solid rgba(255,77,77,.25)", background:"rgba(255,77,77,.10)", color:"rgba(255,77,77,.92)"}
    : { border:"1px solid var(--border)", background:"rgba(255,255,255,.03)", color:"var(--muted)"};
  return <span style={{ display:"inline-flex", alignItems:"center", padding:"6px 10px", borderRadius:999, fontSize:12, ...s }}>{children}</span>;
}
