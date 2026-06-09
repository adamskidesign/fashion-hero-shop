"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const stats = [
  { label: "Zamówienia", value: "1 240" },
  { label: "Zwroty", value: "38%" },
  { label: "Przychód", value: "24 800 zł" },
];

const products = [
  { name: "Cloud Runner", sku: "WR-001", returnRate: "32%", image: "/images/products/product-1.jpg" },
  { name: "Trail Pacer", sku: "TD-002", returnRate: "41%", image: "/images/products/product-2.jpg" },
  { name: "Pullover Hoodie", sku: "TL-003", returnRate: "29%", image: "/images/products/product-3.jpg" },
];

export function SellerDashboardClient() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function openModal() {
    setOpen(true);
    setEmail("");
    setEmailError("");
    setSubmitted(false);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setEmailError("Podaj poprawny adres email.");
      return;
    }
    setEmailError("");
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-[oklch(0.92_0.012_80)]">

      {/* ── sidebar + main layout ── */}
      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-12 flex gap-12">

        {/* Sidebar */}
        <aside className="hidden md:block w-44 shrink-0">
          <p className="text-[10px] uppercase tracking-[0.8px] text-[oklch(0.55_0.015_60)] mb-4">
            Konto
          </p>
          <ul className="space-y-3 text-[13px]">
            <li>
              <span className="text-[oklch(0.25_0.01_60)] font-medium cursor-default">Dashboard</span>
            </li>
            {["Profil", "Produkty", "Statystyki", "Ustawienia"].map((item) => (
              <li key={item}>
                <span className="text-[oklch(0.55_0.015_60)] hover:text-[oklch(0.25_0.01_60)] transition-colors cursor-pointer">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main content */}
        <main className="flex-1 max-w-3xl">

          {/* Breadcrumb */}
          <nav className="text-[11px] text-[oklch(0.55_0.015_60)] mb-8 tracking-wide">
            <Link href="/" className="hover:text-[oklch(0.25_0.01_60)] transition-colors">
              Strona główna
            </Link>
            <span className="mx-1.5">/</span>
            <span className="text-[oklch(0.25_0.01_60)]">Panel sprzedawcy</span>
          </nav>

          {/* Greeting */}
          <div className="flex items-center gap-4 mb-2">
            <div
              className="w-11 h-11 rounded-full border border-[oklch(0.25_0.01_60)] flex items-center justify-center text-[13px] font-medium text-[oklch(0.25_0.01_60)]"
              style={{ background: "oklch(0.94 0.018 80)" }}
              aria-hidden
            >
              DA
            </div>
            <h1 className="text-2xl font-light text-[oklch(0.25_0.01_60)]">Cześć, Dawid</h1>
          </div>
          <p className="text-[13px] text-[oklch(0.55_0.015_60)] mb-10">
            Witaj z powrotem w panelu sprzedawcy FashionHero.
          </p>

          {/* ── Nowe narzędzia ── */}
          <section className="mb-10">
            <h2 className="text-[12px] font-medium uppercase tracking-[0.8px] text-[oklch(0.25_0.01_60)] mb-4 pb-2 border-b border-black/10">
              Nowe narzędzia
            </h2>

            <div className="relative border border-black/15 rounded-md bg-white/40 overflow-hidden grid grid-cols-1 md:grid-cols-2">
              {/* Badge */}
              <span
                className="absolute top-4 right-4 text-[10px] uppercase tracking-[0.8px] font-semibold z-10"
                style={{ color: "#C9A84C" }}
              >
                NOWE
              </span>

              {/* Illustration */}
              <div className="relative flex items-center justify-center p-8 min-h-[220px]">
                <svg
                  viewBox="0 0 320 220"
                  className="absolute inset-0 w-full h-full"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden
                >
                  <defs>
                    <linearGradient id="analyticsBg" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FBF5E8" />
                      <stop offset="100%" stopColor="#F5E9C8" />
                    </linearGradient>
                  </defs>
                  <rect width="320" height="220" fill="url(#analyticsBg)" />
                  <circle cx="60" cy="50" r="40" fill="#ffffff" opacity="0.3" />
                  <circle cx="280" cy="180" r="55" fill="#ffffff" opacity="0.2" />
                </svg>
                <svg
                  width="140"
                  height="110"
                  viewBox="0 0 140 110"
                  className="relative"
                  aria-hidden
                  style={{ filter: "drop-shadow(0 6px 14px rgba(100,70,0,0.15))" }}
                >
                  <rect x="8"   y="62" width="22" height="40" rx="3" fill="#C9A84C" opacity="0.55" />
                  <rect x="36"  y="42" width="22" height="60" rx="3" fill="#C9A84C" opacity="0.75" />
                  <rect x="64"  y="22" width="22" height="80" rx="3" fill="#C9A84C" />
                  <rect x="92"  y="48" width="22" height="54" rx="3" fill="#C9A84C" opacity="0.65" />
                  <rect x="120" y="34" width="22" height="68" rx="3" fill="#C9A84C" opacity="0.85" />
                  <polyline
                    points="19,60 47,40 75,20 103,46 131,32"
                    stroke="#1a1a1a"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  {[
                    [19, 60], [47, 40], [75, 20], [103, 46], [131, 32],
                  ].map(([cx, cy]) => (
                    <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.5" fill="#1a1a1a" />
                  ))}
                </svg>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <h3 className="text-[18px] font-light text-[oklch(0.25_0.01_60)] mb-3">
                  Analityka produktów
                </h3>
                <p className="text-[13px] text-[oklch(0.55_0.015_60)] leading-relaxed mb-5">
                  Sprawdź, które produkty sprzedają się najlepiej, skąd przychodzą Twoi klienci
                  i jak zwiększyć przychody dzięki danym w czasie rzeczywistym.
                </p>
                <button
                  type="button"
                  onClick={openModal}
                  className="inline-flex items-center justify-center rounded-full px-6 py-3 text-[12px] uppercase tracking-[0.8px] font-semibold text-white transition-opacity hover:opacity-85 cursor-pointer"
                  style={{ backgroundColor: "#C9A84C" }}
                >
                  Aktywuj Analytics
                </button>
              </div>
            </div>
          </section>

          {/* ── Statystyki ── */}
          <section className="mb-10">
            <h2 className="text-[12px] font-medium uppercase tracking-[0.8px] text-[oklch(0.25_0.01_60)] mb-4 pb-2 border-b border-black/10">
              Statystyki
            </h2>
            <div className="flex flex-wrap gap-x-10 gap-y-4 py-2">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-[10px] uppercase tracking-[0.8px] text-[oklch(0.55_0.015_60)] mb-1">
                    {s.label}
                  </p>
                  <p className="text-[15px] text-[oklch(0.25_0.01_60)] font-medium">{s.value}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── Moje produkty ── */}
          <section className="mb-10">
            <h2 className="text-[12px] font-medium uppercase tracking-[0.8px] text-[oklch(0.25_0.01_60)] mb-4 pb-2 border-b border-black/10">
              Moje produkty
            </h2>
            <div className="space-y-0">
              {products.map((p) => (
                <div
                  key={p.sku}
                  className="flex items-center justify-between py-3 border-b border-black/5"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative w-14 h-14 rounded-full border border-black/15 overflow-hidden shrink-0 bg-white">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>
                    <div>
                      <p className="text-[13px] font-medium text-[oklch(0.25_0.01_60)]">{p.name}</p>
                      <p className="text-[12px] text-[oklch(0.55_0.015_60)]">SKU: {p.sku}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[13px] text-[oklch(0.25_0.01_60)]">Zwroty: {p.returnRate}</p>
                    <p className="text-[11px] font-medium" style={{ color: "oklch(0.5 0.08 150)" }}>
                      Na stanie — gotowy do wysyłki
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </main>
      </div>

      {/* ── Modal ── */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center px-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-[oklch(0.92_0.012_80)] max-w-md w-full p-8 rounded-md"
            onClick={(e) => e.stopPropagation()}
          >
            {!submitted ? (
              <>
                <h3 className="text-[20px] font-light text-[oklch(0.25_0.01_60)] mb-3">
                  Analytics w przygotowaniu
                </h3>
                <p className="text-[13px] text-[oklch(0.55_0.015_60)] mb-6 leading-relaxed">
                  Pracujemy nad narzędziem analitycznym specjalnie dla sprzedawców FashionHero.
                  Zostaw swój email — poinformujemy Cię jako pierwszego, gdy będzie gotowe.
                </p>
                <form onSubmit={handleSubmit}>
                  <label
                    htmlFor="analytics-email"
                    className="block text-[11px] font-medium uppercase tracking-[0.8px] text-[oklch(0.25_0.01_60)] mb-1.5"
                  >
                    Adres email
                  </label>
                  <input
                    id="analytics-email"
                    type="text"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setEmailError("");
                    }}
                    placeholder="ty@sklep.pl"
                    className="w-full border rounded px-3 py-2.5 text-[14px] text-[oklch(0.25_0.01_60)] outline-none transition-colors mb-1 bg-transparent"
                    style={{ borderColor: emailError ? "#ef4444" : "rgba(0,0,0,0.15)" }}
                  />
                  {emailError && (
                    <p className="text-[12px] mb-4" style={{ color: "#ef4444" }}>
                      {emailError}
                    </p>
                  )}
                  {!emailError && <div className="mb-5" />}
                  <button
                    type="submit"
                    id="analytics-waitlist-submit"
                    className="w-full inline-flex items-center justify-center rounded-full px-6 py-3 text-[12px] uppercase tracking-[0.8px] font-semibold text-white hover:opacity-85 transition-opacity cursor-pointer"
                    style={{ backgroundColor: "#C9A84C" }}
                  >
                    Powiadom mnie
                  </button>
                </form>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="block mx-auto mt-4 text-[13px] text-[oklch(0.55_0.015_60)] underline hover:text-[oklch(0.25_0.01_60)] transition-colors cursor-pointer"
                >
                  Może później
                </button>
              </>
            ) : (
              <>
                <div className="text-4xl mb-4">🎉</div>
                <h3 className="text-[20px] font-light text-[oklch(0.25_0.01_60)] mb-3">
                  Dzięki! Odezwiemy się wkrótce
                </h3>
                <p className="text-[13px] text-[oklch(0.55_0.015_60)] mb-6 leading-relaxed">
                  Damy Ci znać, gdy Analytics będzie gotowe. Bądź pierwszy!
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center rounded-full border border-[oklch(0.25_0.01_60)] px-6 py-3 text-[12px] uppercase tracking-[0.8px] text-[oklch(0.25_0.01_60)] hover:bg-[oklch(0.25_0.01_60)] hover:text-[oklch(0.92_0.012_80)] transition-colors cursor-pointer"
                >
                  Zamknij
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
