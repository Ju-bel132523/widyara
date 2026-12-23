import { FormEvent, useEffect, useState } from "react";
import { DemoSlug, PageRoute } from "../App";
import { Lang } from "../data/i18n";

interface PosProduct {
  id: number;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
}

interface CartEntry {
  product: PosProduct;
  qty: number;
}

interface PosDemoPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, slug?: DemoSlug | null) => void;
}

const FALLBACK_PRODUCTS: PosProduct[] = [
  { id: 1, sku: "KOP-01", name: "Kopi Susu Gula Aren", category: "Minuman", price: 18000, stock: 25 },
  { id: 2, sku: "ROT-02", name: "Toast Cokelat Keju", category: "Makanan", price: 22000, stock: 18 },
  { id: 3, sku: "AIR-03", name: "Mineral Water 600ml", category: "Minuman", price: 6000, stock: 40 },
  { id: 4, sku: "SNK-04", name: "Croissant Butter", category: "Makanan", price: 24000, stock: 12 },
];

function formatRp(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function PosDemoPage({ lang, onNavigate }: PosDemoPageProps) {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("demo");
  const [password, setPassword] = useState("demo");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const [products, setProducts] = useState<PosProduct[]>(FALLBACK_PRODUCTS);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [paymentMethod, setPaymentMethod] = useState("QRIS");
  const [checkingOut, setCheckingOut] = useState(false);
  const [receipt, setReceipt] = useState<{
    invoiceNo: string;
    total: number;
    method: string;
  } | null>(null);
  const [resetting, setResetting] = useState(false);

  const copy = {
    id: {
      backHub: "← Kembali ke Katalog Demo",
      badge: "Demo Kasir POS • /demo/kasir-pos",
      loginTitle: "Login Operator Kasir Demo",
      loginDesc:
        "Masuk menggunakan akun demo untuk menguji keranjang belanja, metode bayar, dan pemotongan stok di D1.",
      userLabel: "Username",
      passLabel: "Password",
      hint: "Gunakan kredensial: demo / demo",
      loginBtn: "Masuk ke Kasir",
      loggingIn: "Memverifikasi...",
      logoutBtn: "Keluar Demo",
      resetBtn: "Reset Stok Demo",
      resetting: "Mereset...",
      catalogTitle: "Katalog Produk",
      stockLabel: "Stok",
      addBtn: "+ Keranjang",
      cartTitle: "Keranjang & Pembayaran",
      emptyCart: "Belum ada item di keranjang.",
      payMethod: "Metode Pembayaran",
      totalLabel: "Total Tagihan",
      checkoutBtn: "Proses Transaksi",
      checkoutBusy: "Menyimpan...",
      paidMsg: "Transaksi berhasil dicatat!",
      invoiceLabel: "No. Invoice",
    },
    en: {
      backHub: "← Back to Demo Catalog",
      badge: "POS Demo • /demo/kasir-pos",
      loginTitle: "Demo Cashier Operator Login",
      loginDesc:
        "Sign in with the demo account to test the cart, payment methods, and stock deduction in D1.",
      userLabel: "Username",
      passLabel: "Password",
      hint: "Use credentials: demo / demo",
      loginBtn: "Sign In to POS",
      loggingIn: "Signing in...",
      logoutBtn: "Sign Out",
      resetBtn: "Reset Demo Stock",
      resetting: "Resetting...",
      catalogTitle: "Product Catalog",
      stockLabel: "Stock",
      addBtn: "+ Add",
      cartTitle: "Cart & Checkout",
      emptyCart: "Cart is currently empty.",
      payMethod: "Payment Method",
      totalLabel: "Total Amount",
      checkoutBtn: "Complete Checkout",
      checkoutBusy: "Processing...",
      paidMsg: "Transaction completed!",
      invoiceLabel: "Invoice No.",
    },
  }[lang];

  const loadProducts = async () => {
    setLoadingProducts(true);
    try {
      const res = await fetch("/api/pos/products");
      const data = (await res.json()) as { success?: boolean; products?: PosProduct[] };
      if (res.ok && data.success && Array.isArray(data.products) && data.products.length > 0) {
        setProducts(data.products);
      }
    } catch {
      // Gunakan FALLBACK_PRODUCTS bila endpoint lokal belum aktif
    } finally {
      setLoadingProducts(false);
    }
  };

  useEffect(() => {
    if (loggedIn) {
      void loadProducts();
    }
  }, [loggedIn]);

  const handleResetDemo = async () => {
    if (
      !window.confirm(
        lang === "id"
          ? "Reset semua stok dan transaksi demo?"
          : "Reset all demo stock and transactions?"
      )
    )
      return;
    setResetting(true);
    try {
      const res = await fetch("/api/pos/reset", { method: "POST" });
      if (res.ok) {
        setCart([]);
        setReceipt(null);
        await loadProducts();
      }
    } finally {
      setResetting(false);
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError(null);

    try {
      const res = await fetch("/api/auth-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json()) as { authenticated?: boolean; message?: string };

      if (res.ok && data.authenticated) {
        setLoggedIn(true);
      } else {
        setLoginError(data.message || "Login gagal. Gunakan demo / demo.");
      }
    } catch {
      if (username.trim().toLowerCase() === "demo" && password.trim() === "demo") {
        setLoggedIn(true);
      } else {
        setLoginError("Gagal menghubungi server. Gunakan demo / demo.");
      }
    } finally {
      setLoginLoading(false);
    }
  };

  const addToCart = (product: PosProduct) => {
    setReceipt(null);
    if (product.stock <= 0) return;

    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        if (existing.qty >= product.stock) return prev;
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const updateQty = (productId: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id !== productId) return item;
          const nextQty = item.qty + delta;
          if (nextQty <= 0) return null;
          if (nextQty > item.product.stock) return item;
          return { ...item, qty: nextQty };
        })
        .filter((x): x is CartEntry => x !== null)
    );
  };

  const totalAmount = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  const handleCheckout = async () => {
    if (!cart.length) return;
    setCheckingOut(true);

    const payloadItems = cart.map((c) => ({
      id: c.product.id,
      name: c.product.name,
      price: c.product.price,
      qty: c.qty,
    }));

    try {
      const res = await fetch("/api/pos/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: payloadItems,
          payment_method: paymentMethod,
        }),
      });
      const data = (await res.json()) as {
        success?: boolean;
        invoice_no?: string;
        total_amount?: number;
        payment_method?: string;
      };

      setReceipt({
        invoiceNo: data.invoice_no || `INV-${Date.now()}`,
        total: data.total_amount ?? totalAmount,
        method: data.payment_method || paymentMethod,
      });
      setCart([]);
      await loadProducts();
    } catch {
      setProducts((prev) =>
        prev.map((p) => {
          const bought = cart.find((c) => c.product.id === p.id);
          return bought ? { ...p, stock: Math.max(0, p.stock - bought.qty) } : p;
        })
      );
      setReceipt({
        invoiceNo: `INV-${Date.now()}`,
        total: totalAmount,
        method: paymentMethod,
      });
      setCart([]);
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate("demo", null)}
          className="min-h-[44px] rounded-sm border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground/90 transition hover:border-foreground"
        >
          {copy.backHub}
        </button>

        <span className="rounded-sm border border-accent/30 bg-mist-blue px-3.5 py-1 text-xs font-medium text-accent font-mono uppercase">
          {copy.badge}
        </span>
      </div>

      {!loggedIn ? (
        <section className="mx-auto max-w-md rounded-lg border border-border bg-card p-7 sm:p-8">
          <h1 className="text-2xl font-bold text-foreground">{copy.loginTitle}</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy.loginDesc}</p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground">
                {copy.userLabel}
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-sm border border-border bg-muted px-3.5 py-3 text-base text-foreground outline-none focus:border-accent focus:bg-muted sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground">
                {copy.passLabel}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-sm border border-border bg-muted px-3.5 py-3 text-base text-foreground outline-none focus:border-accent focus:bg-muted sm:text-sm"
              />
            </div>

            <p className="rounded-sm bg-muted px-3.5 py-2 text-xs font-medium text-muted-foreground font-mono">
              {copy.hint}
            </p>

            {loginError && (
              <p className="rounded-sm border border-destructive/50 bg-destructive/10 px-3.5 py-2 text-xs font-medium text-foreground">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="min-h-[44px] w-full rounded-sm btn-primary px-4 py-3 text-sm font-medium text-white transition disabled:opacity-60"
            >
              {loginLoading ? copy.loggingIn : copy.loginBtn}
            </button>
          </form>
        </section>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <section className="space-y-4 rounded-lg border border-border bg-card p-6 lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="text-xl font-bold text-foreground">
                {copy.catalogTitle} {loadingProducts ? "• ..." : ""}
              </h1>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetDemo}
                  disabled={resetting}
                  aria-label={copy.resetBtn}
                  className="min-h-[44px] rounded-lg border border-border px-3.5 py-2 text-xs font-medium text-muted-foreground hover:bg-muted font-mono disabled:opacity-50"
                >
                  {resetting ? copy.resetting : copy.resetBtn}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLoggedIn(false);
                    setCart([]);
                    setReceipt(null);
                  }}
                  aria-label={copy.logoutBtn}
                  className="min-h-[44px] rounded-lg border border-border px-3.5 py-2 text-xs font-medium text-muted-foreground hover:bg-muted font-mono"
                >
                  {copy.logoutBtn}
                </button>
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {products.map((prod) => (
                <div
                  key={prod.id}
                  className="flex flex-col justify-between rounded-lg border border-border p-4 transition hover:border-accent"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{prod.category}</span>
                      <span className="font-mono">{prod.sku}</span>
                    </div>
                    <h2 className="mt-1.5 text-base font-bold text-foreground">
                      {prod.name}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {formatRp(prod.price)}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="text-xs text-muted-foreground">
                      {copy.stockLabel}: <strong>{prod.stock}</strong>
                    </span>
                    <button
                      type="button"
                      disabled={prod.stock <= 0}
                      onClick={() => addToCart(prod)}
                      aria-label={`${copy.addBtn} ${prod.name}`}
                      className="min-h-[44px] rounded-sm bg-accent px-4 py-2.5 text-xs font-medium text-white transition hover:bg-accent/85 disabled:opacity-40"
                    >
                      {copy.addBtn}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <aside className="space-y-4 rounded-lg border border-border bg-card p-6">
            <h2 className="text-xl font-bold text-foreground">{copy.cartTitle}</h2>

            {receipt && (
              <div className="rounded-lg border border-accent/50 bg-accent/10 p-4 text-sm text-foreground">
                <p className="font-medium">{copy.paidMsg}</p>
                <p className="mt-1 text-xs">
                  {copy.invoiceLabel}: <span className="font-mono">{receipt.invoiceNo}</span>
                </p>
                <p className="text-xs">
                  {copy.payMethod}: <strong>{receipt.method}</strong> •{" "}
                  <strong>{formatRp(receipt.total)}</strong>
                </p>
              </div>
            )}

            {cart.length === 0 ? (
              <p className="rounded-lg bg-muted p-4 text-sm text-muted-foreground">
                {copy.emptyCart}
              </p>
            ) : (
              <div className="space-y-3">
                {cart.map(({ product, qty }) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted p-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground">{product.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatRp(product.price * qty)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, -1)}
                        aria-label={`Kurangi ${product.name}`}
                        className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-card text-base font-medium text-foreground/90"
                      >
                        -
                      </button>
                      <span className="w-7 text-center text-sm font-medium">{qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, 1)}
                        aria-label={`Tambah ${product.name}`}
                        className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-card text-base font-medium text-foreground/90"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-muted-foreground">
                {copy.payMethod}
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-sm border border-border bg-muted px-3 py-2 text-sm font-medium text-foreground"
              >
                <option value="QRIS">QRIS</option>
                <option value="Tunai">Tunai / Cash</option>
                <option value="Transfer">Transfer Bank</option>
              </select>
            </div>

            <div className="flex items-center justify-between border-t border-border pt-4">
              <span className="text-sm font-medium text-muted-foreground">{copy.totalLabel}</span>
              <span className="text-lg font-medium text-foreground">
                {formatRp(totalAmount)}
              </span>
            </div>

            <button
              type="button"
              disabled={!cart.length || checkingOut}
              onClick={handleCheckout}
              className="min-h-[44px] w-full rounded-sm btn-primary px-4 py-3 text-sm font-medium text-white transition disabled:opacity-50"
            >
              {checkingOut ? copy.checkoutBusy : copy.checkoutBtn}
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
