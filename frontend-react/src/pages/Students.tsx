import { useEffect, useMemo, useState } from "react";
import { Card, Button, Input, Select, Badge } from "../components/ui";
import { Topbar } from "../components/Topbar";
import {
  createStudent,
  deleteStudent,
  listStudents,
  Student,
  StudentStatus,
  updateStudent,
} from "../services/students";
import { useToast } from "../components/toast";
import { useLanguage } from "../i18n/LanguageContext";

const empty = {
  name: "",
  email: "",
  course: "",
  status: "ACTIVE" as StudentStatus,
};

export default function StudentsPage() {
  const toast = useToast();
  const { t } = useLanguage();
  const [items, setItems] = useState<Student[]>([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ ...empty });
  const [editing, setEditing] = useState<Student | null>(null);
  const [loading, setLoading] = useState(false);

  async function refresh() {
    const data = await listStudents();
    setItems(data);
  }

  useEffect(() => {
    refresh().catch(() =>
      toast.push({ tone: "error", title: t("failedToLoadStudents") }),
    );
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter((s) =>
      [s.name, s.email, s.course, s.status].some((v) =>
        String(v).toLowerCase().includes(q),
      ),
    );
  }, [items, search]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (editing) {
        await updateStudent(editing.id, {
          name: form.name,
          course: form.course,
          status: form.status,
        });
        toast.push({ tone: "success", title: t("studentUpdated") });
      } else {
        await createStudent(form);
        toast.push({ tone: "success", title: t("studentCreated") });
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

  function startEdit(s: Student) {
    setEditing(s);
    setForm({
      name: s.name,
      email: s.email,
      course: s.course,
      status: s.status,
    });
  }

  async function remove(s: Student) {
    if (!confirm(`${t("deleteConfirm")} ${s.name}?`)) return;
    try {
      await deleteStudent(s.id);
      toast.push({ tone: "success", title: t("studentRemoved") });
      await refresh();
    } catch {
      toast.push({ tone: "error", title: t("actionFailed") });
    }
  }

  return (
    <div style={{ maxWidth: 1180, margin: "0 auto" }}>
      <Topbar
        title={t("students")}
        subtitle={t("searchStudents")}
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
                {editing ? t("editStudent") : t("newStudent")}
              </div>
              <div
                style={{ fontSize: 12, color: "var(--muted)", marginTop: 6 }}
              >
                {editing ? `${t("id")}: ${editing.id}` : t("createStudent")}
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
                  {t("course")}
                </div>
                <Input
                  value={form.course}
                  onChange={(e) =>
                    setForm((v) => ({ ...v, course: e.target.value }))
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
                      status: e.target.value as StudentStatus,
                    }))
                  }
                >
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
                {t("studentsList")}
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
            {filtered.map((s) => (
              <div
                key={s.id}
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
                    <div style={{ fontWeight: 900 }}>{s.name}</div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "var(--muted)",
                        marginTop: 4,
                      }}
                    >
                      {s.email} • {s.course}
                    </div>
                  </div>
                  <div
                    style={{ display: "flex", gap: 8, alignItems: "center" }}
                  >
                    <Badge tone={s.status === "ACTIVE" ? "accent" : "muted"}>
                      {s.status}
                    </Badge>
                    <Button variant="ghost" onClick={() => startEdit(s)}>
                      {t("edit")}
                    </Button>
                    <Button variant="danger" onClick={() => remove(s)}>
                      {t("delete")}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div style={{ fontSize: 12, color: "var(--muted)" }}>
                {t("noStudentsFound")}
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
