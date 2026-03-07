import { Search, Sparkles, LogOut } from "lucide-react";
import { Badge, Button, Input } from "./ui";
import { getUser, logout } from "../state/authStore";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

export function Topbar({
  title,
  subtitle,
  search,
  onSearch,
}: {
  title: string;
  subtitle?: string;
  search?: string;
  onSearch?: (v: string) => void;
}) {
  const user = getUser();
  const nav = useNavigate();
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
        gap: 16,
        marginBottom: 14,
        flexWrap: "wrap",
      }}
    >
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 14,
              background: "rgba(0,255,163,.12)",
              border: "1px solid rgba(0,255,163,.22)",
              boxShadow: "0 0 28px rgba(0,255,163,.12)",
            }}
          >
            <div
              style={{ display: "grid", placeItems: "center", height: "100%" }}
            >
              <Sparkles size={16} />
            </div>
          </div>
          <h1 style={{ margin: 0, fontSize: 34 }}>{title}</h1>
        </div>

        {subtitle && (
          <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>{subtitle}</p>
        )}
      </div>

      <div
        style={{
          display: "flex",
          gap: 10,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        {typeof search === "string" && onSearch && (
          <div style={{ position: "relative", width: 320 }}>
            <div
              style={{
                position: "absolute",
                left: 12,
                top: "50%",
                transform: "translateY(-50%)",
                color: "rgba(255,255,255,.45)",
              }}
            >
              <Search size={16} />
            </div>
            <Input
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              placeholder={t("search")}
              style={{ paddingLeft: 36 }}
            />
          </div>
        )}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            padding: 4,
            borderRadius: 999,
            border: "1px solid rgba(255,255,255,.10)",
            background: "rgba(255,255,255,.03)",
            backdropFilter: "blur(8px)",
          }}
        >
          <button
            onClick={() => setLanguage("pt-BR")}
            style={{
              padding: "7px 12px",
              borderRadius: 999,
              border: "none",
              background:
                language === "pt-BR" ? "rgba(0,255,163,.16)" : "transparent",
              color:
                language === "pt-BR" ? "rgba(255,255,255,.96)" : "var(--muted)",
              cursor: "pointer",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            PT
          </button>

          <button
            onClick={() => setLanguage("en-US")}
            style={{
              padding: "7px 12px",
              borderRadius: 999,
              border: "none",
              background:
                language === "en-US" ? "rgba(0,255,163,.16)" : "transparent",
              color:
                language === "en-US" ? "rgba(255,255,255,.96)" : "var(--muted)",
              cursor: "pointer",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            EN
          </button>
        </div>

        <Badge>{user?.tenantId || "tenant"}</Badge>
        <Badge tone="muted">{user?.role || "USER"}</Badge>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 12px",
            borderRadius: 999,
            border: "1px solid rgba(255,255,255,.10)",
            background: "rgba(255,255,255,.03)",
          }}
        >
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: 999,
              background:
                "linear-gradient(180deg, rgba(0,255,163,.35), rgba(0,255,163,.10))",
              boxShadow: "0 0 18px rgba(0,255,163,.18)",
            }}
          />
          <div style={{ fontSize: 12, color: "var(--muted)" }}>
            {user?.email || "guest"}
          </div>
        </div>

        <Button
          variant="ghost"
          onClick={() => {
            logout();
            nav("/login");
          }}
        >
          <span
            style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
          >
            <LogOut size={16} /> {t("logout")}
          </span>
        </Button>
      </div>
    </div>
  );
}
