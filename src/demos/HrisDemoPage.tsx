import { FormEvent, useEffect, useState } from "react";
import { DemoSlug, PageRoute } from "../App";
import { Lang } from "../data/i18n";

interface Props {
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: DemoSlug | null) => void;
}

type Row = Record<string, string>;
type DB = Record<string, Row[]>;
// [key, label ID, label EN, tipe, pilihan]
type Field = [string, string, string, string?, string[]?];
type Mod = { id: string; group: [string, string]; name: [string, string]; fields: Field[] };

const KEY = "widyara-hris-demo";
const emp: Field = ["nama", "Nama karyawan", "Employee", "emp"];
const tgl: Field = ["tanggal", "Tanggal", "Date", "date"];
const ket: Field = ["ket", "Keterangan", "Notes"];
const status: Field = ["status", "Status", "Status", "select", ["Menunggu", "Disetujui", "Ditolak"]];
const nama = (id: string, en: string): Field => ["nama", id, en];

const master: [string, string] = ["Master karyawan", "Employee master"];
const setting: [string, string] = ["Setting karyawan", "Employee settings"];
const cuti: [string, string] = ["Cuti, libur & pengajuan", "Leave & requests"];
const pay: [string, string] = ["Payroll", "Payroll"];
const hadir: [string, string] = ["Kehadiran", "Attendance"];
const lain: [string, string] = ["Lainnya", "More"];

const MODS: Mod[] = [
  { id: "karyawan", group: master, name: ["Data karyawan", "Employees"], fields: [nama("Nama lengkap", "Full name"), ["dept", "Departemen", "Department", "dept"], ["jabatan", "Jabatan", "Position"], ["tipe", "Status kerja", "Type", "select", ["Tetap", "Kontrak", "Magang"]], ["gaji", "Gaji pokok", "Base salary", "number"], ["tetap", "Tunjangan tetap", "Fixed allowance", "number"], ["sistem", "Sistem upah", "Pay system", "select", ["Lembur", "Tanpa lembur (jabatan tertentu)"]], ["gol", "Golongan upah", "Pay grade", "gol"]] },
  { id: "dept", group: master, name: ["Departemen", "Departments"], fields: [nama("Nama departemen", "Department name"), ket] },
  { id: "daftar", group: master, name: ["Pendaftaran karyawan", "Applicants"], fields: [nama("Nama pelamar", "Applicant"), ["posisi", "Posisi dilamar", "Applied for"], tgl, status] },
  { id: "shift", group: setting, name: ["Jadwal shift", "Shifts"], fields: [emp, ["masuk", "Jam masuk", "Start", "time"], ["pulang", "Jam pulang", "End", "time"]] },
  { id: "cuti", group: cuti, name: ["Pengajuan cuti", "Leave requests"], fields: [emp, tgl, ["sampai", "Sampai", "Until", "date"], ket, status] },
  { id: "izin", group: cuti, name: ["Izin & sakit", "Permits & sick"], fields: [emp, tgl, ["jenis", "Jenis", "Kind", "select", ["Izin", "Sakit"]], ket, status] },
  { id: "libur", group: cuti, name: ["Hari libur", "Holidays"], fields: [nama("Nama libur", "Holiday"), tgl] },
  { id: "payroll", group: pay, name: ["Slip gaji", "Payslips"], fields: [emp, ["periode", "Periode", "Period", "month"], ["gol", "Golongan upah", "Pay grade", "gol"], ["pokok", "Gaji pokok", "Base salary", "number"], ["jabatanT", "Tunjangan jabatan", "Position allowance", "number"], ["tetap", "Tunjangan tetap", "Fixed allowance", "number"], ["transport", "Tunjangan transport", "Transport", "number"], ["makan", "Uang makan", "Meals", "number"], ["jam", "Jam lembur", "Overtime hours", "hours"], ["lemburRp", "Upah lembur", "Overtime pay", "number"], ["bonus", "Bonus / insentif", "Bonus", "number"], ["tunjangan", "Tunjangan lain", "Other allowance", "number"], ["bpjsKes", "Potongan BPJS Kesehatan", "BPJS Health", "number"], ["bpjsTk", "Potongan BPJS Ketenagakerjaan", "BPJS Employment", "number"], ["pph", "Potongan PPh 21", "Income tax", "number"], ["potongan", "Potongan lain", "Other deductions", "number"]] },
  { id: "skala", group: pay, name: ["Skala upah", "Pay scale"], fields: [nama("Golongan", "Grade"), ["jabatan", "Jabatan", "Position"], ["min", "Upah minimum", "Minimum", "number"], ["mid", "Upah tengah", "Midpoint", "number"], ["max", "Upah maksimum", "Maximum", "number"]] },
  { id: "absen", group: hadir, name: ["Absensi", "Attendance log"], fields: [emp, tgl, ["datang", "Jam datang", "Clock in", "time"], ["keluar", "Jam keluar", "Clock out", "time"], ["lembur", "Koreksi jam lembur (kosong = otomatis)", "Overtime override (blank = auto)", "hours"]] },
  { id: "wfh", group: hadir, name: ["WFH / luar kantor", "Remote work"], fields: [emp, tgl, ["lokasi", "Lokasi", "Location"], status] },
  { id: "umum", group: lain, name: ["Pengumuman", "Announcements"], fields: [nama("Judul", "Title"), tgl, ket] },
  { id: "training", group: lain, name: ["Training", "Training"], fields: [nama("Nama training", "Course"), tgl, ["peserta", "Peserta", "Participant", "emp"]] },
  { id: "aturan", group: lain, name: ["Peraturan perusahaan", "Company rules"], fields: [nama("Judul aturan", "Rule"), ket] },
  { id: "tamu", group: lain, name: ["Pengunjung", "Visitors"], fields: [nama("Nama tamu", "Visitor"), tgl, ["tujuan", "Keperluan", "Purpose"]] },
];

