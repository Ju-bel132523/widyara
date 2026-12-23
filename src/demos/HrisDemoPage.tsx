import { useEffect, useState } from "react";
import { DemoSlug, PageRoute } from "../App";
import { Lang } from "../data/i18n";

interface HrisDemoPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: DemoSlug | null) => void;
}

interface Employee {
  id: number;
  name: string;
  email: string | null;
  position: string;
  division: string;
  employment_status: string;
  join_date: string;
  base_salary: number;
}

interface Attendance {
  id: number;
  employee_id: number;
  date: string;
  status: string;
  check_in: string | null;
  check_out: string | null;
  note: string | null;
}

interface Leave {
  id: number;
  employee_id: number;
  start_date: string;
  end_date: string;
  type: string;
  reason: string | null;
  status: string;
  created_at: string;
}

interface Payroll {
  id: number;
  employee_id: number;
  period: string;
  base_salary: number;
  allowance: number;
  deduction: number;
  net_salary: number;
}

interface Summary {
  totalEmployees: number;
  attendanceByStatus: { status: string; n: number }[];
  pendingLeaves: number;
  date: string;
}

type Tab = "dashboard" | "employees" | "attendance" | "leaves" | "payroll";

const DIVISIONS = ["Operasional", "Layanan", "Teknis", "Keuangan", "Marketing", "SDM"];
const ATT_STATUSES = ["Hadir", "Terlambat", "WFH", "Izin", "Sakit"];
const LEAVE_TYPES = ["Cuti Tahunan", "Cuti Sakit", "Izin Pribadi", "Cuti Melahirkan"];

