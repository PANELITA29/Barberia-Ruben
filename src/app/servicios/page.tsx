"use client";

import Link from "next/link";
import Image from "next/image";
import { services } from "@/lib/data";

export default function ServiciosPage() {
  return (
    <div className="min-h-screen bg-background text-on-surface font-sans pb-24">
      <header className="fixed top-0 left-0 w-full z-50 bg-surface flex items-center px-5 h-16 border-b border-muted/30">
        <Link href="/home" className="text-on-surface-variant hover:text-gold transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h1 className="text-lg font-bold text-gold tracking-[0.2em] uppercase ml-4">Servicios</h1>
      </header>

      <main className="pt-20 px-5 max-w-lg mx-auto">
        <div className="mb-5">
          <div className="flex border border-gold/30 px-4 py-3 items-center gap-3 rounded-full">
            <span className="material-symbols-outlined text-gold/60">search</span>
            <input
              type="text"
              placeholder="Buscar corte..."
              className="bg-transparent text-on-surface w-full focus:outline-none text-sm placeholder:text-on-surface-variant/30"
            />
          </div>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 hide-scrollbar">
          {["Populares", "Clásicos", "Modernos", "Barba", "Tratamientos"].map((cat, i) => (
            <button
              key={i}
              className={`px-5 py-2 text-xs font-bold uppercase tracking-[0.1em] border whitespace-nowrap transition-colors rounded-full ${
                i === 0 ? "bg-gold text-black border-gold" : "border-gold/30 text-gold hover:bg-gold/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {services.map((s) => (
            <Link
              key={s.id}
              href={`/servicios/${s.id}`}
              className="bg-[#1A1A1A] border border-gold/30 p-5 flex flex-col items-center justify-center text-center hover:border-gold transition-all duration-300 gap-3 relative rounded-[24px] overflow-hidden min-h-[140px]"
            >
              <Image
                src={s.image}
                alt={s.name}
                fill
                className="object-cover opacity-20 z-0"
              />
              <div className="absolute inset-0 bg-black/40 z-0" />
              {s.popular && (
                <span className="absolute top-2 right-2 text-[8px] font-bold text-gold tracking-[0.1em] uppercase px-2 py-0.5 rounded-full bg-gold/35 z-10">POPULAR</span>
              )}
              <p className="text-xs font-bold uppercase tracking-[0.1em] z-10 text-white">{s.name}</p>
              <div className="flex items-center gap-2 z-10">
                <span className="text-sm font-bold text-gold">{s.price}</span>
                <span className="text-[10px] text-on-surface-variant/80">{s.duration}</span>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <NavBar />
    </div>
  );
}

function NavBar() {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 bg-surface-container flex justify-around items-center px-4 py-3 border-t border-gold/30">
      {[
        { icon: "home", label: "Inicio", href: "/home" },
        { icon: "content_cut", label: "Servicios", href: "/servicios", active: true },
        { icon: "style", label: "Lookbook", href: "/galeria" },
        { icon: "military_tech", label: "Club", href: "/pass" },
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
  );
}
