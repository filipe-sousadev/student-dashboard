import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card, Button, Input, Badge } from "../components/ui";
import { registerTenant } from "../services/auth";
import { login } from "../state/authStore";
import { useToast } from "../components/toast";
import { useLanguage } from "../i18n/LanguageContext";

export default function RegisterPage() {
  const nav = useNavigate();
  const toast = useToast();
  const { t } = useLanguage();

  const [orgName, setOrgName] = useState("Minha Escola");
  const [adminEmail, setAdminEmail] = useState("admin@minhaescola.com");
  const [adminPassword, setAdminPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await registerTenant({ orgName, adminEmail, adminPassword });
      login(res.token, res.user);
      toast.push({
        tone: "success",
        title: t("workspaceCreated"),
        message: res.user.tenantId,
      });
      nav("/");
    } catch (err: any) {
      const msg = err?.response?.data?.message || t("registerFailed");
      toast.push({ tone: "error", title: t("registerFailed"), message: msg });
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
      <div style={{ width: "100%", maxWidth: 520 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ fontSize: 28, fontWeight: 900 }}>
              {t("registerTitle")}
            </div>
            <div style={{ color: "var(--muted)", marginTop: 6 }}>
              {t("schoolCrmFoundation")}
            </div>
          </div>
          <Badge>PRO</Badge>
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
                  {t("organizationName")}
                </div>
                <Input
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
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
                  {t("email")}
                </div>
                <Input
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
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
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                />
              </div>

              <Button type="submit" disabled={loading}>
                {loading ? t("creating") : t("createWorkspace")}
              </Button>

              <div style={{ fontSize: 12, color: "var(--muted)" }}>
                {t("alreadyHaveOne")}{" "}
                <Link to="/login" style={{ color: "rgba(0,255,163,.92)" }}>
                  {t("signIn")}
                </Link>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
