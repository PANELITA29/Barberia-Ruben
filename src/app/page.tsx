"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/onboarding/1");
    }, 3000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <>
      <div className="fixed inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=800&q=80"
          alt="Barbería Rubén"
          fill
          priority
          className="object-cover opacity-20 filter grayscale"
        />
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div
          className="absolute inset-0 z-10"
          style={{
            background: "radial-gradient(circle, rgba(0,0,0,0) 0%, rgba(0,0,0,0.9) 100%)",
          }}
        />
      </div>

      <main className="relative z-10 flex flex-col items-center justify-between h-screen w-full py-20 px-5 overflow-hidden">
        <div className="w-px h-24 bg-gradient-to-b from-transparent to-gold/40" />

        <div className="flex flex-col items-center gap-6 text-center animate-float">
          <div className="mb-4 border border-gold/30 p-6 relative">
            <span
              className="material-symbols-outlined !text-[48px] text-gold"
              style={{ fontVariationSettings: "'FILL' 0, 'wght' 200" }}
            >
              ink_eraser
            </span>
            <div className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-gold" />
            <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-gold" />
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-gold tracking-[0.3em] uppercase animate-glow">
            BARBERÍA RUBÉN
          </h1>

          <p className="text-xs tracking-[0.2em] uppercase text-on-surface-variant/80 font-semibold">
            Tradición y Estilo
          </p>
        </div>

        <div className="w-full max-w-[200px] flex flex-col items-center gap-3">
          <div className="loading-bar w-full h-[2px]" />
          <p className="text-[10px] text-gold/60 tracking-widest uppercase font-semibold">
            Estilo con Clase
          </p>
        </div>
      </main>
    </>
  );
}