const INCOME = ["pokok", "jabatanT", "tetap", "transport", "makan", "lemburRp", "bonus", "tunjangan"];
const CUTS = ["bpjsKes", "bpjsTk", "pph", "potongan"];
const total = (r: Row, keys: string[]) => keys.reduce((n, k) => n + (Number(r[k]) || 0), 0);
const rp = (n: number) => "Rp" + n.toLocaleString("id-ID");
const today = () => new Date().toLocaleDateString("en-CA");
const mins = (t = "") => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));

function load(): DB {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

export function HrisDemoPage({ lang, onNavigate }: Props) {
  const L = (id: string, en: string) => (lang === "id" ? id : en);
  const i = lang === "id" ? 0 : 1;
  const [db, setDb] = useState<DB>(load);
  const [page, setPage] = useState("dashboard");
  const [menu, setMenu] = useState(false);
  const [tab, setTab] = useState(0);
  const [q, setQ] = useState("");
  const [size, setSize] = useState(10);
  const [pg, setPg] = useState(1);
  const [form, setForm] = useState<Row | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(db));
    } catch {
      /* penyimpanan browser tidak tersedia */
    }
  }, [db]);

  const rows = (id: string) => db[id] || [];
  const mod = MODS.find((m) => m.id === page);
  const go = (id: string) => {
    setPage(id);
    setMenu(false);
    setForm(null);
    setQ("");
    setPg(1);
  };

  const late = (r: Row) => {
    const start = rows("shift").find((s) => s.nama === r.nama)?.masuk || "08:30";
    return Math.max(0, mins(r.datang) - mins(start));
  };
  // Lembur PP 35/2021, anggapan 5 hari kerja (Sabtu, Minggu, hari libur = hari istirahat)
  const overtime = (a: Row) => {
    const k = rows("karyawan").find((x) => x.nama === a.nama);
    const off = [0, 6].includes(new Date(a.tanggal + "T00:00").getDay()) || rows("libur").some((x) => x.tanggal === a.tanggal);
    let h = 0;
    if (!k?.sistem?.startsWith("Tanpa")) {
      if (a.lembur) h = Number(a.lembur);
      else if (a.keluar && a.datang) {
        const out = mins(a.keluar) + (mins(a.keluar) < mins(a.datang) ? 1440 : 0);
        const end = mins(rows("shift").find((x) => x.nama === a.nama)?.pulang || "17:00");
        let m = out - (off ? mins(a.datang) : end);
        if (off && m > 300) m -= 60; // istirahat 1 jam
        h = Math.max(0, Math.floor(m / 30) / 2);
      }
    }
    const mult = off
      ? Math.min(h, 8) * 2 + Math.min(Math.max(h - 8, 0), 1) * 3 + Math.max(h - 9, 0) * 4
      : Math.min(h, 1) * 1.5 + Math.max(h - 1, 0) * 2;
    const base = (Number(k?.gaji) || 0) + (Number(k?.tetap) || 0);
    return { h, off, pay: Math.round((base / 173) * mult) };
  };

  const fromLog = (p: Row) =>
    rows("absen")
      .filter((a) => a.nama === p.nama && a.tanggal.startsWith(p.periode))
      .reduce((t, a) => ({ h: t.h + overtime(a).h, pay: t.pay + overtime(a).pay }), { h: 0, pay: 0 });

  const present = rows("absen").filter((r) => r.tanggal === today());
  const pending = ["cuti", "izin", "wfh", "daftar"].reduce(
    (n, id) => n + rows(id).filter((r) => r.status === "Menunggu").length, 0);

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!mod || !form) return;
    const list = rows(mod.id);
    const next = form.id
      ? list.map((r) => (r.id === form.id ? form : r))
      : [{ ...form, id: String(Date.now()) }, ...list];
    setDb({ ...db, [mod.id]: next });
    setForm(null);
  };

  const remove = (id: string) => {
    if (mod && confirm(L("Hapus data ini?", "Delete this record?")))
      setDb({ ...db, [mod.id]: rows(mod.id).filter((r) => r.id !== id) });
  };

  const reset = () => {
    if (confirm(L("Hapus semua data demo?", "Delete all demo data?"))) {
      setDb({});
      go("dashboard");
    }
  };

  const table = (head: string[], body: (string | JSX.Element)[][]) => {
    const found = body.filter((r) =>
      r.some((c) => typeof c === "string" && c.toLowerCase().includes(q.toLowerCase())) || !q);
    const pages = Math.max(1, Math.ceil(found.length / size));
    const cur = Math.min(pg, pages);
    const btn = "border border-border px-3 py-1.5 disabled:opacity-40";
    return (
      <>
        <div className="mb-3 flex flex-wrap justify-between gap-2 text-sm">
          <label>
            {L("Tampilkan", "Show")}{" "}
            <select value={size} onChange={(e) => setSize(Number(e.target.value))} className="border border-border p-1">
              {[10, 25, 50].map((n) => <option key={n}>{n}</option>)}
            </select>
          </label>
          <input value={q} onChange={(e) => { setQ(e.target.value); setPg(1); }} placeholder={L("Cari...", "Search...")} className="border border-border px-3 py-1.5" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border border-border text-left text-sm">
            <thead className="bg-muted">
              <tr>{head.map((h) => <th key={h} className="whitespace-nowrap border border-border px-3 py-3">{h}</th>)}</tr>
            </thead>
            <tbody>
              {found.slice((cur - 1) * size, cur * size).map((r, n) => (
                <tr key={n}>{r.map((c, k) => <td key={k} className="whitespace-nowrap border border-border px-3 py-3">{c}</td>)}</tr>
              ))}
              {!found.length && (
                <tr><td colSpan={head.length} className="px-3 py-8 text-center text-muted-foreground">{L("Belum ada data.", "No records yet.")}</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="mt-3 flex items-center justify-end gap-2 text-sm">
          <span className="mr-auto text-muted-foreground">{found.length} {L("data", "records")}</span>
          <button className={btn} disabled={cur === 1} onClick={() => setPg(cur - 1)}>{L("Sebelumnya", "Previous")}</button>
          <span className="bg-accent px-3 py-1.5 text-white">{cur}</span>
          <button className={btn} disabled={cur === pages} onClick={() => setPg(cur + 1)}>{L("Berikutnya", "Next")}</button>
        </div>
      </>
    );
  };

  const show = (r: Row, [key, , , type]: Field): string | JSX.Element => {
    const v = r[key] || "-";
    return type === "number" ? rp(Number(r[key]) || 0) : v;
  };

  const dashboard = () => {
    const cards = [
      [L("Karyawan", "Employees"), rows("karyawan").length, "bg-accent", "karyawan"],
      [L("Departemen", "Departments"), rows("dept").length, "bg-foreground", "dept"],
      [L("Pengunjung", "Visitors"), rows("tamu").length, "bg-amber", "tamu"],
      [L("Menunggu persetujuan", "Pending approval"), pending, "bg-cobalt-bright", "cuti"],
    ] as const;
    const tabs = [L("Kehadiran", "Present"), L("Belum hadir", "Absent"), L("Cuti & libur", "Leave & holidays"), L("Izin & sakit", "Permits & sick")];
    const head = [
      [L("Nama", "Name"), L("Jam datang", "Clock in"), L("Jam keluar", "Clock out"), L("Lembur", "Overtime"), L("Terlambat", "Late")],
      [L("Nama", "Name"), L("Departemen", "Department")],
      [L("Nama", "Name"), L("Tanggal", "Date"), "Status"],
      [L("Nama", "Name"), L("Jenis", "Kind"), "Status"],
    ];
    const body = [
      present.map((r) => [r.nama, r.datang || "-", r.keluar || "-", `${overtime(r).h} ${L("jam", "h")}`, `${late(r)} ${L("menit", "min")}`]),
      rows("karyawan").filter((k) => !present.some((p) => p.nama === k.nama)).map((k) => [k.nama, k.dept || "-"]),
      [...rows("cuti").map((r) => [r.nama, r.tanggal, r.status]), ...rows("libur").map((r) => [r.nama, r.tanggal, L("Libur", "Holiday")])],
      rows("izin").map((r) => [r.nama, r.jenis, r.status]),
    ];
    return (
      <>
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {cards.map(([label, n, color, to]) => (
            <button key={to} onClick={() => go(to)} className={`${color} p-4 text-left text-white`}>
              <span className="block text-sm">{label}</span>
              <span className="font-display text-3xl font-bold">{n}</span>
            </button>
          ))}
        </div>
        <div className="my-4 flex flex-wrap gap-1">
          {tabs.map((t, n) => (
            <button key={t} onClick={() => { setTab(n); setPg(1); }} className={`px-4 py-2 text-sm font-medium ${tab === n ? "bg-accent text-white" : "bg-card"}`}>{t}</button>
          ))}
        </div>
        <div className="border border-border bg-card p-4">
          <h3 className="mb-3 border-l-4 border-accent pl-3 font-bold">{tabs[tab]}, {today()}</h3>
          {table(head[tab], body[tab])}
        </div>
      </>
    );
  };

  const moduleView = (m: Mod) => {
    const extra = m.id === "payroll";
    const att = m.id === "absen";
    const cols = extra ? m.fields.slice(0, 3) : m.fields.filter((f) => f[3] !== "hours");
    const head = [
      ...cols.map((f) => f[i + 1] as string),
      ...(att ? [L("Jam lembur", "Overtime hours"), L("Upah lembur", "Overtime pay")] : []),
      ...(extra ? [L("Pendapatan", "Earnings"), L("Upah lembur", "Overtime pay"), L("Potongan", "Deductions"), L("Gaji bersih", "Net pay")] : []),
      L("Aksi", "Actions"),
    ];
    const body = rows(m.id).map((r) => {
      const ot = att ? overtime(r) : null;
      return [
        ...cols.map((f) => {
          const g = rows("skala").find((x) => x.nama === r.gol);
          const out = m.id === "karyawan" && f[0] === "gaji" && g && (Number(r.gaji) < Number(g.min) || Number(r.gaji) > Number(g.max));
          return out ? <span className="text-destructive">{show(r, f)} ({L("di luar skala", "outside scale")})</span> : show(r, f);
        }),
        ...(ot ? [`${ot.h}${ot.off ? L(" (hari libur)", " (day off)") : ot.h > 4 ? L(" (lewat batas 4 jam)", " (over 4h limit)") : ""}`, rp(ot.pay)] : []),
        ...(extra ? [rp(total(r, INCOME)), rp(Number(r.lemburRp) || 0), rp(total(r, CUTS)), rp(total(r, INCOME) - total(r, CUTS))] : []),
        <span className="flex gap-3">
          <button className="text-accent" onClick={() => setForm(r)}>{L("Ubah", "Edit")}</button>
          <button className="text-destructive" onClick={() => remove(r.id)}>{L("Hapus", "Delete")}</button>
        </span>,
      ];
    });
    return (
      <div className="border border-border bg-card p-4">
        <button
          onClick={() => setForm(Object.fromEntries(m.fields.map(([k, , , t, o]) => [k, t === "date" ? today() : t === "month" ? today().slice(0, 7) : o?.[0] || ""])))}
          className="mb-4 bg-accent px-4 py-2 text-sm font-medium text-white"
        >
          + {L("Tambah data", "Add record")}
        </button>
        {form && (
          <form onSubmit={save} className="mb-4 grid gap-3 border border-accent/40 bg-mist-blue p-4 sm:grid-cols-2">
            {m.fields.map(([key, id, en, type, opts], n) => {
              const list = type === "emp" ? rows("karyawan").map((x) => x.nama) : type === "dept" ? rows("dept").map((x) => x.nama) : type === "gol" ? rows("skala").map((x) => x.nama) : opts;
              const props = {
                value: form[key] || "",
                required: n === 0 || type === "emp" || type === "date" || type === "month",
                onChange: (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value }),
                className: "mt-1 w-full border border-border bg-white px-3 py-2",
              };
              return (
                <label key={key} className="text-sm font-medium">
                  {L(id, en)}
                  {list ? (
                    <select {...props}>
                      <option value="">-</option>
                      {list.map((x) => <option key={x}>{x}</option>)}
                    </select>
                  ) : (
                    <input {...props} type={type === "hours" ? "number" : type || "text"} step={type === "hours" ? 0.5 : undefined} min={type === "number" || type === "hours" ? 0 : undefined} />
                  )}
                  {m.id === "absen" && key === "keluar" && form.nama && form.datang && form.keluar && (
                    <span className="mt-1 block text-accent">
                      {L("Lembur", "Overtime")}: {overtime(form).h} {L("jam", "h")}, {rp(overtime(form).pay)}
                    </span>
                  )}
                  {m.id === "payroll" && key === "jam" && form.nama && form.periode && (
                    <span className="mt-1 block font-normal text-muted-foreground">
                      {L("Dari absensi", "From attendance")}: {fromLog(form).h} {L("jam", "h")}, {rp(fromLog(form).pay)}{" "}
                      <button type="button" className="text-accent underline" onClick={() => setForm({ ...form, jam: String(fromLog(form).h), lemburRp: String(fromLog(form).pay) })}>
                        {L("Pakai angka ini", "Use these")}
                      </button>
                    </span>
                  )}
                  {type === "emp" && !list?.length && <span className="text-destructive">{L("Isi Data karyawan dulu.", "Add an employee first.")}</span>}
                </label>
              );
            })}
            {m.id === "payroll" && (
              <p className="font-bold sm:col-span-2">
                {L("Gaji bersih", "Net pay")}: {rp(total(form, INCOME) - total(form, CUTS))}
              </p>
            )}
            <div className="flex gap-2 sm:col-span-2">
              <button className="bg-accent px-4 py-2 text-sm text-white">{L("Simpan", "Save")}</button>
              <button type="button" onClick={() => setForm(null)} className="border border-border bg-white px-4 py-2 text-sm">{L("Batal", "Cancel")}</button>
            </div>
          </form>
        )}
        {table(head, body)}
      </div>
    );
  };

  const item = (id: string, label: string) => (
    <button key={id} onClick={() => go(id)} className={`block w-full px-5 py-2.5 text-left text-sm ${page === id ? "bg-accent text-white" : "text-white/70 hover:text-white"}`}>
      {label}
    </button>
  );

  return (
    <div className="space-y-4">
      <div className="flex justify-between gap-3">
        <button onClick={() => onNavigate("demo", null)} className="border border-border px-4 py-2.5 text-sm font-medium">
          ← {L("Katalog demo", "Demo catalog")}
        </button>
        <button onClick={reset} className="border border-destructive/50 px-4 py-2.5 text-sm font-medium text-destructive">Reset data</button>
      </div>
      <p className="text-sm text-muted-foreground">
        {L("Simulasi. Data hanya tersimpan di browser kamu.", "Simulation. Data stays in your browser only.")}
      </p>

      <div className="flex min-h-[640px] border border-border">
        <aside className={`${menu ? "block" : "hidden"} w-60 shrink-0 bg-foreground pb-4 md:block`}>
          <div className="p-5 font-display text-xl font-bold text-white">HRIS Widyara</div>
          {item("dashboard", "Dashboard")}
          {[master, setting, cuti, pay, hadir, lain].map((g) => (
            <details key={g[0]} open={mod?.group === g}>
              <summary className="cursor-pointer px-5 py-2.5 text-sm font-medium text-white">{g[i]}</summary>
              {MODS.filter((m) => m.group === g).map((m) => item(m.id, m.name[i]))}
            </details>
          ))}
        </aside>

        <div className="min-w-0 flex-1 bg-muted">
          <header className="flex items-center gap-3 border-b border-border bg-card px-4 py-3">
            <button onClick={() => setMenu(!menu)} aria-label="Menu" className="text-xl md:hidden">☰</button>
            <span className="ml-auto text-sm">Admin</span>
            <button onClick={() => { go("dashboard"); setTab(2); }} className="border border-border px-2 py-1 text-sm">
              🔔 {pending}
            </button>
          </header>
          <div className="p-4">
            <h2 className="mb-4 font-display text-xl font-bold">{mod ? mod.name[i] : "Dashboard"}</h2>
            {mod ? moduleView(mod) : dashboard()}
          </div>
        </div>
      </div>
    </div>
  );
}
