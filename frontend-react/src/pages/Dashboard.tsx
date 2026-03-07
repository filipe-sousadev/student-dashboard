import { useEffect, useMemo, useState } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from "recharts";
import { Badge, Button, Card } from "../components/ui";
import { listStudents, Student } from "../services/students";
import { listCustomers, Customer } from "../services/customers";
import { Topbar } from "../components/Topbar";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

function KPI({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div>
      <div style={{ color: "var(--muted)", fontSize: 12 }}>{label}</div>
      <div style={{ fontSize: 26, fontWeight: 900, marginTop: 10 }}>
        {value}
      </div>
      <div
        style={{
          height: 1,
          background: "rgba(255,255,255,.06)",
          marginTop: 14,
        }}
      />
      <div
        style={{
          marginTop: 12,
          fontSize: 12,
          color: hint ? "rgba(0,255,163,.88)" : "var(--muted)",
        }}
      >
        {hint || "updated"}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const nav = useNavigate();
  const { t } = useLanguage();
  const [students, setStudents] = useState<Student[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);

  useEffect(() => {
    listStudents()
      .then(setStudents)
      .catch(() => setStudents([]));
    listCustomers()
      .then(setCustomers)
      .catch(() => setCustomers([]));
  }, []);

  const activeStudents = useMemo(
    () => students.filter((s) => s.status === "ACTIVE").length,
    [students],
  );

  const chartData = useMemo(() => {
    const base = Math.max(2, students.length);
    return Array.from({ length: 12 }).map((_, i) => ({
      m: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ][i],
      students: Math.max(0, Math.round(base * (0.6 + i * 0.08))),
    }));
  }, [students.length]);

  return (
    <div style={{ maxWidth: 1180, margin: "0 auto" }}>
      <Topbar title={t("dashboard")} subtitle={t("overview")} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 14,
        }}
      >
        <Card glow>
          <KPI
            label={t("studentsCount")}
            value={String(students.length)}
            hint={t("tenantScoped")}
          />
        </Card>
        <Card>
          <KPI
            label={t("activeStudents")}
            value={String(activeStudents)}
            hint={t("status")}
          />
        </Card>
        <Card>
          <KPI
            label={t("customersCount")}
            value={String(customers.length)}
            hint={t("moduleCrm")}
          />
        </Card>
        <Card>
          <KPI label={t("plan")} value="PRO" hint={t("workspace")} />
        </Card>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.6fr 1fr",
          gap: 14,
          marginTop: 14,
        }}
      >
        <Card>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontWeight: 900 }}>{t("studentGrowth")}</div>
              <div
                style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}
              >
                {t("demoTrendLiveTotals")}
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Badge tone="muted">Last 12 months</Badge>
              <Button variant="ghost" onClick={() => nav("/students")}>
                {t("openStudents")}
              </Button>
            </div>
          </div>

          <div style={{ height: 240, marginTop: 10 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <XAxis
                  dataKey="m"
                  tick={{ fill: "rgba(255,255,255,.55)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "rgba(15,18,24,.95)",
                    border: "1px solid rgba(255,255,255,.10)",
                    borderRadius: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="students"
                  stroke="rgba(0,255,163,.85)"
                  fill="rgba(0,255,163,.16)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontWeight: 900 }}>{t("recentCustomers")}</div>
              <div
                style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}
              >
                {t("crmQuickView")}
              </div>
            </div>
            <Badge tone="muted">{customers.length}</Badge>
          </div>

          <div style={{ marginTop: 12, display: "grid", gap: 10 }}>
            {customers.slice(0, 5).map((c) => (
              <div
                key={c.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 10,
                  padding: "10px 12px",
                  borderRadius: 16,
                  border: "1px solid rgba(255,255,255,.06)",
                  background: "rgba(255,255,255,.02)",
                }}
              >
                <div>
                  <div style={{ fontWeight: 800 }}>{c.name}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>
                    {c.company || "—"}
                  </div>
                </div>
                <Badge tone={c.status === "ACTIVE" ? "accent" : "muted"}>
                  {c.status}
                </Badge>
              </div>
            ))}
            {customers.length === 0 && (
              <div style={{ fontSize: 12, color: "var(--muted)" }}>
                {t("noCustomersFound")}
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
