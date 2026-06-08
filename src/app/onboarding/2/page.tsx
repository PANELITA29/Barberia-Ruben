"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Onboarding2() {
  const router = useRouter();

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-between px-5 py-12 bg-background overflow-hidden">
      <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
        <div className="relative w-full h-full opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=80"
            alt="Equipo de barberos"
            fill
            className="object-cover filter grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        </div>
      </div>

      <div className="w-full max-w-md flex flex-col items-center space-y-3 z-10">
        <span className="text-2xl font-bold text-gold tracking-[0.2em] uppercase">
          BARBERÍA RUBÉN
        </span>
        <div className="flex space-x-2">
          <div className="w-8 h-1 bg-gold/20 rounded-full" />
          <div className="w-12 h-1 bg-gold rounded-full" />
          <div className="w-8 h-1 bg-gold/20 rounded-full" />
        </div>
      </div>

      <div className="relative w-full max-w-md flex flex-col items-center flex-grow justify-center py-6 z-10">
        <div className="relative w-full aspect-[4/5] border border-gold/30 overflow-hidden bg-surface-low shadow-[0_0_15px_rgba(255,215,0,0.1)] group transition-all duration-700">
          <Image
            src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80"
            alt="Equipo de barberos"
            fill
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/60 backdrop-blur-md border-l-2 border-gold">
            <div className="flex items-center space-x-4">
              <span className="material-symbols-outlined text-gold">content_cut</span>
              <div>
                <p className="text-xs font-bold text-gold tracking-[0.1em] uppercase">Excelencia Técnica</p>
                <p className="text-sm text-on-surface-variant">Herramientas de precisión para un acabado sin peso.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-md text-center space-y-6 z-10">
        <h1 className="text-2xl text-on-surface font-semibold leading-tight">
          Los mejores barberos, <br />
          <span className="text-gold">a tu disposición</span>
        </h1>
        <p className="text-base text-on-surface-variant px-4">
          Accede a una red exclusiva de artesanos del estilo, seleccionados por su maestría y atención al detalle.
        </p>
      </div>

      <div className="w-full max-w-md flex items-center space-x-4 mt-6 z-10">
        <button
          onClick={() => router.push("/onboarding/1")}
          className="flex-1 py-4 text-xs font-bold uppercase border-[1.5px] border-gold text-gold hover:bg-gold/10 transition-all active:scale-95"
        >
          Atrás
        </button>
        <button
          onClick={() => router.push("/onboarding/3")}
          className="flex-[2] py-4 text-xs font-bold uppercase bg-gold text-black hover:brightness-110 transition-all active:scale-95 flex items-center justify-center space-x-2"
        >
          <span>Siguiente</span>
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
        </button>
      </div>
    </main>
  );
}
