import { PageRoute } from "../components/Navbar";
import { Lang } from "../data/i18n";
import { DemoSlug } from "../App";

interface CaseStudiesPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: DemoSlug | null) => void;
}

export function CaseStudiesPage({ lang, onNavigate }: CaseStudiesPageProps) {
  const copy = {
    id: {
      badge: "Studi Kasus Simulasi",
      title: "Bagaimana Sistem Bekerja di Usaha Nyata",
      subtitle:
        "Contoh skenario yang kami simulasikan berdasarkan alur kerja umum UMKM. Semua data di bawah adalah ilustrasi, bukan klien nyata. Anda bisa langsung coba demonya.",
      back: "← Kembali ke Beranda",
      tryDemo: "Coba Demo",
      note: "Catatan: Ini simulasi untuk menunjukkan cara sistem bekerja, bukan testimoni klien.",
      cases: [
        {
          tag: "Retail & Toko",
          title: "Toko Sparepart Maju Teknik",
          problem:
            "Stok sparepart dicatat di buku, sering selisih saat stok opname. PO ke supplier juga masih via chat.",
          solution:
            "Mini ERP dengan modul Gudang & Sparepart: stok real-time, indikator stok rendah, dan PO tercatat rapi.",
          result:
            "Pemilik bisa lihat stok kapan saja, PO terpantau statusnya (Draft/Dikirim/Diterima), dan nggak ada lagi kejadian stok habis saat ada order.",
          slug: "erp" as DemoSlug,
        },
        {
          tag: "Kafe & F&B",
          title: "Kafe Kopi Senja",
          problem:
            "Kasir masih pakai catatan manual, sering salah hitung total, dan stok bahan nggak tercatat.",
          solution:
            "Aplikasi Kasir POS dengan katalog produk, keranjang, pilihan metode bayar, dan pemotongan stok otomatis.",
          result:
            "Transaksi tercatat dengan nomor invoice berurutan, stok berkurang otomatis tiap penjualan, dan laporan bisa dicek ulang.",
          slug: "kasir-pos" as DemoSlug,
        },
        {
          tag: "Kesehatan",
          title: "Klinik Pratama Sehat Bersama",
          problem:
            "Antrean pasien dicatat di papan tulis, sering bentrok antara Poli Umum dan Poli Gigi.",
          solution:
            "Sistem Manajemen Klinik dengan nomor antrean per poli dan status pasien (Menunggu → Diperiksa → Selesai).",
          result:
            "Petugas bisa atur antrean per poli, pasien tahu urutannya, dan status pemeriksaan terpantau jelas.",
          slug: "klinik" as DemoSlug,
        },
        {
          tag: "SDM & Operasional",
          title: "CV Karya Mandiri",
          problem:
            "Absensi dan cuti karyawan dicatat di spreadsheet terpisah, sering lupa update.",
          solution:
            "HRIS dengan direktori karyawan, status kehadiran (Hadir/WFH/Cuti), dan ringkasan per divisi.",
          result:
            "Tim bisa update status harian sendiri, manajer lihat ringkasan tanpa buka banyak file, dan pengajuan cuti lebih tertib.",
          slug: "hris" as DemoSlug,
        },
      ],
    },
    en: {
      badge: "Simulated Case Studies",
      title: "How the System Works in Real Businesses",
      subtitle:
        "Sample scenarios simulated based on common SME workflows. All data below is illustrative, not real clients. You can try the demos directly.",
      back: "← Back to Home",
      tryDemo: "Try Demo",
      note: "Note: These are simulations showing how the system works, not client testimonials.",
      cases: [
        {
          tag: "Retail & Store",
          title: "Maju Teknik Sparepart Store",
          problem:
            "Sparepart stock was tracked in notebooks and often mismatched during stocktaking. Purchase orders were handled via chat.",
          solution:
            "Mini ERP with Warehouse & Sparepart module: real-time stock, low-stock indicators, and structured PO tracking.",
          result:
            "Owner can check stock anytime, PO status (Draft/Sent/Received) is visible, and no more out-of-stock surprises during orders.",
          slug: "erp" as DemoSlug,
        },
        {
          tag: "Cafe & F&B",
          title: "Kopi Senja Cafe",
          problem:
            "Cashier used manual notes, frequently miscalculated totals, and ingredient stock was untracked.",
          solution:
            "POS cashier app with product catalog, cart, payment method options, and automatic stock deduction.",
          result:
            "Transactions are recorded with sequential invoice numbers, stock deducts automatically on each sale, and reports can be reviewed.",
          slug: "kasir-pos" as DemoSlug,
        },
        {
          tag: "Healthcare",
          title: "Sehat Bersama Clinic",
          problem:
            "Patient queue was tracked on a whiteboard, causing clashes between General and Dental Poly.",
          solution:
            "Clinic Management System with per-poly queue numbers and patient status (Waiting → In Exam → Done).",
          result:
            "Staff can manage queues per poly, patients know their order, and exam status is clearly tracked.",
          slug: "klinik" as DemoSlug,
        },
        {
          tag: "HR & Operations",
          title: "Karya Mandiri CV",
          problem:
            "Employee attendance and leave were tracked in separate spreadsheets, often out of date.",
          solution:
            "HRIS with employee directory, attendance status (Present/WFH/Leave), and per-division summary.",
          result:
            "Team members update their own status daily, managers see summaries without opening multiple files, and leave requests are more organized.",
          slug: "hris" as DemoSlug,
        },
      ],
    },
  }[lang];

  return (
    <div className="space-y-9">
      <button
        type="button"
        onClick={() => onNavigate("home")}
        className="rounded-sm border border-border bg-card px-4 py-2 text-sm font-medium text-foreground/90 transition hover:border-foreground"
      >
        {copy.back}
      </button>

      <section className="rounded-lg border border-border bg-card p-7 sm:p-10">
        <span className="inline-block rounded-sm border border-accent/30 bg-mist-blue px-3.5 py-1 text-xs font-medium text-accent font-mono uppercase">
          {copy.badge}
        </span>
        <h1 className="mt-4 text-[25px] leading-[30px] font-bold text-foreground sm:text-[40px] sm:leading-[48px]">
          {copy.title}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground">
          {copy.subtitle}
        </p>
        <p className="mt-4 text-xs text-muted-foreground font-mono">
          {copy.note}
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        {copy.cases.map((item) => (
          <article
            key={item.title}
            className="flex flex-col rounded-lg border border-border bg-card p-6 transition hover:border-accent"
          >
            <span className="inline-block w-fit rounded-sm bg-muted px-2.5 py-1 text-xs font-medium text-accent font-mono">
              {item.tag}
            </span>
            <h2 className="mt-3 text-xl font-bold text-foreground">
              {item.title}
            </h2>

            <div className="mt-4 space-y-3 text-sm leading-relaxed">
              <div>
                <p className="font-semibold text-foreground">
                  {lang === "id" ? "Masalah" : "Problem"}
                </p>
                <p className="text-muted-foreground">{item.problem}</p>
              </div>
              <div>
                <p className="font-semibold text-foreground">
                  {lang === "id" ? "Solusi" : "Solution"}
                </p>
                <p className="text-muted-foreground">{item.solution}</p>
              </div>
              <div>
                <p className="font-semibold text-foreground">
                  {lang === "id" ? "Hasil" : "Result"}
                </p>
                <p className="text-muted-foreground">{item.result}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate("demo", item.slug)}
              className="mt-6 w-full rounded-sm bg-accent px-4 py-3 text-sm font-medium text-white transition hover:bg-accent/85"
            >
              {copy.tryDemo} → /demo/{item.slug}
            </button>
          </article>
        ))}
      </section>
    </div>
  );
}
