"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

type Appointment = {
  id: string;
  service: string;
  serviceImage: string;
  barber: string;
  barberImage?: string;
  date: string;
  dateISO: string;
  time: string;
  price: number;
  duration?: string;
  status: string;
};

export default function ReservasPage() {
  const [tab, setTab] = useState<"upcoming" | "history">("upcoming");
  const [upcoming, setUpcoming] = useState<Appointment[]>([]);
  const [history, setHistory] = useState<Appointment[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored: Appointment[] = JSON.parse(localStorage.getItem("appointments") || "[]");
      const now = new Date();
      const up = stored
        .filter((a) => {
          try { return new Date(a.dateISO) >= now; } catch { return false; }
        })
        .sort((a, b) => new Date(a.dateISO).getTime() - new Date(b.dateISO).getTime());
      const hist = stored
        .filter((a) => {
          try { return new Date(a.dateISO) < now; } catch { return false; }
        })
        .sort((a, b) => new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime());
      setTimeout(() => {
        setUpcoming(up);
        setHistory(hist);
      }, 0);
    } catch {
      setTimeout(() => {
        setUpcoming([]);
        setHistory([]);
      }, 0);
    }
    setLoaded(true);
  }, []);

  const handleCancel = (id: string) => {
    try {
      const stored: Appointment[] = JSON.parse(localStorage.getItem("appointments") || "[]");
      const updated = stored.map((a) =>
        a.id === id ? { ...a, status: "cancelled" } : a
      );
      localStorage.setItem("appointments", JSON.stringify(updated));
      setUpcoming((prev) => prev.filter((a) => a.id !== id));
    } catch {/* */}
  };

  const items = tab === "upcoming" ? upcoming : history;

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans pb-24">
      <header className="fixed top-0 left-0 w-full z-50 bg-surface flex items-center px-5 h-16 border-b border-muted/30">
        <Link href="/home" className="text-on-surface-variant hover:text-gold transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h1 className="text-lg font-bold text-gold tracking-[0.2em] uppercase ml-4">Mis Reservas</h1>
        <Link
          href="/reservar"
          className="ml-auto flex items-center gap-1.5 text-[10px] font-bold text-black bg-gold px-3 py-1.5 rounded-full hover:brightness-110 transition-all tracking-wider"
        >
          <span className="material-symbols-outlined text-[14px]">add</span>
          NUEVA
        </Link>
      </header>

      <main className="pt-20 px-5 max-w-lg mx-auto">
        {/* Tabs */}
        <div className="flex mb-6 rounded-xl overflow-hidden border border-gold/20">
          <button
            onClick={() => setTab("upcoming")}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-[0.1em] transition-colors flex items-center justify-center gap-1.5 ${
              tab === "upcoming" ? "bg-gold text-black" : "text-gold hover:bg-gold/10"
            }`}
          >
            Próximas
            {upcoming.length > 0 && (
              <span className={`text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center ${
                tab === "upcoming" ? "bg-black/20 text-black" : "bg-gold/20 text-gold"
              }`}>{upcoming.length}</span>
            )}
          </button>
          <button
            onClick={() => setTab("history")}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-[0.1em] transition-colors ${
              tab === "history" ? "bg-gold text-black" : "text-gold hover:bg-gold/10"
            }`}
          >
            Historial
          </button>
        </div>

        {/* Content */}
        {!loaded ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
            <div className="w-20 h-20 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-gold text-4xl">
                {tab === "upcoming" ? "calendar_today" : "history"}
              </span>
            </div>
            <div>
              <p className="text-base font-bold text-on-surface">
                {tab === "upcoming" ? "Sin citas próximas" : "Sin historial aún"}
              </p>
              <p className="text-xs text-on-surface-variant/50 mt-1">
                {tab === "upcoming"
                  ? "Agenda tu primera cita para verla aquí"
                  : "Tus reservas completadas aparecerán aquí"}
              </p>
            </div>
            {tab === "upcoming" && (
              <Link
                href="/reservar"
                className="mt-2 px-6 py-3 bg-gold text-black text-xs font-bold uppercase tracking-widest rounded-xl hover:brightness-110 active:scale-95 transition-all"
              >
                Reservar Ahora
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 bg-[#1A1A1A] border border-gold/20 p-4 rounded-2xl hover:border-gold/40 transition-all"
              >
                <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-zinc-800 border border-gold/10">
                  <Image
                    src={item.serviceImage || "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=200&q=80"}
                    alt={item.service}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-grow min-w-0 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="min-w-0 pr-2">
                      <h3 className="font-bold text-sm truncate">{item.service}</h3>
                      <p className="text-xs text-on-surface-variant/60 mt-0.5 truncate">{item.barber}</p>
                    </div>
                    <span
                      className={`text-[9px] font-bold px-2 py-1 tracking-[0.1em] uppercase rounded-full shrink-0 ${
                        item.status === "confirmed"
                          ? "bg-gold/15 text-gold border border-gold/20"
                          : item.status === "cancelled"
                          ? "bg-red-500/10 text-red-400 border border-red-400/20"
                          : "bg-white/5 text-on-surface-variant/50 border border-white/5"
                      }`}
                    >
                      {item.status === "confirmed" ? "Confirmada" : item.status === "cancelled" ? "Cancelada" : "Completada"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-2.5">
                    <div className="flex items-center gap-3 text-[10px] text-on-surface-variant/50">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]">calendar_today</span>
                        {item.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]">schedule</span>
                        {item.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.price && (
                        <span className="text-xs font-bold text-gold">${item.price}</span>
                      )}
                      {tab === "upcoming" && item.status === "confirmed" && (
                        <button
                          onClick={() => handleCancel(item.id)}
                          className="text-[9px] font-bold text-on-surface-variant/40 border border-white/10 px-2 py-0.5 rounded-full hover:text-red-400 hover:border-red-400/30 transition-colors"
                        >
                          Cancelar
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 w-full z-50 bg-surface-container flex justify-around items-center px-4 py-3 border-t border-gold/30">
        {[
          { icon: "home", label: "Inicio", href: "/home" },
          { icon: "content_cut", label: "Servicios", href: "/servicios" },
          { icon: "style", label: "Lookbook", href: "/galeria" },
          { icon: "military_tech", label: "Club", href: "/pass" },
          { icon: "person", label: "Perfil", href: "/perfil" },
        ].map((item, i) => (
          <Link
            key={i}
            href={item.href}
            className="flex flex-col items-center justify-center text-on-surface-variant/60 hover:text-gold/80 transition-all"
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="text-[10px] font-bold mt-1 tracking-[0.1em] uppercase">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
