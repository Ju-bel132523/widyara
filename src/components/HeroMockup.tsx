import { Lang } from "../data/i18n";

const COPY = {
  id: {
    url: "widyara.my.id/demo/kasir-pos",
    products: [
      ["Kopi Susu Aren", "22.000"],
      ["Americano Iced", "18.000"],
      ["Matcha Latte", "26.000"],
      ["Croissant Butter", "24.000"],
    ],
    cart: "Keranjang",
    total: "Total",
    pay: "Bayar",
    chatTitle: "Asisten Chat 24/7",
    q: "Jam buka hari ini?",
    a: "Kami buka 08.00–21.00. Mau dibantu pesan?",
    queue: "Antrean A-003 · Menunggu",
  },
  en: {
    url: "widyara.my.id/demo/kasir-pos",
    products: [
      ["Palm Sugar Latte", "22.000"],
      ["Iced Americano", "18.000"],
      ["Matcha Latte", "26.000"],
      ["Butter Croissant", "24.000"],
    ],
    cart: "Cart",
    total: "Total",
    pay: "Pay",
    chatTitle: "24/7 Chat Assistant",
    q: "What are your hours today?",
    a: "We are open 8am–9pm. Want to place an order?",
    queue: "Queue A-003 · Waiting",
  },
};

export function HeroMockup({ lang }: { lang: Lang }) {
  const c = COPY[lang];

  return (
    <div className="relative mx-auto mt-10 w-full max-w-4xl pb-20 sm:pb-24" aria-hidden="true">
      {/* Jendela browser: demo kasir POS */}
      <div className="overflow-hidden rounded-lg border border-[#374151] bg-[#1b1b1b]">
        <div className="flex items-center gap-2 border-b border-[#374151] px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-[#4b5563]" />
          <span className="h-2 w-2 rounded-full bg-[#4b5563]" />
          <span className="h-2 w-2 rounded-full bg-[#4b5563]" />
          <span className="ml-2 flex-1 truncate rounded-sm bg-[#121212] px-3 py-1 text-left text-[11px] text-[#a0a0a0]">
            {c.url}
          </span>
        </div>

        <div className="grid grid-cols-5 gap-3 p-3 sm:gap-4 sm:p-5">
          <div className="col-span-3 grid grid-cols-2 gap-2 sm:gap-3">
            {c.products.map(([name, price]) => (
              <div key={name} className="rounded-md border border-[#374151] bg-[#121212] p-2.5 text-left sm:p-3">
                <div className="mb-2 h-10 rounded-sm bg-[#2a2a2a] sm:h-14" />
                <p className="truncate text-[11px] font-medium text-white sm:text-sm">{name}</p>
                <p className="mt-0.5 text-[10px] text-[#a0a0a0] sm:text-xs">Rp{price}</p>
              </div>
            ))}
          </div>

          <div className="col-span-2 flex flex-col rounded-md border border-[#374151] bg-[#121212] p-2.5 text-left sm:p-3">
            <p className="text-[11px] font-medium text-white sm:text-sm">{c.cart}</p>
            <div className="mt-2 space-y-1.5 text-[10px] text-[#a0a0a0] sm:text-xs">
              <div className="flex justify-between">
                <span className="truncate pr-1">{c.products[0][0]}</span>
                <span>2×</span>
              </div>
              <div className="flex justify-between">
                <span className="truncate pr-1">{c.products[3][0]}</span>
                <span>1×</span>
              </div>
            </div>
            <div className="mt-auto pt-3">
              <div className="flex justify-between border-t border-[#374151] pt-2 text-[11px] font-medium text-white sm:text-sm">
                <span>{c.total}</span>
                <span>Rp68.000</span>
              </div>
              <div className="mt-2 rounded-sm bg-[#3e6ae1] py-1.5 text-center text-[11px] font-medium text-white sm:text-xs">
                {c.pay}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* HP: chatbot dan antrean klinik */}
      <div className="absolute bottom-0 right-2 w-[40%] max-w-[190px] rounded-lg border border-[#374151] bg-[#121212] p-2.5 text-left sm:right-8 sm:p-3">
        <p className="text-[10px] font-medium text-white sm:text-xs">{c.chatTitle}</p>
        <div className="mt-2 space-y-1.5">
          <p className="ml-auto w-fit max-w-[85%] rounded-sm bg-[#2a2a2a] px-2 py-1 text-[9px] text-white sm:text-[11px]">
            {c.q}
          </p>
          <p className="w-fit max-w-[90%] rounded-sm bg-[#3e6ae1] px-2 py-1 text-[9px] text-white sm:text-[11px]">
            {c.a}
          </p>
        </div>
        <p className="mt-2 truncate border-t border-[#374151] pt-1.5 text-[9px] text-[#a0a0a0] sm:text-[10px]">
          {c.queue}
        </p>
      </div>
    </div>
  );
}
