import { useState } from "react";
import { DemoSlug, PageRoute } from "../App";
import { Lang } from "../data/i18n";

interface ErpDemoPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: DemoSlug | null) => void;
}

type Tab = "stock" | "assets" | "admin";
type Presence = "Hadir" | "Izin" | "Sakit" | "Alpa";

const rp = (n: number) => "Rp" + new Intl.NumberFormat("id-ID").format(n);

const PARTS_INIT = [
  { pn: "FLT-2041", id: "Filter Oli", en: "Oil Filter", stock: 12, min: 8, loc: "A1" },
  { pn: "BLT-1180", id: "V-Belt", en: "V-Belt", stock: 3, min: 5, loc: "B2" },
  { pn: "HSE-7733", id: "Selang Hidrolik", en: "Hydraulic Hose", stock: 6, min: 4, loc: "C1" },
  { pn: "BRG-5502", id: "Bearing Roda", en: "Wheel Bearing", stock: 2, min: 4, loc: "B4" },
];

const POS = [
  { no: "PO-2026-014", sup: "CV Maju Teknik", total: 12500000, st: "sent" },
  { no: "PO-2026-013", sup: "PT Sumber Part", total: 8350000, st: "received" },
  { no: "PO-2026-015", sup: "UD Mitra Jaya", total: 4200000, st: "draft" },
];

const ASSETS_INIT = [
  { code: "UNIT-01", id: "Generator 01", en: "Generator 01", hm: 1240, next: 1300 },
  { code: "UNIT-02", id: "Pompa 02", en: "Pump 02", hm: 880, next: 1000 },
  { code: "UNIT-03", id: "Traktor 03", en: "Tractor 03", hm: 2015, next: 2050 },
];

const JOBS = [
  { unit: "UNIT-02", id: "Ganti seal pompa", en: "Replace pump seal", days: 4 },
  { unit: "UNIT-03", id: "Cek sistem hidrolik", en: "Hydraulic system check", days: 2 },
];

const CASH_INIT = [
  { who: "Budi S.", id: "BBM operasional", en: "Operational fuel", amount: 1500000, ok: false },
  { who: "Rina K.", id: "Beli suku cadang", en: "Spare part purchase", amount: 3200000, ok: true },
  { who: "Agus P.", id: "Transport lapangan", en: "Field transport", amount: 850000, ok: false },
];

const STAFF_INIT: { name: string; st: Presence }[] = [
  { name: "Dian P.", st: "Hadir" },
  { name: "Nadia P.", st: "Hadir" },
  { name: "Rizky H.", st: "Sakit" },
  { name: "Sari W.", st: "Izin" },
];

const PRESENCE: Presence[] = ["Hadir", "Izin", "Sakit", "Alpa"];

