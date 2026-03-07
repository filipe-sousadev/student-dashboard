import { useEffect, useMemo, useState } from "react";
import { Topbar } from "../components/Topbar";
import { Badge, Button, Card, Input, Select } from "../components/ui";
import {
  createAdminUser,
  deleteAdminUser,
  listAdminUsers,
  updateAdminUserRole,
  type AdminUser,
  type Role,
} from "../services/adminUsers";
import { useToast } from "../components/toast";
import { getUser } from "../state/authStore";
import { useLanguage } from "../i18n/LanguageContext";

const empty = { email: "", password: "", role: "USER" as Role };

export default function AdminPage() {
  const toast = useToast();
  const currentUser = getUser();
  const { t } = useLanguage();

  const [items, setItems] = useState<AdminUser[]>([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ ...empty });
  const [loading, setLoading] = useState(false);

  async function refresh() {
    const data = await listAdminUsers();
    setItems(data);
  }

  useEffect(() => {
    refresh().catch(() =>
      toast.push({ tone: "error", title: t("failedToLoadUsers") }),
    );
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter((u) =>
      [u.email, u.role, u.tenantId].some((v) =>
        String(v).toLowerCase().includes(q),
      ),
    );
  }, [items, search]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await createAdminUser(form);
      setForm({ ...empty });
      toast.push({ tone: "success", title: t("userCreated") });
      await refresh();
    } catch (err: any) {
      const msg = err?.response?.data?.message || t("actionFailed");
      toast.push({ tone: "error", title: t("error"), message: msg });
    } finally {
      setLoading(false);
    }
  }

  async function changeRole(u: AdminUser, role: Role) {
    try {
      await updateAdminUserRole(u.id, role);
      toast.push({ tone: "success", title: t("roleUpdated") });
      await refresh();
    } catch (err: any) {
      const msg = err?.response?.data?.message || t("actionFailed");
      toast.push({ tone: "error", title: t("error"), message: msg });
    }
  }

  async function remove(u: AdminUser) {
    if (!confirm(`${t("deleteConfirm")} ${u.email}?`)) return;
    try {
      await deleteAdminUser(u.id);
      toast.push({ tone: "success", title: t("userRemoved") });
      await refresh();
    } catch (err: any) {
      const msg = err?.response?.data?.message || t("actionFailed");
      toast.push({ tone: "error", title: t("error"), message: msg });
    }
  }

  return (
    <div style={{ maxWidth: 1180, margin: "0 auto" }}>
      <Topbar
        title={t("adminPanel")}
        subtitle={t("realWorkspaceAdmin")}
        search={search}
        onSearch={setSearch}
      />

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 14 }}
      >
        <Card glow>
          <div style={{ fontWeight: 900, fontSize: 18 }}>
            {t("createWorkspaceUser")}
          </div>
          <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 6 }}>
            {t("onlyAdminsCanCreateUsers")}
          </div>

          <form
            onSubmit={submit}
            style={{ display: "grid", gap: 12, marginTop: 12 }}
          >
            <div>
              <div
                style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6 }}
              >
                {t("email")}
              </div>
              <Input
                value={form.email}
                onChange={(e) =>
                  setForm((v) => ({ ...v, email: e.target.value }))
                }
              />
            </div>

            <div>
              <div
                style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6 }}
              >
                {t("password")}
              </div>
              <Input
                type="password"
                value={form.password}
                onChange={(e) =>
                  setForm((v) => ({ ...v, password: e.target.value }))
                }
              />
            </div>

            <div>
              <div
                style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6 }}
              >
                {t("role")}
              </div>
              <Select
                value={form.role}
                onChange={(e) =>
                  setForm((v) => ({ ...v, role: e.target.value as Role }))
                }
              >
                <option value="USER">USER</option>
                <option value="MANAGER">MANAGER</option>
                <option value="ADMIN">ADMIN</option>
              </Select>
            </div>

            <Button type="submit" disabled={loading}>
              {loading ? t("creating") : t("createUser")}
            </Button>
          </form>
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
              <div style={{ fontWeight: 900, fontSize: 18 }}>
                {t("workspaceUsers")}
              </div>
              <div
                style={{ fontSize: 12, color: "var(--muted)", marginTop: 6 }}
              >
                {filtered.length} {t("workspaceUsersCount")}
              </div>
            </div>
            <Badge>ADMIN</Badge>
          </div>

          <div style={{ marginTop: 12, display: "grid", gap: 10 }}>
            {filtered.map((u) => (
              <div
                key={u.id}
                style={{
                  padding: "10px 12px",
                  borderRadius: 16,
                  border: "1px solid rgba(255,255,255,.06)",
                  background: "rgba(255,255,255,.02)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 10,
                    alignItems: "center",
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 900 }}>{u.email}</div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "var(--muted)",
                        marginTop: 4,
                      }}
                    >
                      {u.tenantId}
                    </div>
                  </div>

                  <div
                    style={{ display: "flex", gap: 8, alignItems: "center" }}
                  >
                    <Select
                      value={u.role}
                      onChange={(e) => changeRole(u, e.target.value as Role)}
                      style={{ width: 130 }}
                    >
                      <option value="USER">USER</option>
                      <option value="MANAGER">MANAGER</option>
                      <option value="ADMIN">ADMIN</option>
                    </Select>

                    {currentUser?.id !== u.id ? (
                      <Button variant="danger" onClick={() => remove(u)}>
                        {t("delete")}
                      </Button>
                    ) : (
                      <Badge tone="muted">{t("you")}</Badge>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {filtered.length === 0 && (
              <div style={{ fontSize: 12, color: "var(--muted)" }}>
                {t("noUsersFound")}
              </div>
            )}
          </div>
        </Card>
      </div>

      <div style={{ marginTop: 14 }}>
        <Card>
          <div style={{ fontWeight: 900, fontSize: 18 }}>
            {t("permissions")}
          </div>
          <div
            style={{
              fontSize: 12,
              color: "var(--muted)",
              marginTop: 8,
              lineHeight: 1.7,
            }}
          >
            <div>
              <b style={{ color: "var(--text)" }}>ADMIN</b>: {t("adminPanel")},{" "}
              {t("workspaceUsers")}, roles, {t("delete")}, {t("allModules")}.
            </div>
            <div>
              <b style={{ color: "var(--text)" }}>MANAGER</b>:{" "}
              {t("productModulesOnly")}.
            </div>
            <div>
              <b style={{ color: "var(--text)" }}>USER</b>:{" "}
              {t("productModulesOnly")}.
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
