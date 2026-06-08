"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { services } from "@/lib/data";

type ServicioRecord = {
  id: string;
  service: string;
  serviceImage: string;
  barber: string;
  date: string;
  dateISO: string;
  time: string;
  price: number;
  status: string;
};

const SERVICES_CATALOG = services.map((s) => ({
  id: s.id, name: s.name, image: s.image, price: s.price,
}));

export default function HistorialPage() {
  const [tab, setTab] = useState<"catalogo" | "historial">("historial");
  const [records, setRecords] = useState<ServicioRecord[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored: ServicioRecord[] = JSON.parse(localStorage.getItem("appointments") || "[]");
      const sorted = stored.sort((a, b) => new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime());
      setRecords(sorted);
    } catch {
      setRecords([]);
    }
    setLoaded(true);
  }, []);

  const now = new Date();
  const completed = records.filter((r) => r.status === "completed" || new Date(r.dateISO) < now);
  const upcoming = records.filter((r) => r.status !== "cancelled" && new Date(r.dateISO) >= now);
  const cancelled = records.filter((r) => r.status === "cancelled");
  const totalSpent = completed.reduce((sum, r) => sum + (r.price || 0), 0);

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans pb-24">
      <header className="fixed top-0 left-0 w-full z-50 bg-surface flex items-center px-5 h-16 border-b border-muted/30">
        <Link href="/home" className="text-on-surface-variant hover:text-gold transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h1 className="text-lg font-bold text-gold tracking-[0.2em] uppercase ml-4">Mi Agenda</h1>
      </header>

      <main className="pt-20 px-5 max-w-lg mx-auto">
        <div className="flex mb-6 rounded-xl overflow-hidden border border-gold/20">
          <button
            onClick={() => setTab("historial")}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-[0.1em] transition-colors ${
              tab === "historial" ? "bg-gold text-black" : "text-gold hover:bg-gold/10"
            }`}
          >
            Historial
          </button>
          <button
            onClick={() => setTab("catalogo")}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-[0.1em] transition-colors ${
              tab === "catalogo" ? "bg-gold text-black" : "text-gold hover:bg-gold/10"
            }`}
          >
            Catálogo
          </button>
        </div>

        {tab === "historial" ? (
          <>
            {records.length > 0 && (
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-[#1A1A1A] border border-gold/20 p-3 text-center rounded-xl">
                  <p className="text-lg font-bold text-gold">{completed.length}</p>
                  <p className="text-[9px] text-on-surface-variant/60 font-bold tracking-[0.1em] uppercase">Completados</p>
                </div>
                <div className="bg-[#1A1A1A] border border-gold/20 p-3 text-center rounded-xl">
                  <p className="text-lg font-bold text-gold">{upcoming.length}</p>
                  <p className="text-[9px] text-on-surface-variant/60 font-bold tracking-[0.1em] uppercase">Próximos</p>
                </div>
                <div className="bg-[#1A1A1A] border border-gold/20 p-3 text-center rounded-xl">
                  <p className="text-lg font-bold text-gold">${totalSpent}</p>
                  <p className="text-[9px] text-on-surface-variant/60 font-bold tracking-[0.1em] uppercase">Gastado</p>
                </div>
              </div>
            )}

            {!loaded ? (
              <div className="flex items-center justify-center py-20">
                <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
              </div>
            ) : records.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
                <div className="w-20 h-20 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-gold text-4xl">receipt_long</span>
                </div>
                <div>
                  <p className="text-base font-bold text-on-surface">Sin registro aún</p>
                  <p className="text-xs text-on-surface-variant/50 mt-1">Tus servicios aparecerán aquí cuando reserves</p>
                </div>
                <Link
                  href="/reservar"
                  className="mt-2 px-6 py-3 bg-gold text-black text-xs font-bold uppercase tracking-widest rounded-xl hover:brightness-110 active:scale-95 transition-all"
                >
                  Reservar Ahora
                </Link>
              </div>
            ) : (
              <div className="space-y-2">
                {records.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 bg-[#1A1A1A] border border-gold/20 p-3 rounded-xl hover:border-gold/40 transition-all items-center"
                  >
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-zinc-800 border border-gold/10">
                      <Image
                        src={item.serviceImage || "/images/taper_fade.png"}
                        alt={item.service}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-bold text-sm truncate">{item.service}</h3>
                        <span className={`text-[8px] font-bold px-2 py-0.5 tracking-[0.1em] uppercase rounded-full shrink-0 ${
                          item.status === "cancelled"
                            ? "bg-red-500/10 text-red-400"
                            : new Date(item.dateISO) < now
                            ? "bg-green-500/10 text-green-400"
                            : "bg-gold/15 text-gold"
                        }`}>
                          {item.status === "cancelled" ? "Cancelado" : new Date(item.dateISO) < now ? "Completado" : "Próximo"}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-[10px] text-on-surface-variant/50 mt-1">
                        <span className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-[11px]">calendar_today</span>
                          {item.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-[11px]">schedule</span>
                          {item.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-[11px]">person</span>
                          {item.barber}
                        </span>
                      </div>
                    </div>
                    {item.price && (
                      <span className="text-xs font-bold text-gold shrink-0">${item.price}</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {SERVICES_CATALOG.map((s) => (
              <Link
                key={s.id}
                href={`/servicios/${s.id}`}
                className="bg-[#1A1A1A] border border-gold/30 p-4 flex flex-col items-center text-center hover:border-gold transition-all duration-300 gap-2 rounded-2xl overflow-hidden relative min-h-[120px]"
              >
                <Image
                  src={s.image}
                  alt={s.name}
                  fill
                  className="object-cover opacity-20 z-0"
                />
                <div className="absolute inset-0 bg-black/40 z-0" />
                <p className="text-xs font-bold uppercase tracking-[0.1em] z-10 text-white">{s.name}</p>
                <span className="text-sm font-bold text-gold z-10">{s.price}</span>
              </Link>
            ))}
          </div>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 w-full z-50 bg-surface-container flex justify-around items-center px-4 py-3 border-t border-gold/30">
        {[
          { icon: "home", label: "Inicio", href: "/home" },
          { icon: "content_cut", label: "Servicios", href: "/servicios" },
          { icon: "receipt_long", label: "Agenda", href: "/historial", active: true },
          { icon: "style", label: "Lookbook", href: "/galeria" },
          { icon: "person", label: "Perfil", href: "/perfil" },
        ].map((item, i) => (
          <Link
            key={i}
            href={item.href}
            className={`flex flex-col items-center justify-center transition-all ${
              item.active ? "text-gold font-bold scale-110" : "text-on-surface-variant/60 hover:text-gold/80"
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={item.active ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {item.icon}
            </span>
            <span className="text-[10px] font-bold mt-1 tracking-[0.1em] uppercase">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
