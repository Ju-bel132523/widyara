import { Lang } from "./i18n";

// Semua gambar WebP di folder Assets/Services dimuat otomatis.
// Nama file: <kunci>.webp (Indonesia) dan <kunci>-en.webp (Inggris, opsional).
// Jika versi Inggris belum ada, gambar Indonesia dipakai (build tidak gagal).
const IMAGES = import.meta.glob("../Assets/Services/*.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;

export function pickImage(key: string, fallbackKey: string | undefined, lang: Lang): string {
  const find = (k: string) => IMAGES[`../Assets/Services/${k}.webp`];
  const keys = fallbackKey ? [key, fallbackKey] : [key];
  for (const k of keys) {
    const en = find(`${k}-en`);
    const id = find(k);
    if (lang === "en" && en) return en;
    if (id) return id;
  }
  return "";
}
