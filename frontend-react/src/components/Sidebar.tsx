import {
  LayoutDashboard,
  Users,
  BarChart3,
  Settings,
  Building2,
  Shield,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { getUser } from "../state/authStore";
import { useLanguage } from "../i18n/LanguageContext";

const linkBase: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "10px 12px",
  borderRadius: 12,
  color: "var(--muted)",
  border: "1px solid transparent",
};

export function Sidebar() {
  const user = getUser();
  const { t } = useLanguage();

  return (
    <aside
      style={{
        width: 272,
        minHeight: "100vh",
        padding: 18,
        background:
          "linear-gradient(180deg, rgba(255,255,255,.03), rgba(255,255,255,.01))",
        borderRight: "1px solid var(--border)",
        backdropFilter: "blur(10px)",
        position: "sticky",
        top: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 10px",
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 14,
            background: "rgba(0,255,163,.14)",
            border: "1px solid rgba(0,255,163,.18)",
            boxShadow:
              "0 0 0 1px rgba(0,255,163,.12), 0 0 26px rgba(0,255,163,.12)",
          }}
        />
        <div>
          <div style={{ fontWeight: 900, letterSpacing: 0.2 }}>NeonDesk</div>
          <div style={{ fontSize: 12, color: "var(--muted)" }}>
            School + CRM SaaS
          </div>
        </div>
      </div>

      <div
        style={{
          height: 1,
          background: "rgba(255,255,255,.06)",
          margin: "14px 10px",
        }}
      />

      <nav style={{ display: "grid", gap: 6 }}>
        {[
          {
            to: "/",
            icon: <LayoutDashboard size={18} />,
            label: t("dashboard"),
          },
          { to: "/students", icon: <Users size={18} />, label: t("students") },
          {
            to: "/customers",
            icon: <Building2 size={18} />,
            label: t("customers"),
          },
          ...(user?.role === "ADMIN"
            ? [{ to: "/admin", icon: <Shield size={18} />, label: t("admin") }]
            : []),
          {
            to: "/analytics",
            icon: <BarChart3 size={18} />,
            label: t("analytics"),
          },
          {
            to: "/settings",
            icon: <Settings size={18} />,
            label: t("settings"),
          },
        ].map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            style={({ isActive }) => ({
              ...linkBase,
              color: isActive ? "var(--text)" : "var(--muted)",
              background: isActive ? "rgba(255,255,255,.04)" : "transparent",
              borderColor: isActive ? "rgba(255,255,255,.10)" : "transparent",
            })}
          >
            {item.icon} {item.label}
          </NavLink>
        ))}
      </nav>

      <div
        style={{
          marginTop: 16,
          padding: 14,
          borderRadius: 16,
          border: "1px solid rgba(0,255,163,.18)",
          background:
            "radial-gradient(400px 160px at 30% 20%, rgba(0,255,163,.16), transparent 60%), rgba(255,255,255,.02)",
        }}
      >
        <div style={{ fontWeight: 800 }}>{t("access")}</div>
        <div
          style={{
            fontSize: 12,
            color: "var(--muted)",
            marginTop: 6,
            lineHeight: 1.6,
          }}
        >
          {t("adminVisibleOnly")}
        </div>
      </div>
    </aside>
  );
}
