"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { auth } from "@/lib/supabaseClient";
import Image from "next/image";

export default function PassPage() {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    auth.getUser().then(({ data, error }) => {
      if (error) return;
      const user = data?.user;
      const meta = user?.user_metadata;
      setUserName(meta?.full_name || user?.email?.split("@")[0] || "Usuario");
    });
  }, []);

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans pb-24">
      <header className="fixed top-0 left-0 w-full z-50 bg-surface flex items-center px-5 h-16 border-b border-muted/30">
        <Link href="/home" className="text-on-surface-variant hover:text-gold transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h1 className="text-lg font-bold text-gold tracking-[0.2em] uppercase ml-4">Rubén Pass</h1>
      </header>

      <main className="pt-20 px-5 max-w-lg mx-auto">
        <div className="relative bg-gradient-to-br from-zinc-900 to-black border-2 border-gold p-8 mb-8 overflow-hidden rounded-2xl gold-glow min-h-[200px]">
          <Image
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80"
            alt="Rubén Pass VIP card"
            fill
            priority
            className="object-cover opacity-40 z-0"
          />
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-[10px] font-bold text-gold tracking-[0.2em] uppercase">BARBERÍA RUBÉN</p>
                <p className="text-sm font-bold text-gold tracking-[0.15em] uppercase">Pass</p>
              </div>
              <span className="material-symbols-outlined text-gold">military_tech</span>
            </div>
            <div className="mb-6">
              <p className="text-lg font-bold text-white mb-1">{userName}</p>
              <p className="text-xs text-gold/60">Expira: 30/06/2027</p>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="flex-1 h-1 bg-gold/30 overflow-hidden">
                    <div className="h-full w-3/4 bg-gold" />
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-gold/60 font-mono">•••• 4582</p>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-xs font-bold text-gold tracking-[0.1em] uppercase mb-4">Beneficios</h3>
          <div className="space-y-3">
            {[
              { image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=100&q=80", label: "Cortes ilimitados", desc: "Hasta 4 por mes" },
              { image: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?w=100&q=80", label: "Barba incluida", desc: "En cada visita" },
              { image: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=100&q=80", label: "Prioridad en reservas", desc: "Acceso anticipado" },
              { image: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=100&q=80", label: "10% en productos", desc: "Descuento exclusivo" },
            ].map((b, i) => (
              <div key={i} className="flex items-center gap-4 bg-[#1A1A1A] border border-gold/20 p-3 rounded-xl">
                <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-gold/25 bg-zinc-800">
                  <Image
                    src={b.image}
                    alt={b.label}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface">{b.label}</p>
                  <p className="text-xs text-on-surface-variant/60">{b.desc}</p>
                </div>
                <span className="ml-auto material-symbols-outlined text-gold text-sm">check_circle</span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mb-6">
          <p className="text-3xl font-bold text-gold">$29.99</p>
          <p className="text-xs text-on-surface-variant/60 mt-1">/mes — Cancela cuando quieras</p>
        </div>

        <button className="w-full py-4 bg-gold text-black text-xs font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,215,0,0.15)]">
          Pass Activo ✓
        </button>
      </main>

      <nav className="fixed bottom-0 left-0 w-full z-50 bg-surface-container flex justify-around items-center px-4 py-3 border-t border-gold/30">
        {[
          { icon: "home", label: "Inicio", href: "/home" },
          { icon: "content_cut", label: "Servicios", href: "/servicios" },
          { icon: "style", label: "Lookbook", href: "/galeria" },
          { icon: "military_tech", label: "Club", href: "/pass", active: true },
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
