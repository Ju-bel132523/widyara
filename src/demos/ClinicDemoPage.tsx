import { FormEvent, useState } from "react";
import { DemoSlug, PageRoute } from "../App";
import { Lang } from "../data/i18n";

interface QueueItem {
  id: number;
  code: string;
  patient: string;
  poli: string;
  status: "Menunggu" | "Diperiksa" | "Selesai";
}

interface ClinicDemoPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: DemoSlug | null) => void;
}

const INITIAL_QUEUE: QueueItem[] = [
  { id: 1, code: "A-01", patient: "Rina Kusuma", poli: "Poli Umum", status: "Diperiksa" },
  { id: 2, code: "A-02", patient: "Budi Santoso", poli: "Poli Gigi", status: "Menunggu" },
  { id: 3, code: "A-03", patient: "Siti Aminah", poli: "Poli Umum", status: "Selesai" },
];

export function ClinicDemoPage({ lang, onNavigate }: ClinicDemoPageProps) {
  const [queue, setQueue] = useState<QueueItem[]>(INITIAL_QUEUE);
  const [patientName, setPatientName] = useState("");
  const [poli, setPoli] = useState("Poli Umum");

  const copy = {
    id: {
      backHub: "← Kembali ke Katalog Demo",
      badge: "Demo Sistem Klinik • /demo/klinik",
      title: "Simulasi Antrean & Status Pasien Klinik",
      subtitle:
        "Tambah nomor antrean pasien baru, pilih poli tujuan, dan ubah status pemeriksaan secara langsung.",
      addQueueTitle: "Tambah Antrean Pasien",
      patientPh: "Nama pasien",
      addQueueBtn: "+ Tambah Antrean",
      queueTitle: "Daftar Antrean Hari Ini",
    },
    en: {
      backHub: "← Back to Demo Catalog",
      badge: "Clinic System Demo • /demo/klinik",
      title: "Clinic Queue & Visit Status Simulation",
      subtitle:
        "Add new patient queue numbers, choose a polyclinic, and cycle visit statuses interactively.",
      addQueueTitle: "Add Patient Queue",
      patientPh: "Patient name",
      addQueueBtn: "+ Add Queue",
      queueTitle: "Today's Queue",
    },
  }[lang];

  const handleAddQueue = (e: FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;
    const nextNum = queue.length + 1;
    setQueue((prev) => [
      ...prev,
      {
        id: Date.now(),
        code: `A-0${nextNum}`,
        patient: patientName.trim(),
        poli,
        status: "Menunggu",
      },
    ]);
    setPatientName("");
  };

  const cycleQueueStatus = (id: number) => {
    const order: QueueItem["status"][] = ["Menunggu", "Diperiksa", "Selesai"];
    setQueue((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextIdx = (order.indexOf(item.status) + 1) % order.length;
        return { ...item, status: order[nextIdx] };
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
          onSubmit={handleAddQueue}
          className="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs"
        >
          <h2 className="text-lg font-bold text-slate-900">{copy.addQueueTitle}</h2>
          <input
            type="text"
            required
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder={copy.patientPh}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900"
          />
          <select
            value={poli}
            onChange={(e) => setPoli(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900"
          >
            <option value="Poli Umum">Poli Umum</option>
            <option value="Poli Gigi">Poli Gigi</option>
            <option value="Poli Anak">Poli Anak</option>
          </select>
          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-blue-700 via-teal-600 to-emerald-600 px-4 py-2.5 text-sm font-semibold text-white"
          >
            {copy.addQueueBtn}
          </button>
        </form>

        <section className="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-2">
          <h2 className="text-lg font-bold text-slate-900">{copy.queueTitle}</h2>
          <div className="space-y-2.5">
            {queue.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-4"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-teal-700">
                    {item.code}
                  </span>
                  <p className="text-sm font-bold text-slate-900">{item.patient}</p>
                  <p className="text-xs text-slate-500">{item.poli}</p>
                </div>
                <button
                  type="button"
                  onClick={() => cycleQueueStatus(item.id)}
                  className="rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-teal-600 hover:text-teal-700"
                >
                  {item.status} ↻
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