function formatRp(n: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

function initials(name: string): string {
  return name
    .split(" ")
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function HrisDemoPage({ lang, onNavigate }: HrisDemoPageProps) {
  const [tab, setTab] = useState<Tab>("dashboard");
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [leaves, setLeaves] = useState<Leave[]>([]);
  const [payroll, setPayroll] = useState<Payroll[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(false);
  const [today] = useState(() => new Date().toISOString().slice(0, 10));
  const [period] = useState(() => new Date().toISOString().slice(0, 7));

  // Form states
  const [newEmp, setNewEmp] = useState({
    name: "",
    email: "",
    position: "",
    division: "Operasional",
    employment_status: "Tetap",
    join_date: today,
    base_salary: 5000000,
  });
  const [attForm, setAttForm] = useState({
    employee_id: 0,
    status: "Hadir",
    check_in: "08:00",
    check_out: "17:00",
    note: "",
  });
  const [leaveForm, setLeaveForm] = useState({
    employee_id: 0,
    start_date: today,
    end_date: today,
    type: "Cuti Tahunan",
    reason: "",
  });
  const [payForm, setPayForm] = useState({
    employee_id: 0,
    allowance: 500000,
    deduction: 0,
  });

  const copy = {
    id: {
      back: "← Kembali ke Katalog Demo",
      badge: "Demo HRIS • /demo/hris",
      title: "HRIS — Sistem Manajemen SDM",
      subtitle: "Kelola karyawan, absensi, cuti, dan payroll dalam satu dashboard.",
      nav: {
        dashboard: "Dashboard",
        employees: "Karyawan",
        attendance: "Absensi",
        leaves: "Cuti & Izin",
        payroll: "Payroll",
      },
      summary: {
        total: "Total Karyawan",
        present: "Hadir Hari Ini",
        wfh: "WFH",
        pending: "Cuti Menunggu",
      },
      employees: {
        add: "Tambah Karyawan",
        name: "Nama",
        email: "Email",
        position: "Jabatan",
        division: "Divisi",
        status: "Status",
        join: "Tanggal Masuk",
        salary: "Gaji Pokok",
        save: "Simpan",
        delete: "Hapus",
        empty: "Belum ada karyawan.",
      },
      attendance: {
        title: "Absensi Hari Ini",
        emp: "Karyawan",
        status: "Status",
        in: "Jam Masuk",
        out: "Jam Pulang",
        note: "Catatan",
        save: "Simpan Absensi",
        empty: "Belum ada data absensi hari ini.",
      },
      leaves: {
        title: "Pengajuan Cuti & Izin",
        emp: "Karyawan",
        start: "Mulai",
        end: "Selesai",
        type: "Jenis",
        reason: "Alasan",
        submit: "Ajukan",
        approve: "Setujui",
        reject: "Tolak",
        pending: "Menunggu",
        approved: "Disetujui",
        rejected: "Ditolak",
        empty: "Belum ada pengajuan cuti.",
      },
      payroll: {
        title: "Payroll Bulan Ini",
        emp: "Karyawan",
        allowance: "Tunjangan",
        deduction: "Potongan",
        net: "Gaji Bersih",
        save: "Simpan Payroll",
        empty: "Belum ada data payroll bulan ini.",
      },
    },
    en: {
      back: "← Back to Demo Catalog",
      badge: "HRIS Demo • /demo/hris",
      title: "HRIS — HR Management System",
      subtitle: "Manage employees, attendance, leaves, and payroll in one dashboard.",
      nav: {
        dashboard: "Dashboard",
        employees: "Employees",
        attendance: "Attendance",
        leaves: "Leaves",
        payroll: "Payroll",
      },
      summary: {
        total: "Total Employees",
        present: "Present Today",
        wfh: "WFH",
        pending: "Pending Leaves",
      },
      employees: {
        add: "Add Employee",
        name: "Name",
        email: "Email",
        position: "Position",
        division: "Division",
        status: "Status",
        join: "Join Date",
        salary: "Base Salary",
        save: "Save",
        delete: "Delete",
        empty: "No employees yet.",
      },
      attendance: {
        title: "Today's Attendance",
        emp: "Employee",
        status: "Status",
        in: "Check In",
        out: "Check Out",
        note: "Note",
        save: "Save Attendance",
        empty: "No attendance data today.",
      },
      leaves: {
        title: "Leave Requests",
        emp: "Employee",
        start: "Start",
        end: "End",
        type: "Type",
        reason: "Reason",
        submit: "Submit",
        approve: "Approve",
        reject: "Reject",
        pending: "Pending",
        approved: "Approved",
        rejected: "Rejected",
        empty: "No leave requests yet.",
      },
      payroll: {
        title: "This Month's Payroll",
        emp: "Employee",
        allowance: "Allowance",
        deduction: "Deduction",
        net: "Net Salary",
        save: "Save Payroll",
        empty: "No payroll data this month.",
      },
    },
  }[lang];

  const loadAll = async () => {
    setLoading(true);
    try {
      const [empRes, attRes, leaveRes, payRes, sumRes] = await Promise.all([
        fetch("/api/hris?action=employees"),
        fetch(`/api/hris?action=attendance&date=${today}`),
        fetch("/api/hris?action=leaves"),
        fetch(`/api/hris?action=payroll&period=${period}`),
        fetch("/api/hris?action=summary"),
      ]);

      const empData = await empRes.json();
      const attData = await attRes.json();
      const leaveData = await leaveRes.json();
      const payData = await payRes.json();
      const sumData = await sumRes.json();

      if (empData.success) {
        setEmployees(empData.data);
        if (empData.data.length && attForm.employee_id === 0) {
          setAttForm((f) => ({ ...f, employee_id: empData.data[0].id }));
        }
        if (empData.data.length && leaveForm.employee_id === 0) {
          setLeaveForm((f) => ({ ...f, employee_id: empData.data[0].id }));
        }
        if (empData.data.length && payForm.employee_id === 0) {
          setPayForm((f) => ({ ...f, employee_id: empData.data[0].id }));
        }
      }
      if (attData.success) setAttendance(attData.data);
      if (leaveData.success) setLeaves(leaveData.data);
      if (payData.success) setPayroll(payData.data);
      if (sumData.success) setSummary(sumData.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadAll();
  }, []);

  const createEmployee = async () => {
    if (!newEmp.name || !newEmp.position) return;
    const res = await fetch("/api/hris?action=employee-create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newEmp,
        email: newEmp.email || null,
        base_salary: Number(newEmp.base_salary),
      }),
    });
    if (res.ok) {
      setNewEmp({
        name: "",
        email: "",
        position: "",
        division: "Operasional",
        employment_status: "Tetap",
        join_date: today,
        base_salary: 5000000,
      });
      await loadAll();
    }
  };

  const deleteEmployee = async (id: number) => {
    if (!confirm(lang === "id" ? "Hapus karyawan ini?" : "Delete this employee?")) return;
    await fetch(`/api/hris?action=employee-delete&id=${id}`, { method: "DELETE" });
    await loadAll();
  };

  const saveAttendance = async () => {
    if (!attForm.employee_id) return;
    const res = await fetch("/api/hris?action=attendance-save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        employee_id: attForm.employee_id,
        date: today,
        status: attForm.status,
        check_in: attForm.check_in || null,
        check_out: attForm.check_out || null,
        note: attForm.note || null,
      }),
    });
    if (res.ok) {
      setAttForm({ ...attForm, note: "" });
      await loadAll();
    }
  };

  const submitLeave = async () => {
    if (!leaveForm.employee_id) return;
    const res = await fetch("/api/hris?action=leave-create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        employee_id: leaveForm.employee_id,
        start_date: leaveForm.start_date,
        end_date: leaveForm.end_date,
        type: leaveForm.type,
        reason: leaveForm.reason || null,
      }),
    });
    if (res.ok) {
      setLeaveForm({ ...leaveForm, reason: "" });
      await loadAll();
    }
  };

  const updateLeaveStatus = async (id: number, status: string) => {
    await fetch("/api/hris?action=leave-update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    await loadAll();
  };

  const savePayroll = async () => {
    const emp = employees.find((e) => e.id === payForm.employee_id);
    if (!emp) return;
    const res = await fetch("/api/hris?action=payroll-save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        employee_id: emp.id,
        period,
        base_salary: emp.base_salary,
        allowance: Number(payForm.allowance),
        deduction: Number(payForm.deduction),
      }),
    });
    if (res.ok) await loadAll();
  };

  const navItems: { key: Tab; label: string }[] = [
    { key: "dashboard", label: copy.nav.dashboard },
    { key: "employees", label: copy.nav.employees },
    { key: "attendance", label: copy.nav.attendance },
    { key: "leaves", label: copy.nav.leaves },
    { key: "payroll", label: copy.nav.payroll },
  ];

  const statPresent =
    summary?.attendanceByStatus.find((s) => s.status === "Hadir")?.n ?? 0;
  const statWfh =
    summary?.attendanceByStatus.find((s) => s.status === "WFH")?.n ?? 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate("demo", null)}
          className="min-h-[44px] rounded-sm border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground/90 transition hover:border-foreground"
        >
          {copy.back}
        </button>
        <span className="rounded-sm border border-accent/30 bg-mist-blue px-3.5 py-1 text-xs font-medium text-accent font-mono uppercase">
          {copy.badge}
        </span>
      </div>

      <div className="rounded-lg border border-border bg-card p-5">
        <h1 className="text-2xl font-bold text-foreground">{copy.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{copy.subtitle}</p>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row">
        {/* Sidebar */}
        <aside className="w-full shrink-0 lg:w-56">
          <nav className="flex flex-row flex-wrap gap-1 rounded-lg border border-border bg-card p-2 lg:flex-col">
            {navItems.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`min-h-[44px] rounded-sm px-3 py-2 text-left text-sm font-medium transition ${
                  tab === item.key
                    ? "bg-accent text-white"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <div className="min-w-0 flex-1 space-y-4">
          {loading && (
            <div className="rounded-sm bg-muted px-4 py-2 text-xs text-muted-foreground">
              Memuat data...
            </div>
          )}

          {tab === "dashboard" && (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: copy.summary.total, value: summary?.totalEmployees ?? 0 },
                  { label: copy.summary.present, value: statPresent },
                  { label: copy.summary.wfh, value: statWfh },
                  { label: copy.summary.pending, value: summary?.pendingLeaves ?? 0 },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-lg border border-border bg-card p-4"
                  >
                    <div className="text-xs font-mono uppercase text-muted-foreground">
                      {s.label}
                    </div>
                    <div className="mt-1 text-2xl font-bold text-accent">
                      {s.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-lg border border-border bg-card p-5">
                <h2 className="text-base font-bold text-foreground">
                  {lang === "id" ? "Kehadiran Hari Ini" : "Today's Attendance"}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">{today}</p>
                <div className="mt-3 space-y-1.5">
                  {summary?.attendanceByStatus.length ? (
                    summary.attendanceByStatus.map((s) => (
                      <div
                        key={s.status}
                        className="flex items-center justify-between rounded-sm bg-muted px-3 py-1.5 text-sm"
                      >
                        <span>{s.status}</span>
                        <strong>{s.n}</strong>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      {lang === "id"
                        ? "Belum ada absensi tercatat hari ini."
                        : "No attendance recorded today."}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {tab === "employees" && (
            <div className="space-y-4">
              <div className="rounded-lg border border-border bg-card p-5">
                <h2 className="text-base font-bold text-foreground">
                  {copy.employees.add}
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <input
                    placeholder={copy.employees.name}
                    value={newEmp.name}
                    onChange={(e) => setNewEmp({ ...newEmp, name: e.target.value })}
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                  />
                  <input
                    placeholder={copy.employees.email}
                    value={newEmp.email}
                    onChange={(e) => setNewEmp({ ...newEmp, email: e.target.value })}
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                  />
                  <input
                    placeholder={copy.employees.position}
                    value={newEmp.position}
                    onChange={(e) => setNewEmp({ ...newEmp, position: e.target.value })}
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                  />
                  <select
                    value={newEmp.division}
                    onChange={(e) => setNewEmp({ ...newEmp, division: e.target.value })}
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                  >
                    {DIVISIONS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                  <select
                    value={newEmp.employment_status}
                    onChange={(e) =>
                      setNewEmp({ ...newEmp, employment_status: e.target.value })
                    }
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                  >
                    <option value="Tetap">Tetap</option>
                    <option value="Kontrak">Kontrak</option>
                    <option value="Magang">Magang</option>
                  </select>
                  <input
                    type="date"
                    value={newEmp.join_date}
                    onChange={(e) => setNewEmp({ ...newEmp, join_date: e.target.value })}
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                  />
                  <input
                    type="number"
                    placeholder={copy.employees.salary}
                    value={newEmp.base_salary}
                    onChange={(e) =>
                      setNewEmp({ ...newEmp, base_salary: Number(e.target.value) })
                    }
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="button"
                  onClick={createEmployee}
                  className="mt-3 min-h-[44px] w-full rounded-sm bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:bg-accent/85 sm:w-auto"
                >
                  {copy.employees.save}
                </button>
              </div>

              <div className="rounded-lg border border-border bg-card p-5">
                {employees.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    {copy.employees.empty}
                  </p>
                ) : (
                  <div className="space-y-3">
                    {employees.map((emp) => (
                      <div
                        key={emp.id}
                        className="flex flex-wrap items-center gap-3 rounded-sm border border-border bg-muted/40 p-3"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                          {initials(emp.name)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-foreground">
                            {emp.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {emp.position} • {emp.division} •{" "}
                            {emp.employment_status}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {formatRp(emp.base_salary)} • {emp.join_date}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteEmployee(emp.id)}
                          className="min-h-[40px] rounded-sm border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted"
                        >
                          {copy.employees.delete}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === "attendance" && (
            <div className="space-y-4">
              <div className="rounded-lg border border-border bg-card p-5">
                <h2 className="text-base font-bold text-foreground">
                  {copy.attendance.title} — {today}
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <select
                    value={attForm.employee_id}
                    onChange={(e) =>
                      setAttForm({ ...attForm, employee_id: Number(e.target.value) })
                    }
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                  >
                    {employees.map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {emp.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={attForm.status}
                    onChange={(e) =>
                      setAttForm({ ...attForm, status: e.target.value })
                    }
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                  >
                    {ATT_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <input
                    type="time"
                    value={attForm.check_in}
                    onChange={(e) =>
                      setAttForm({ ...attForm, check_in: e.target.value })
                    }
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                  />
                  <input
                    type="time"
                    value={attForm.check_out}
                    onChange={(e) =>
                      setAttForm({ ...attForm, check_out: e.target.value })
                    }
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                  />
                  <input
                    placeholder={copy.attendance.note}
                    value={attForm.note}
                    onChange={(e) => setAttForm({ ...attForm, note: e.target.value })}
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm sm:col-span-2"
                  />
                </div>
                <button
                  type="button"
                  onClick={saveAttendance}
                  className="mt-3 min-h-[44px] rounded-sm bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:bg-accent/85"
                >
                  {copy.attendance.save}
                </button>
              </div>

              <div className="rounded-lg border border-border bg-card p-5">
                {attendance.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    {copy.attendance.empty}
                  </p>
                ) : (
                  <div className="space-y-2">
                    {attendance.map((a) => {
                      const emp = employees.find((e) => e.id === a.employee_id);
                      return (
                        <div
                          key={a.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-sm bg-muted/40 px-3 py-2 text-sm"
                        >
                          <span className="font-medium">
                            {emp?.name ?? `#${a.employee_id}`}
                          </span>
                          <span className="rounded-sm bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                            {a.status}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {a.check_in ?? "-"} — {a.check_out ?? "-"}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === "leaves" && (
            <div className="space-y-4">
              <div className="rounded-lg border border-border bg-card p-5">
                <h2 className="text-base font-bold text-foreground">
                  {copy.leaves.title}
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <select
                    value={leaveForm.employee_id}
                    onChange={(e) =>
                      setLeaveForm({
                        ...leaveForm,
                        employee_id: Number(e.target.value),
                      })
                    }
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                  >
                    {employees.map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {emp.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={leaveForm.type}
                    onChange={(e) =>
                      setLeaveForm({ ...leaveForm, type: e.target.value })
                    }
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                  >
                    {LEAVE_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <input
                    type="date"
                    value={leaveForm.start_date}
                    onChange={(e) =>
                      setLeaveForm({ ...leaveForm, start_date: e.target.value })
                    }
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                  />
                  <input
                    type="date"
                    value={leaveForm.end_date}
                    onChange={(e) =>
                      setLeaveForm({ ...leaveForm, end_date: e.target.value })
                    }
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                  />
                  <input
                    placeholder={copy.leaves.reason}
                    value={leaveForm.reason}
                    onChange={(e) =>
                      setLeaveForm({ ...leaveForm, reason: e.target.value })
                    }
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm sm:col-span-2"
                  />
                </div>
                <button
                  type="button"
                  onClick={submitLeave}
                  className="mt-3 min-h-[44px] rounded-sm bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:bg-accent/85"
                >
                  {copy.leaves.submit}
                </button>
              </div>

              <div className="rounded-lg border border-border bg-card p-5">
                {leaves.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    {copy.leaves.empty}
                  </p>
                ) : (
                  <div className="space-y-3">
                    {leaves.map((l) => {
                      const emp = employees.find((e) => e.id === l.employee_id);
                      return (
                        <div
                          key={l.id}
                          className="rounded-sm border border-border bg-muted/40 p-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-sm font-bold">
                              {emp?.name ?? `#${l.employee_id}`}
                            </span>
                            <span
                              className={`rounded-sm px-2 py-0.5 text-xs font-medium ${
                                l.status === "Disetujui"
                                  ? "bg-green-100 text-green-800"
                                  : l.status === "Ditolak"
                                    ? "bg-red-100 text-red-800"
                                    : "bg-yellow-100 text-yellow-800"
                              }`}
                            >
                              {l.status}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {l.type} • {l.start_date} s/d {l.end_date}
                          </p>
                          {l.reason && (
                            <p className="mt-1 text-xs text-muted-foreground">
                              {l.reason}
                            </p>
                          )}
                          {l.status === "Menunggu" && (
                            <div className="mt-2 flex gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  updateLeaveStatus(l.id, "Disetujui")
                                }
                                className="min-h-[40px] rounded-sm bg-accent px-3 py-1.5 text-xs font-medium text-white"
                              >
                                {copy.leaves.approve}
                              </button>
                              <button
                                type="button"
                                onClick={() => updateLeaveStatus(l.id, "Ditolak")}
                                className="min-h-[40px] rounded-sm border border-border px-3 py-1.5 text-xs font-medium"
                              >
                                {copy.leaves.reject}
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === "payroll" && (
            <div className="space-y-4">
              <div className="rounded-lg border border-border bg-card p-5">
                <h2 className="text-base font-bold text-foreground">
                  {copy.payroll.title} — {period}
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  <select
                    value={payForm.employee_id}
                    onChange={(e) =>
                      setPayForm({
                        ...payForm,
                        employee_id: Number(e.target.value),
                      })
                    }
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                  >
                    {employees.map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {emp.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    placeholder={copy.payroll.allowance}
                    value={payForm.allowance}
                    onChange={(e) =>
                      setPayForm({ ...payForm, allowance: Number(e.target.value) })
                    }
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                  />
                  <input
                    type="number"
                    placeholder={copy.payroll.deduction}
                    value={payForm.deduction}
                    onChange={(e) =>
                      setPayForm({ ...payForm, deduction: Number(e.target.value) })
                    }
                    className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="button"
                  onClick={savePayroll}
                  className="mt-3 min-h-[44px] rounded-sm bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:bg-accent/85"
                >
                  {copy.payroll.save}
                </button>
              </div>

              <div className="rounded-lg border border-border bg-card p-5">
                {payroll.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    {copy.payroll.empty}
                  </p>
                ) : (
                  <div className="space-y-2">
                    {payroll.map((p) => {
                      const emp = employees.find((e) => e.id === p.employee_id);
                      return (
                        <div
                          key={p.id}
                          className="grid grid-cols-2 gap-2 rounded-sm bg-muted/40 px-3 py-2 text-sm sm:grid-cols-4"
                        >
                          <span className="font-medium">
                            {emp?.name ?? `#${p.employee_id}`}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {copy.payroll.allowance}: {formatRp(p.allowance)}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {copy.payroll.deduction}: {formatRp(p.deduction)}
                          </span>
                          <span className="text-sm font-bold text-accent">
                            {formatRp(p.net_salary)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}