import { FormEvent, useState } from "react";
import { DemoSlug, PageRoute } from "../App";
import { Lang } from "../data/i18n";

interface EmployeeItem {
  id: number;
  name: string;
  role: string;
  dept: string;
  attendance: "Hadir" | "Cuti" | "WFH";
}

interface HrisDemoPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: DemoSlug | null) => void;
}

const INITIAL_EMPLOYEES: EmployeeItem[] = [
  { id: 1, name: "Dian Pratama", role: "Operations Lead", dept: "Operasional", attendance: "Hadir" },
  { id: 2, name: "Nadia Putri", role: "Client Support", dept: "Layanan", attendance: "WFH" },
  { id: 3, name: "Rizky Hidayat", role: "Field Technician", dept: "Teknis", attendance: "Cuti" },
];

export function HrisDemoPage({ lang, onNavigate }: HrisDemoPageProps) {
  const [employees, setEmployees] = useState<EmployeeItem[]>(INITIAL_EMPLOYEES);
  const [empName, setEmpName] = useState("");
  const [empDept, setEmpDept] = useState("Operasional");

  const copy = {
    id: {
      backHub: "← Kembali ke Katalog Demo",
      badge: "Demo HRIS • /demo/hris",
      title: "Simulasi Direktori Karyawan & Kehadiran HRIS",
      subtitle:
        "Pantau kehadiran tim, tambah data staf simulasi, dan perbarui status kehadiran/cuti hari ini.",
      addEmpTitle: "Tambah Data Karyawan Simulasi",
      empPh: "Nama karyawan",
      addEmpBtn: "+ Tambah Staf",
      empTitle: "Status Kehadiran Tim",
    },
    en: {
      backHub: "← Back to Demo Catalog",
      badge: "HRIS Demo • /demo/hris",
      title: "HRIS Team Directory & Attendance Simulation",
      subtitle:
        "Monitor team attendance, add sample staff entries, and toggle today's attendance or leave status.",
      addEmpTitle: "Add Sample Employee",
      empPh: "Employee name",
      addEmpBtn: "+ Add Staff",
      empTitle: "Team Attendance Status",
    },
  }[lang];

  const handleAddEmployee = (e: FormEvent) => {
    e.preventDefault();
    if (!empName.trim()) return;
    setEmployees((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: empName.trim(),
        role: "Staff",
        dept: empDept,
        attendance: "Hadir",
      },
    ]);
    setEmpName("");
  };

  const cycleAttendance = (id: number) => {
    const order: EmployeeItem["attendance"][] = ["Hadir", "WFH", "Cuti"];
    setEmployees((prev) =>
      prev.map((emp) => {
        if (emp.id !== id) return emp;
        const nextIdx = (order.indexOf(emp.attendance) + 1) % order.length;
        return { ...emp, attendance: order[nextIdx] };
      })
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate("demo", null)}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-900"
        >
          {copy.backHub}
        </button>

        <span className="rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-semibold text-teal-800">
          {copy.badge}
        </span>
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-9">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">{copy.title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {copy.subtitle}
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <form
          onSubmit={handleAddEmployee}
          className="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs"
        >
          <h2 className="text-lg font-bold text-slate-900">{copy.addEmpTitle}</h2>
          <input
            type="text"
            required
            value={empName}
            onChange={(e) => setEmpName(e.target.value)}
            placeholder={copy.empPh}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900"
          />
          <select
            value={empDept}
            onChange={(e) => setEmpDept(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900"
          >
            <option value="Operasional">Operasional</option>
            <option value="Layanan">Layanan</option>
            <option value="Teknis">Teknis</option>
          </select>
          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-blue-700 via-teal-600 to-emerald-600 px-4 py-2.5 text-sm font-semibold text-white"
          >
            {copy.addEmpBtn}
          </button>
        </form>

        <section className="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-2">
          <h2 className="text-lg font-bold text-slate-900">{copy.empTitle}</h2>
          <div className="space-y-2.5">
            {employees.map((emp) => (
              <div
                key={emp.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-4"
              >
                <div>
                  <p className="text-sm font-bold text-slate-900">{emp.name}</p>
                  <p className="text-xs text-slate-500">
                    {emp.role} • {emp.dept}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => cycleAttendance(emp.id)}
                  className="rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-teal-600 hover:text-teal-700"
                >
                  {emp.attendance} ↻
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
