import { useEffect, useMemo, useState } from "react";
import { Card, Button, Input, Select, Badge } from "../components/ui";
import { Topbar } from "../components/Topbar";
import {
  createCustomer,
  deleteCustomer,
  listCustomers,
  Customer,
  CustomerStatus,
  updateCustomer,
} from "../services/customers";
import { useToast } from "../components/toast";
import { useLanguage } from "../i18n/LanguageContext";

const empty = {
  name: "",
  email: "",
  company: "",
  status: "LEAD" as CustomerStatus,
};

export default function CustomersPage() {
  const toast = useToast();
  const { t } = useLanguage();
  const [items, setItems] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ ...empty });
  const [editing, setEditing] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(false);

  async function refresh() {
    const data = await listCustomers();
    setItems(data);
  }

  useEffect(() => {
    refresh().catch(() =>
      toast.push({ tone: "error", title: t("failedToLoadCustomers") }),
    );
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter((c) =>
      [c.name, c.email, c.company || "", c.status].some((v) =>
        String(v).toLowerCase().includes(q),
      ),
    );
  }, [items, search]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (editing) {
        await updateCustomer(editing.id, {
          name: form.name,
          company: form.company,
          status: form.status,
        });
        toast.push({ tone: "success", title: t("customerUpdated") });
      } else {
        await createCustomer({
          name: form.name,
          email: form.email,
          company: form.company,
          status: form.status,
        });
        toast.push({ tone: "success", title: t("customerCreated") });
      }
      setForm({ ...empty });
      setEditing(null);
      await refresh();
    } catch (err: any) {
      const msg = err?.response?.data?.message || t("actionFailed");
      toast.push({ tone: "error", title: t("error"), message: msg });
    } finally {
      setLoading(false);
    }
  }

  function startEdit(c: Customer) {
    setEditing(c);
    setForm({
      name: c.name,
      email: c.email,
      company: c.company || "",
      status: c.status,
    });
  }

  async function remove(c: Customer) {
    if (!confirm(`${t("deleteConfirm")} ${c.name}?`)) return;
    try {
      await deleteCustomer(c.id);
      toast.push({ tone: "success", title: t("customerRemoved") });
      await refresh();
    } catch {
      toast.push({ tone: "error", title: t("actionFailed") });
    }
  }

  return (
    <div style={{ maxWidth: 1180, margin: "0 auto" }}>
      <Topbar
        title={t("customers")}
        subtitle={t("searchCustomers")}
        search={search}
        onSearch={setSearch}
      />

      <div
        style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 14 }}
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
                {editing ? t("editCustomer") : t("newCustomer")}
              </div>
              <div
                style={{ fontSize: 12, color: "var(--muted)", marginTop: 6 }}
              >
                {editing ? `${t("id")}: ${editing.id}` : t("createCustomer")}
              </div>
            </div>
            {editing && (
              <Button
                variant="ghost"
                onClick={() => {
                  setEditing(null);
                  setForm({ ...empty });
                }}
              >
                {t("cancel")}
              </Button>
            )}
          </div>

          <form
            onSubmit={submit}
            style={{ display: "grid", gap: 12, marginTop: 12 }}
          >
            <div>
              <div
                style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6 }}
              >
                {t("name")}
              </div>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((v) => ({ ...v, name: e.target.value }))
                }
              />
            </div>
            <div>
              <div
                style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6 }}
              >
                {t("email")}
              </div>
              <Input
                value={form.email}
                disabled={!!editing}
                onChange={(e) =>
                  setForm((v) => ({ ...v, email: e.target.value }))
                }
              />
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 0.8fr",
                gap: 12,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 12,
                    color: "var(--muted)",
                    marginBottom: 6,
                  }}
                >
                  {t("company")}
                </div>
                <Input
                  value={form.company}
                  onChange={(e) =>
                    setForm((v) => ({ ...v, company: e.target.value }))
                  }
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
                  {t("status")}
                </div>
                <Select
                  value={form.status}
                  onChange={(e) =>
                    setForm((v) => ({
                      ...v,
                      status: e.target.value as CustomerStatus,
                    }))
                  }
                >
                  <option value="LEAD">LEAD</option>
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="INACTIVE">INACTIVE</option>
                </Select>
              </div>
            </div>

            <Button type="submit" disabled={loading}>
              {loading ? t("saving") : editing ? t("saveChanges") : t("create")}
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
                {t("customersList")}
              </div>
              <div
                style={{ fontSize: 12, color: "var(--muted)", marginTop: 6 }}
              >
                {filtered.length} {t("results")}
              </div>
            </div>
            <Badge tone="muted">{t("tenantScoped")}</Badge>
          </div>

          <div style={{ marginTop: 12, display: "grid", gap: 10 }}>
            {filtered.map((c) => (
              <div
                key={c.id}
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
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 900 }}>{c.name}</div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "var(--muted)",
                        marginTop: 4,
                      }}
                    >
                      {c.email} • {c.company || "—"}
                    </div>
                  </div>
                  <div
                    style={{ display: "flex", gap: 8, alignItems: "center" }}
                  >
                    <Badge tone={c.status === "ACTIVE" ? "accent" : "muted"}>
                      {c.status}
                    </Badge>
                    <Button variant="ghost" onClick={() => startEdit(c)}>
                      {t("edit")}
                    </Button>
                    <Button variant="danger" onClick={() => remove(c)}>
                      {t("delete")}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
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
