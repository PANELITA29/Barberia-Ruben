"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Onboarding3() {
  const router = useRouter();

  return (
    <main className="grow flex flex-col items-center justify-between px-5 py-6 relative overflow-hidden min-h-screen bg-background">
      <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
        <div className="relative w-full h-full opacity-35">
          <Image
            src="https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=800&q=80"
            alt="Mano reservando cita"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-transparent" />
        </div>
      </div>

      <header className="w-full flex justify-center pt-8 z-10">
        <h1 className="text-2xl font-bold text-gold tracking-[0.2em] uppercase">
          BARBERÍA RUBÉN
        </h1>
      </header>

      <div className="relative w-full max-w-sm aspect-square flex items-center justify-center z-10 mt-6">
        <div className="w-64 h-72 border border-gold/30 bg-surface-low relative flex flex-col overflow-hidden transform -rotate-2 transition-transform hover:rotate-0 duration-500">
          <div className="h-12 bg-gold w-full flex items-center px-4 justify-between">
            <div className="w-8 h-2 bg-black/20 rounded-full" />
            <div className="w-12 h-2 bg-black/20 rounded-full" />
          </div>
          <div className="p-6 grid grid-cols-7 gap-3 opacity-40">
            {Array.from({ length: 14 }).map((_, i) => (
              <div key={i} className="aspect-square bg-muted/30" />
            ))}
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-surface border border-gold rounded-full shadow-[0_0_15px_rgba(255,215,0,0.1)] flex items-center justify-center animate-pulse">
              <span className="material-symbols-outlined text-gold !text-[64px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                check_circle
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-md text-center z-10 flex flex-col gap-6 mt-6">
        <h2 className="text-2xl text-on-surface font-bold px-4 leading-tight">
          Reserva en segundos, luce perfecto siempre
        </h2>
        <p className="text-base text-on-surface-variant px-8 opacity-80">
          Tu tiempo es valioso. Nuestra plataforma te permite gestionar tu estilo con la precisión que mereces.
        </p>
      </div>

      <div className="flex gap-2 z-10">
        <div className="w-2 h-2 rounded-full bg-muted" />
        <div className="w-2 h-2 rounded-full bg-muted" />
        <div className="w-8 h-2 rounded-full bg-gold" />
      </div>

      <footer className="w-full max-w-md px-5 z-10 mt-6">
        <button
          onClick={() => router.push("/login")}
          className="w-full py-5 bg-gold text-black text-xs font-bold uppercase tracking-[0.15em] hover:opacity-90 active:scale-95 transition-all duration-300 shadow-[0_0_20px_rgba(255,215,0,0.15)]"
        >
          Comenzar
        </button>
      </footer>
    </main>
  );
}
