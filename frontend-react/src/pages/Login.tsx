import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card, Button, Input, Badge } from "../components/ui";
import { loginApi } from "../services/auth";
import { login } from "../state/authStore";
import { useToast } from "../components/toast";
import { useLanguage } from "../i18n/LanguageContext";

export default function LoginPage() {
  const nav = useNavigate();
  const toast = useToast();
  const { t } = useLanguage();

  const [email, setEmail] = useState("admin@demo.com");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await loginApi({ email, password });
      login(res.token, res.user);
      toast.push({
        tone: "success",
        title: t("welcomeBack"),
        message: res.user.tenantId,
      });
      nav("/");
    } catch (err: any) {
      const msg = err?.response?.data?.message || t("loginFailed");
      toast.push({ tone: "error", title: t("loginFailed"), message: msg });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: 18,
      }}
    >
      <div style={{ width: "100%", maxWidth: 460 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ fontSize: 28, fontWeight: 900 }}>NeonDesk</div>
            <div style={{ color: "var(--muted)", marginTop: 6 }}>
              {t("loginTitle")}
            </div>
          </div>
          <Badge>{t("cryptixLike")}</Badge>
        </div>

        <div style={{ marginTop: 14 }}>
          <Card glow>
            <form onSubmit={onSubmit} style={{ display: "grid", gap: 12 }}>
              <div>
                <div
                  style={{
                    fontSize: 12,
                    color: "var(--muted)",
                    marginBottom: 6,
                  }}
                >
                  {t("email")}
                </div>
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <div
                  style={{
                    fontSize: 12,
                    color: "var(--muted)",
                    marginBottom: 6,
                  }}
                >
                  {t("password")}
                </div>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <Button type="submit" disabled={loading}>
                {loading ? t("loading") : t("signIn")}
              </Button>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: 6,
                }}
              >
                <div style={{ fontSize: 12, color: "var(--muted)" }}>
                  {t("noWorkspaceYet")}{" "}
                  <Link to="/register" style={{ color: "rgba(0,255,163,.92)" }}>
                    {t("createOne")}
                  </Link>
                </div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>
                  demo: admin@demo.com
                </div>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
