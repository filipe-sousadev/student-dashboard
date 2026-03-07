import { Card, Badge } from "../components/ui";
import { Topbar } from "../components/Topbar";
import { useLanguage } from "../i18n/LanguageContext";

export default function AnalyticsPage() {
  const { t } = useLanguage();

  return (
    <div style={{ maxWidth: 1180, margin: "0 auto" }}>
      <Topbar title={t("analytics")} subtitle={t("overview")} />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 14,
        }}
      >
        {["MRR", "Churn", "Activation"].map((k) => (
          <Card key={k} glow>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ fontWeight: 900, fontSize: 18 }}>{k}</div>
                <div
                  style={{ fontSize: 12, color: "var(--muted)", marginTop: 6 }}
                >
                  {t("comingSoon")}
                </div>
              </div>
              <Badge tone="muted">{t("beta")}</Badge>
            </div>
            <div style={{ marginTop: 16, fontSize: 34, fontWeight: 900 }}>
              —
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
