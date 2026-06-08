"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { auth } from "@/lib/supabaseClient";
import Image from "next/image";

export default function PerfilPage() {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    auth.getUser().then(({ data, error }) => {
      if (error) return;
      const user = data?.user;
      const meta = user?.user_metadata;
      setUserName(meta?.full_name || user?.email?.split("@")[0] || "Usuario");
      setUserEmail(user?.email || "");
    });
  }, []);

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans pb-24">
      <header className="fixed top-0 left-0 w-full z-50 bg-surface flex items-center px-5 h-16 border-b border-muted/30">
        <Link href="/home" className="text-on-surface-variant hover:text-gold transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h1 className="text-lg font-bold text-gold tracking-[0.2em] uppercase ml-4">Perfil</h1>
      </header>

      <main className="pt-20 px-5 max-w-lg mx-auto">
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 rounded-full border-2 border-gold overflow-hidden mb-3 relative bg-zinc-800">
            <Image
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80"
              alt={userName}
              fill
              className="object-cover"
            />
          </div>
          <h1 className="text-xl font-bold text-gold">{userName}</h1>
          <p className="text-sm text-on-surface-variant/60">{userEmail}</p>
        </div>

        <div className="flex gap-4 mb-8">
          {[
            { value: "12", label: "Cortes" },
            { value: "4.7", label: "BarberScore" },
            { value: "Gold", label: "Membresía" },
          ].map((stat, i) => (
            <div key={i} className="flex-1 bg-[#1A1A1A] border border-gold/30 p-4 text-center">
              <p className="text-xl font-bold text-gold">{stat.value}</p>
              <p className="text-[10px] text-on-surface-variant/60 font-bold tracking-[0.1em] uppercase mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="space-y-1">
          {[
            { icon: "edit", label: "Editar Perfil", href: "/perfil/editar" },
            { icon: "receipt_long", label: "Mi Agenda", href: "/historial" },
            { icon: "notifications", label: "Notificaciones", href: "/notificaciones" },
            { icon: "credit_card", label: "Métodos de Pago", href: "#" },
            { icon: "favorite", label: "Favoritos", href: "#" },
            { icon: "help", label: "Ayuda", href: "/ayuda" },
          ].map((item, i) => (
            <Link
              key={i}
              href={item.href}
              className="flex items-center gap-4 px-4 py-4 hover:bg-white/[0.02] transition-colors border-b border-gold/5"
            >
              <span className="material-symbols-outlined text-gold">{item.icon}</span>
              <span className="flex-1 text-sm">{item.label}</span>
              <span className="material-symbols-outlined text-on-surface-variant/40 text-sm">chevron_right</span>
            </Link>
          ))}
          <button className="flex items-center gap-4 px-4 py-4 hover:bg-white/[0.02] transition-colors border-b border-gold/5 w-full text-left">
            <span className="material-symbols-outlined text-gold">logout</span>
            <span className="flex-1 text-sm">Cerrar Sesión</span>
          </button>
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 w-full z-50 bg-surface-container flex justify-around items-center px-4 py-3 border-t border-gold/30">
        {[
          { icon: "home", label: "Inicio", href: "/home" },
          { icon: "content_cut", label: "Servicios", href: "/servicios" },
          { icon: "style", label: "Lookbook", href: "/galeria" },
          { icon: "military_tech", label: "Club", href: "/pass" },
          { icon: "person", label: "Perfil", href: "/perfil", active: true },
        ].map((item, i) => (
          <Link
            key={i}
            href={item.href}
            className={`flex flex-col items-center justify-center transition-all ${
              item.active ? "text-gold font-bold scale-110" : "text-on-surface-variant/60 hover:text-gold/80"
            }`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="text-[10px] font-bold mt-1 tracking-[0.1em] uppercase">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
