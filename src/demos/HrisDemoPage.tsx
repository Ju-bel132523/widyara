import { useEffect, useMemo, useState } from "react";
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
      greeting: "Selamat siang, HR Admin",
      greetingSub: "Ini yang perlu ditindaklanjuti untuk tim Anda hari ini.",
      navGroups: [
        { title: "KERJA", items: ["Beranda", "Kotak Persetujuan", "Pengajuan Saya"] },
        { title: "KARYAWAN & WAKTU", items: ["Karyawan", "Jadwal & Absensi", "Cuti & Pengajuan"] },
        { title: "KEUANGAN", items: ["Payroll", "Dana & Klaim", "Laporan"] },
      ],
      statPending: "Persetujuan tertunda",
      statPendingSub: "cuti menunggu",
      statPresent: "Hadir hari ini",
      statPresentSub: "dari total karyawan",
      statWfh: "WFH / remote",
      statWfhSub: "bekerja dari rumah",
      statLeaves: "Cuti & izin",
      statLeavesSub: "tercatat hari ini",
      actionTitle: "Perlu tindakan Anda",
      actionEmpty: "Tidak ada yang menunggu persetujuan.",
      attendanceTitle: "Kehadiran hari ini",
      attendancePresent: "Present",
      attendanceLeave: "On leave (Cuti / Izin)",
      attendanceLate: "Late / incomplete clock",
      attendanceWfh: "WFA / remote",
      approve: "Setujui",
      review: "Tinjau",
      searchPlaceholder: "Cari menu...",
      profileName: "HR Admin",
      profileRole: "Administrator",
    },
    en: {
      back: "← Back to Demo Catalog",
      badge: "HRIS Demo • /demo/hris",
      greeting: "Good afternoon, HR Admin",
      greetingSub: "Here's what needs your attention for the team today.",
      navGroups: [
        { title: "WORK", items: ["Home", "Approval Inbox", "My Requests"] },
        { title: "PEOPLE & TIME", items: ["Employees", "Schedule & Attendance", "Leaves & Requests"] },
        { title: "FINANCE", items: ["Payroll", "Funds & Claims", "Reports"] },
      ],
      statPending: "Pending approvals",
      statPendingSub: "leaves waiting",
      statPresent: "Present today",
      statPresentSub: "out of total employees",
      statWfh: "WFH / remote",
      statWfhSub: "working from home",
      statLeaves: "Leaves & permits",
      statLeavesSub: "recorded today",
      actionTitle: "Needs your action",
      actionEmpty: "Nothing waiting for approval.",
      attendanceTitle: "Today's attendance",
      attendancePresent: "Present",
      attendanceLeave: "On leave (Leave / Permit)",
      attendanceLate: "Late / incomplete clock",
      attendanceWfh: "WFA / remote",
      approve: "Approve",
      review: "Review",
      searchPlaceholder: "Search menu...",
      profileName: "HR Admin",
      profileRole: "Administrator",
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

  const statPresent =
    summary?.attendanceByStatus.find((s) => s.status === "Hadir")?.n ?? 0;
  const statWfh =
    summary?.attendanceByStatus.find((s) => s.status === "WFH")?.n ?? 0;
  const statLeave =
    (summary?.attendanceByStatus.find((s) => s.status === "Izin")?.n ?? 0) +
    (summary?.attendanceByStatus.find((s) => s.status === "Sakit")?.n ?? 0);
  const statLate =
    summary?.attendanceByStatus.find((s) => s.status === "Terlambat")?.n ?? 0;

  const totalEmp = summary?.totalEmployees ?? employees.length;
  const presentPct = totalEmp > 0 ? Math.round((statPresent / totalEmp) * 100) : 0;

  const pendingLeaves = leaves.filter((l) => l.status === "Menunggu");

  const donutRadius = 44;
  const donutCirc = 2 * Math.PI * donutRadius;
  const donutOffset = donutCirc - (presentPct / 100) * donutCirc;

  const sidebarGroups = copy.navGroups;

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

      <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
        {/* Topbar */}
        <div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            <span className="text-sm font-bold text-foreground">
              Widyara Digital Solusindo
            </span>
            <span className="hidden text-xs text-muted-foreground sm:inline">
              • Demo HRIS
            </span>
          </div>
          <div className="ml-auto hidden max-w-xs flex-1 items-center gap-2 rounded-md border border-border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground md:flex">
            <span>🔍</span>
            <span className="truncate">{copy.searchPlaceholder}</span>
            <kbd className="ml-auto rounded border border-border bg-white px-1.5 py-0.5 font-mono text-[10px]">
              Ctrl K
            </kbd>
          </div>
          <div className="flex items-center gap-2 rounded-md border border-border px-2.5 py-1.5 text-xs">
            <span>{lang === "id" ? "🇮🇩 Indonesia" : "🇬🇧 English"}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">
              AY
            </span>
            <div className="hidden leading-tight sm:block">
              <div className="text-xs font-semibold text-foreground">
                {copy.profileName}
              </div>
              <div className="text-[10px] text-muted-foreground">
                {copy.profileRole}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row">
          {/* Sidebar */}
          <aside className="w-full shrink-0 border-b border-border bg-muted/20 p-3 lg:w-60 lg:border-b-0 lg:border-r">
            <div className="mb-4 px-2">
              <div className="text-lg font-extrabold tracking-tight text-accent">
                Widyara<span className="text-foreground">HRIS</span>
              </div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                Member Portal
              </div>
            </div>

            <div className="space-y-4">
              {sidebarGroups.map((group) => (
                <div key={group.title}>
                  <div className="mb-1.5 px-2 text-[10px] font-semibold tracking-wider text-muted-foreground">
                    {group.title}
                  </div>
                  <div className="space-y-0.5">
                    {group.items.map((item) => {
                      const isActive =
                        (item === "Beranda" || item === "Home") &&
                        tab === "dashboard";
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => {
                            if (item === "Beranda" || item === "Home")
                              setTab("dashboard");
                            if (item === "Karyawan" || item === "Employees")
                              setTab("employees");
                            if (
                              item === "Jadwal & Absensi" ||
                              item === "Schedule & Attendance"
                            )
                              setTab("attendance");
                            if (
                              item === "Cuti & Pengajuan" ||
                              item === "Leaves & Requests"
                            )
                              setTab("leaves");
                            if (item === "Payroll") setTab("payroll");
                          }}
                          className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-xs font-medium transition ${
                            isActive
                              ? "bg-accent/10 text-accent"
                              : "text-foreground hover:bg-muted"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isActive ? "bg-accent" : "bg-transparent"
                            }`}
                          />
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* Main */}
          <main className="min-w-0 flex-1 space-y-4 p-4 sm:p-6">
            {loading && (
              <div className="rounded-sm bg-muted px-4 py-2 text-xs text-muted-foreground">
                Memuat data...
              </div>
            )}

            {/* Hero banner */}
            {tab === "dashboard" && (
              <>
                <div className="rounded-xl bg-gradient-to-r from-accent via-blue-600 to-teal-600 p-6 text-white">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h1 className="text-2xl font-bold">{copy.greeting}</h1>
                      <p className="mt-1 text-sm text-white/80">
                        {copy.greetingSub}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-white/30 bg-white/10 px-3 py-1.5 text-xs">
                        📅 {today}
                      </span>
                      <button
                        type="button"
                        onClick={() => setTab("leaves")}
                        className="rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-accent hover:bg-white/90"
                      >
                        Buka Kotak Persetujuan
                      </button>
                    </div>
                  </div>
                </div>

                {/* Stat cards */}
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  <div className="rounded-xl border border-border bg-white p-4 shadow-sm">
                    <div className="text-xs font-medium text-muted-foreground">
                      {copy.statPending}
                    </div>
                    <div className="mt-1 text-2xl font-bold text-accent">
                      {pendingLeaves.length}
                    </div>
                    <div className="mt-1 text-[11px] text-muted-foreground">
                      {copy.statPendingSub}
                    </div>
                    <div className="mt-2 h-1 w-full rounded-full bg-muted">
                      <div className="h-1 w-1/3 rounded-full bg-accent" />
                    </div>
                  </div>

                  <div className="rounded-xl border border-border bg-white p-4 shadow-sm">
                    <div className="text-xs font-medium text-muted-foreground">
                      {copy.statPresent}
                    </div>
                    <div className="mt-1 text-2xl font-bold text-blue-600">
                      {statPresent}
                    </div>
                    <div className="mt-1 text-[11px] text-muted-foreground">
                      {copy.statPresentSub}
                    </div>
                    <div className="mt-2 h-1 w-full rounded-full bg-muted">
                      <div className="h-1 w-1/2 rounded-full bg-blue-500" />
                    </div>
                  </div>

                  <div className="rounded-xl border border-border bg-white p-4 shadow-sm">
                    <div className="text-xs font-medium text-muted-foreground">
                      {copy.statWfh}
                    </div>
                    <div className="mt-1 text-2xl font-bold text-emerald-600">
                      {statWfh}
                    </div>
                    <div className="mt-1 text-[11px] text-muted-foreground">
                      {copy.statWfhSub}
                    </div>
                    <div className="mt-2 h-1 w-full rounded-full bg-muted">
                      <div className="h-1 w-1/4 rounded-full bg-emerald-500" />
                    </div>
                  </div>

                  <div className="rounded-xl border border-border bg-white p-4 shadow-sm">
                    <div className="text-xs font-medium text-muted-foreground">
                      {copy.statLeaves}
                    </div>
                    <div className="mt-1 text-2xl font-bold text-orange-500">
                      {statLeave + statLate}
                    </div>
                    <div className="mt-1 text-[11px] text-muted-foreground">
                      {copy.statLeavesSub}
                    </div>
                    <div className="mt-2 h-1 w-full rounded-full bg-muted">
                      <div className="h-1 w-1/3 rounded-full bg-orange-400" />
                    </div>
                  </div>
                </div>

                {/* Action + Attendance */}
                <div className="grid gap-4 lg:grid-cols-5">
                  <div className="rounded-xl border border-border bg-white p-5 shadow-sm lg:col-span-3">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm font-bold text-foreground">
                        {copy.actionTitle}
                      </h2>
                      <button
                        type="button"
                        onClick={() => setTab("leaves")}
                        className="text-xs font-medium text-accent hover:underline"
                      >
                        Lihat semua →
                      </button>
                    </div>

                    {pendingLeaves.length === 0 ? (
                      <p className="mt-4 text-sm text-muted-foreground">
                        {copy.actionEmpty}
                      </p>
                    ) : (
                      <div className="mt-4 space-y-3">
                        {pendingLeaves.map((l) => {
                          const emp = employees.find((e) => e.id === l.employee_id);
                          return (
                            <div
                              key={l.id}
                              className="flex flex-wrap items-center gap-3 rounded-lg border border-border p-3"
                            >
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">
                                {initials(emp?.name ?? "??")}
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-sm font-semibold text-foreground">
                                    {emp?.name ?? `#${l.employee_id}`}
                                  </span>
                                  <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                                    {l.type}
                                  </span>
                                  <span className="rounded bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">
                                    {l.status}
                                  </span>
                                </div>
                                <p className="text-xs text-muted-foreground">
                                  {l.start_date} s/d {l.end_date}
                                  {l.reason ? ` • ${l.reason}` : ""}
                                </p>
                              </div>
                              <div className="flex gap-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateLeaveStatus(l.id, "Disetujui")
                                  }
                                  className="rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-white hover:bg-accent/90"
                                >
                                  {copy.approve}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setTab("leaves")}
                                  className="rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted"
                                >
                                  {copy.review}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="rounded-xl border border-border bg-white p-5 shadow-sm lg:col-span-2">
                    <h2 className="text-sm font-bold text-foreground">
                      {copy.attendanceTitle}
                    </h2>

                    <div className="mt-4 flex items-center justify-center">
                      <div className="relative h-28 w-28">
                        <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                          <circle
                            cx="50"
                            cy="50"
                            r={donutRadius}
                            fill="none"
                            stroke="#e5e7eb"
                            strokeWidth="10"
                          />
                          <circle
                            cx="50"
                            cy="50"
                            r={donutRadius}
                            fill="none"
                            stroke="#2563eb"
                            strokeWidth="10"
                            strokeDasharray={donutCirc}
                            strokeDashoffset={donutOffset}
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-lg font-bold text-foreground">
                            {presentPct}%
                          </span>
                          <span className="text-[10px] text-muted-foreground">
                            {statPresent} / {totalEmp}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">
                          {copy.attendancePresent}
                        </span>
                        <span className="font-semibold">
                          {statPresent} / {totalEmp}
                        </span>
                      </div>
                      <div className="h-1 w-full rounded-full bg-muted">
                        <div
                          className="h-1 rounded-full bg-blue-500"
                          style={{ width: `${presentPct}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-muted-foreground">
                          {copy.attendanceLeave}
                        </span>
                        <span className="font-semibold">{statLeave}</span>
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-muted-foreground">
                          {copy.attendanceLate}
                        </span>
                        <span className="font-semibold text-orange-600">
                          {statLate}
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-muted-foreground">
                          {copy.attendanceWfh}
                        </span>
                        <span className="font-semibold text-emerald-600">
                          {statWfh}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

             {tab === "employees" && (
              <div className="space-y-4">
                <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
                  <h2 className="text-base font-bold text-foreground">
                    {lang === "id" ? "Tambah Karyawan" : "Add Employee"}
                  </h2>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <input
                      placeholder={lang === "id" ? "Nama" : "Name"}
                      value={newEmp.name}
                      onChange={(e) =>
                        setNewEmp({ ...newEmp, name: e.target.value })
                      }
                      className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                    />
                    <input
                      placeholder="Email"
                      value={newEmp.email}
                      onChange={(e) =>
                        setNewEmp({ ...newEmp, email: e.target.value })
                      }
                      className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                    />
                    <input
                      placeholder={lang === "id" ? "Jabatan" : "Position"}
                      value={newEmp.position}
                      onChange={(e) =>
                        setNewEmp({ ...newEmp, position: e.target.value })
                      }
                      className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                    />
                    <select
                      value={newEmp.division}
                      onChange={(e) =>
                        setNewEmp({ ...newEmp, division: e.target.value })
                      }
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
                        setNewEmp({
                          ...newEmp,
                          employment_status: e.target.value,
                        })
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
                      onChange={(e) =>
                        setNewEmp({ ...newEmp, join_date: e.target.value })
                      }
                      className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                    />
                    <input
                      type="number"
                      value={newEmp.base_salary}
                      onChange={(e) =>
                        setNewEmp({
                          ...newEmp,
                          base_salary: Number(e.target.value),
                        })
                      }
                      className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={createEmployee}
                    className="mt-3 min-h-[44px] rounded-sm bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:bg-accent/85"
                  >
                    {lang === "id" ? "Simpan Karyawan" : "Save Employee"}
                  </button>
                </div>

                <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
                  <div className="space-y-3">
                    {employees.map((emp) => (
                      <div
                        key={emp.id}
                        className="flex flex-wrap items-center gap-3 rounded-lg border border-border p-3"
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
                          {lang === "id" ? "Hapus" : "Delete"}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === "attendance" && (
              <div className="space-y-4">
                <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
                  <h2 className="text-base font-bold text-foreground">
                    {lang === "id" ? "Absensi Hari Ini" : "Today's Attendance"} —{" "}
                    {today}
                  </h2>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <select
                      value={attForm.employee_id}
                      onChange={(e) =>
                        setAttForm({
                          ...attForm,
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
                      placeholder={lang === "id" ? "Catatan" : "Note"}
                      value={attForm.note}
                      onChange={(e) =>
                        setAttForm({ ...attForm, note: e.target.value })
                      }
                      className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm sm:col-span-2"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={saveAttendance}
                    className="mt-3 min-h-[44px] rounded-sm bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:bg-accent/85"
                  >
                    {lang === "id" ? "Simpan Absensi" : "Save Attendance"}
                  </button>
                </div>

                <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
                  {attendance.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      {lang === "id"
                        ? "Belum ada data absensi hari ini."
                        : "No attendance data today."}
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {attendance.map((a) => {
                        const emp = employees.find((e) => e.id === a.employee_id);
                        return (
                          <div
                            key={a.id}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border px-3 py-2 text-sm"
                          >
                            <span className="font-medium">
                              {emp?.name ?? `#${a.employee_id}`}
                            </span>
                            <span className="rounded bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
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
                <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
                  <h2 className="text-base font-bold text-foreground">
                    {lang === "id"
                      ? "Pengajuan Cuti & Izin"
                      : "Leave & Permit Requests"}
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
                        setLeaveForm({
                          ...leaveForm,
                          start_date: e.target.value,
                        })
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
                      placeholder={lang === "id" ? "Alasan" : "Reason"}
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
                    {lang === "id" ? "Ajukan" : "Submit"}
                  </button>
                </div>

                <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
                  {leaves.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      {lang === "id"
                        ? "Belum ada pengajuan cuti."
                        : "No leave requests yet."}
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {leaves.map((l) => {
                        const emp = employees.find((e) => e.id === l.employee_id);
                        return (
                          <div
                            key={l.id}
                            className="rounded-lg border border-border p-3"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-sm font-bold">
                                {emp?.name ?? `#${l.employee_id}`}
                              </span>
                              <span
                                className={`rounded px-2 py-0.5 text-xs font-medium ${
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
                                  {lang === "id" ? "Setujui" : "Approve"}
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateLeaveStatus(l.id, "Ditolak")
                                  }
                                  className="min-h-[40px] rounded-sm border border-border px-3 py-1.5 text-xs font-medium"
                                >
                                  {lang === "id" ? "Tolak" : "Reject"}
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
                <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
                  <h2 className="text-base font-bold text-foreground">
                    {lang === "id" ? "Payroll Bulan Ini" : "This Month's Payroll"} —{" "}
                    {period}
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
                      placeholder={
                        lang === "id" ? "Tunjangan" : "Allowance"
                      }
                      value={payForm.allowance}
                      onChange={(e) =>
                        setPayForm({
                          ...payForm,
                          allowance: Number(e.target.value),
                        })
                      }
                      className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                    />
                    <input
                      type="number"
                      placeholder={
                        lang === "id" ? "Potongan" : "Deduction"
                      }
                      value={payForm.deduction}
                      onChange={(e) =>
                        setPayForm({
                          ...payForm,
                          deduction: Number(e.target.value),
                        })
                      }
                      className="min-h-[44px] rounded-sm border border-border bg-muted px-3 py-2 text-sm"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={savePayroll}
                    className="mt-3 min-h-[44px] rounded-sm bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:bg-accent/85"
                  >
                    {lang === "id" ? "Simpan Payroll" : "Save Payroll"}
                  </button>
                </div>

                <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
                  {payroll.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      {lang === "id"
                        ? "Belum ada data payroll bulan ini."
                        : "No payroll data this month."}
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {payroll.map((p) => {
                        const emp = employees.find((e) => e.id === p.employee_id);
                        return (
                          <div
                            key={p.id}
                            className="grid grid-cols-2 gap-2 rounded-lg border border-border px-3 py-2 text-sm sm:grid-cols-4"
                          >
                            <span className="font-medium">
                              {emp?.name ?? `#${p.employee_id}`}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {lang === "id" ? "Tunjangan" : "Allowance"}:{" "}
                              {formatRp(p.allowance)}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {lang === "id" ? "Potongan" : "Deduction"}:{" "}
                              {formatRp(p.deduction)}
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
          </main>
        </div>
      </div>
    </div>
  );
}