export function ErpDemoPage({ lang, onNavigate }: ErpDemoPageProps) {
  const [tab, setTab] = useState<Tab>("stock");
  const [parts, setParts] = useState(PARTS_INIT);
  const [assets, setAssets] = useState(ASSETS_INIT);
  const [cash, setCash] = useState(CASH_INIT);
  const [staff, setStaff] = useState(STAFF_INIT);

  const copy = {
    id: {
      back: "← Kembali ke Katalog Demo",
      badge: "Demo Mini ERP • /demo/erp",
      title: "Simulasi Mini ERP Operasional",
      sub: "Gudang & sparepart, perawatan aset, serta keuangan & HR dalam satu sistem. Data di halaman ini hanya contoh.",
      tabs: { stock: "Gudang & Sparepart", assets: "Perawatan Aset", admin: "Keuangan & HR" },
      partsTitle: "Stok Sparepart",
      cols: ["No. Part", "Nama", "Stok", "Min", "Rak", "Aksi"],
      inBtn: "+ Masuk",
      outBtn: "− Keluar",
      low: "STOK RENDAH",
      poTitle: "PO & Invoice Barang",
      poSt: { sent: "Dikirim", received: "Diterima", draft: "Draft" },
      assetsTitle: "Rekap HM & Jadwal Servis",
      hm: "HM",
      nextSvc: "Servis di",
      logBtn: "+ Catat 50 HM",
      due: "SEGERA SERVIS",
      okSt: "NORMAL",
      jobsTitle: "Job Pending",
      days: "hari",
      recv: "Piutang",
      pay: "Hutang",
      fc: "Proyeksi kas bersih",
      cashTitle: "Cash Request",
      approve: "Setujui",
      approved: "DISETUJUI",
      waiting: "MENUNGGU",
      hrTitle: "Absensi Hari Ini (klik untuk ubah)",
      note: "Ini simulasi dengan data contoh. Sistem asli disesuaikan dengan alur kerja Anda.",
      cta: "Diskusikan Kebutuhan Anda →",
      pres: { Hadir: "Hadir", Izin: "Izin", Sakit: "Sakit", Alpa: "Alpa" },
    },
    en: {
      back: "← Back to Demo Catalog",
      badge: "Mini ERP Demo • /demo/erp",
      title: "Operational Mini ERP Simulation",
      sub: "Warehouse & spare parts, asset maintenance, and finance & HR in one system. All data on this page is sample data.",
      tabs: { stock: "Warehouse & Parts", assets: "Asset Maintenance", admin: "Finance & HR" },
      partsTitle: "Spare Part Stock",
      cols: ["Part No.", "Name", "Stock", "Min", "Rack", "Action"],
      inBtn: "+ In",
      outBtn: "− Out",
      low: "LOW STOCK",
      poTitle: "Purchase Orders & Invoices",
      poSt: { sent: "Sent", received: "Received", draft: "Draft" },
      assetsTitle: "Hour Meter & Service Schedule",
      hm: "HM",
      nextSvc: "Service at",
      logBtn: "+ Log 50 HM",
      due: "SERVICE DUE",
      okSt: "NORMAL",
      jobsTitle: "Pending Jobs",
      days: "days",
      recv: "Receivables",
      pay: "Payables",
      fc: "Net cash forecast",
      cashTitle: "Cash Requests",
      approve: "Approve",
      approved: "APPROVED",
      waiting: "PENDING",
      hrTitle: "Today's Attendance (click to change)",
      note: "This is a simulation with sample data. The real system is tailored to your workflow.",
      cta: "Discuss Your Requirements →",
      pres: { Hadir: "Present", Izin: "Leave", Sakit: "Sick", Alpa: "Absent" },
    },
  }[lang];

  const moveStock = (pn: string, delta: number) =>
    setParts((p) => p.map((x) => (x.pn === pn ? { ...x, stock: Math.max(0, x.stock + delta) } : x)));
  const logHm = (code: string) =>
    setAssets((a) => a.map((x) => (x.code === code ? { ...x, hm: x.hm + 50 } : x)));
  const approve = (i: number) =>
    setCash((c) => c.map((x, k) => (k === i ? { ...x, ok: true } : x)));
  const cycle = (i: number) =>
    setStaff((s) =>
      s.map((x, k) => (k === i ? { ...x, st: PRESENCE[(PRESENCE.indexOf(x.st) + 1) % PRESENCE.length] } : x))
    );

  const receivable = 48500000;
  const payable = 31200000;
  const tabKeys: Tab[] = ["stock", "assets", "admin"];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate("demo", null)}
          className="border border-border bg-card px-4 py-2 text-sm font-medium text-foreground/90 transition hover:border-foreground"
        >
          {copy.back}
        </button>
        <span className="border border-accent/30 bg-mist-blue px-3 py-1 font-mono text-xs font-medium text-accent uppercase">
          {copy.badge}
        </span>
      </div>

      <section className="border border-border bg-card p-7 sm:p-9">
        <h1 className="text-[25px] leading-[30px] font-bold text-foreground sm:text-[32px] sm:leading-[36px]">
          {copy.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">{copy.sub}</p>
      </section>

      <div className="grid grid-cols-3 border border-border">
        {tabKeys.map((k, i) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`px-2 py-3 text-center font-mono text-[11px] font-semibold uppercase sm:text-xs ${
              i > 0 ? "border-l border-border" : ""
            } ${tab === k ? "bg-accent text-white" : "bg-card text-muted-foreground hover:bg-muted"}`}
          >
            {copy.tabs[k]}
          </button>
        ))}
      </div>

      {tab === "stock" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <section className="border border-border bg-card p-6 lg:col-span-2">
            <h2 className="text-lg font-bold text-foreground">{copy.partsTitle}</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead>
                  <tr className="border-b border-foreground font-mono text-[11px] text-muted-foreground uppercase">
                    {copy.cols.map((c) => (
                      <th key={c} className="py-2 pr-3 font-semibold">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {parts.map((p) => (
                    <tr key={p.pn}>
                      <td className="py-3 pr-3 font-mono text-xs text-accent">{p.pn}</td>
                      <td className="py-3 pr-3 font-medium text-foreground">{lang === "id" ? p.id : p.en}</td>
                      <td className="py-3 pr-3 font-mono">
                        <span className={p.stock < p.min ? "bg-amber-tint px-2 py-0.5 font-bold text-amber" : ""}>
                          {p.stock}
                        </span>
                        {p.stock < p.min && (
                          <span className="ml-2 font-mono text-[10px] text-amber">{copy.low}</span>
                        )}
                      </td>
                      <td className="py-3 pr-3 font-mono text-muted-foreground">{p.min}</td>
                      <td className="py-3 pr-3 font-mono text-muted-foreground">{p.loc}</td>
                      <td className="py-3">
                        <div className="flex gap-1.5">
                          <button type="button" onClick={() => moveStock(p.pn, 1)} className="border border-border px-2 py-1 font-mono text-xs hover:bg-muted">
                            {copy.inBtn}
                          </button>
                          <button type="button" onClick={() => moveStock(p.pn, -1)} className="border border-border px-2 py-1 font-mono text-xs hover:bg-muted">
                            {copy.outBtn}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="border border-border bg-card p-6">
            <h2 className="text-lg font-bold text-foreground">{copy.poTitle}</h2>
            <div className="mt-4 divide-y divide-border">
              {POS.map((po) => (
                <div key={po.no} className="py-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-accent">{po.no}</span>
                    <span className="border border-border bg-muted px-2 py-0.5 font-mono text-[11px] uppercase">
                      {copy.poSt[po.st as "sent" | "received" | "draft"]}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-foreground">{po.sup}</p>
                  <p className="font-mono text-xs text-muted-foreground">{rp(po.total)}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {tab === "assets" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <section className="border border-border bg-card p-6 lg:col-span-2">
            <h2 className="text-lg font-bold text-foreground">{copy.assetsTitle}</h2>
            <div className="mt-4 divide-y divide-border">
              {assets.map((a) => {
                const due = a.next - a.hm <= 50;
                return (
                  <div key={a.code} className="flex flex-wrap items-center justify-between gap-3 py-4">
                    <div>
                      <p className="font-mono text-xs font-semibold text-accent">{a.code}</p>
                      <p className="text-sm font-medium text-foreground">{lang === "id" ? a.id : a.en}</p>
                      <p className="mt-1 font-mono text-xs text-muted-foreground">
                        {copy.hm} {a.hm} · {copy.nextSvc} {a.next}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 font-mono text-[11px] font-semibold ${
                          due ? "bg-amber-tint text-amber" : "border border-border bg-muted text-muted-foreground"
                        }`}
                      >
                        {due ? copy.due : copy.okSt}
                      </span>
                      <button type="button" onClick={() => logHm(a.code)} className="border border-border px-3 py-1.5 font-mono text-xs hover:bg-muted">
                        {copy.logBtn}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="border border-border bg-card p-6">
            <h2 className="text-lg font-bold text-foreground">{copy.jobsTitle}</h2>
            <div className="mt-4 divide-y divide-border">
              {JOBS.map((j) => (
                <div key={j.id} className="py-3">
                  <p className="font-mono text-xs font-semibold text-accent">{j.unit}</p>
                  <p className="text-sm text-foreground">{lang === "id" ? j.id : j.en}</p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {j.days} {copy.days}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {tab === "admin" && (
        <div className="space-y-6">
          <div className="grid border border-border bg-muted sm:grid-cols-3 sm:divide-x sm:divide-border">
            {[
              [copy.recv, rp(receivable)],
              [copy.pay, rp(payable)],
              [copy.fc, rp(receivable - payable)],
            ].map(([k, v], i) => (
              <div key={k} className={`p-6 ${i > 0 ? "border-t border-border sm:border-t-0" : ""}`}>
                <p className="font-mono text-[11px] font-semibold text-muted-foreground uppercase">{k}</p>
                <p className="mt-2 font-display text-2xl font-bold text-foreground">{v}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <section className="border border-border bg-card p-6">
              <h2 className="text-lg font-bold text-foreground">{copy.cashTitle}</h2>
              <div className="mt-4 divide-y divide-border">
                {cash.map((c, i) => (
                  <div key={c.who + c.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {c.who} · {lang === "id" ? c.id : c.en}
                      </p>
                      <p className="font-mono text-xs text-muted-foreground">{rp(c.amount)}</p>
                    </div>
                    {c.ok ? (
                      <span className="border border-accent/30 bg-mist-blue px-2 py-0.5 font-mono text-[11px] font-semibold text-accent">
                        {copy.approved}
                      </span>
                    ) : (
                      <button type="button" onClick={() => approve(i)} className="btn-primary px-3 py-1.5 font-mono text-xs">
                        {copy.approve}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section className="border border-border bg-card p-6">
              <h2 className="text-lg font-bold text-foreground">{copy.hrTitle}</h2>
              <div className="mt-4 divide-y divide-border">
                {staff.map((s, i) => (
                  <div key={s.name} className="flex items-center justify-between py-3">
                    <span className="text-sm font-medium text-foreground">{s.name}</span>
                    <button
                      type="button"
                      onClick={() => cycle(i)}
                      className={`px-3 py-1 font-mono text-xs font-semibold ${
                        s.st === "Hadir"
                          ? "border border-border bg-muted text-foreground"
                          : s.st === "Alpa"
                            ? "bg-amber-tint text-amber"
                            : "border border-accent/30 bg-mist-blue text-accent"
                      }`}
                    >
                      {copy.pres[s.st]}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      <section className="flex flex-wrap items-center justify-between gap-4 border border-border bg-muted p-6">
        <p className="max-w-xl text-sm text-muted-foreground">{copy.note}</p>
        <button type="button" onClick={() => onNavigate("contact", null)} className="btn-primary px-5 py-3 text-sm">
          {copy.cta}
        </button>
      </section>
    </div>
  );
}
