import { Card, Badge, Button } from "../components/ui";
import { Topbar } from "../components/Topbar";
import { useLanguage } from "../i18n/LanguageContext";

export default function SettingsPage() {
  const { t } = useLanguage();

  return (
    <div style={{ maxWidth: 1180, margin: "0 auto" }}>
      <Topbar title={t("settings")} subtitle={t("workspaceSettings")} />
      <div
        style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 14 }}
      >
        <Card glow>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontWeight: 900, fontSize: 18 }}>
                {t("branding")}
              </div>
              <div
                style={{ fontSize: 12, color: "var(--muted)", marginTop: 6 }}
              >
                Cryptix-like neon theme
              </div>
            </div>
            <Badge>Neon</Badge>
          </div>
          <div
            style={{ marginTop: 14, color: "var(--muted)", lineHeight: 1.6 }}
          >
            Current build already includes admin panel, user roles and workspace
            user management.
          </div>
        </Card>

        <Card>
          <div style={{ fontWeight: 900, fontSize: 18 }}>{t("dangerZone")}</div>
          <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 6 }}>
            Demo buttons only
          </div>
          <div style={{ marginTop: 14 }}>
            <Button variant="danger" onClick={() => alert("Demo only")}>
              {t("deleteWorkspace")}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
