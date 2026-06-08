"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Onboarding1() {
  const router = useRouter();

  return (
    <main className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-background">
      <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
        <div className="relative w-full h-full opacity-40">
          <Image
            src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&q=80"
            alt="Barbero profesional trabajando"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        </div>
      </div>

      <header className="fixed top-0 left-0 w-full z-50 flex justify-center items-center h-24 px-5">
        <h1 className="text-2xl font-bold text-gold tracking-[0.4em] uppercase">
          BARBERÍA RUBÉN
        </h1>
      </header>

      <div className="relative z-10 w-full px-5 pb-12 max-w-lg mx-auto">
        <div className="flex flex-col space-y-6 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl leading-tight text-on-surface font-semibold">
            La experiencia <br />
            <span className="text-gold italic font-light">que mereces</span>
          </h2>
          <p className="text-base text-on-surface-variant max-w-sm mx-auto md:mx-0">
            Redefinimos el arte del grooming con precisión milimétrica y un entorno diseñado para tu confort absoluto.
          </p>
          <div className="flex justify-center md:justify-start items-center space-x-3 pt-4">
            <div className="h-1 w-12 bg-gold rounded-full" />
            <div className="h-1 w-2 bg-muted rounded-full" />
            <div className="h-1 w-2 bg-muted rounded-full" />
          </div>
          <div className="pt-6">
            <button
              onClick={() => router.push("/onboarding/2")}
              className="group relative w-full md:w-auto px-10 py-4 overflow-hidden border border-gold transition-all hover:bg-gold/10 active:scale-95"
            >
              <span className="relative z-10 text-xs font-bold text-gold tracking-[0.1em] flex items-center justify-center gap-2 uppercase">
                Siguiente
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </span>
            </button>
          </div>
        </div>
      </div>


    </main>
  );
}
