"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const faqs = [
  { q: "¿Cómo puedo cancelar o reprogramar una cita?", a: "Puedes cancelar o reprogramar desde la sección 'Mis Reservas' hasta 2 horas antes de tu cita sin costo." },
  { q: "¿Qué incluye el Rubén Pass?", a: "Cortes ilimitados (hasta 4 por mes), barba incluida, prioridad en reservas y 10% de descuento en productos." },
  { q: "¿Cómo funcionan los Rubén Coins?", a: "Acumulas 1 coin por cada visita. Cada 10 coins puedes canjear un corte gratis o productos exclusivos." },
  { q: "¿Puedo elegir mi barbero?", a: "Sí, en la pantalla de selección de barbero puedes ver perfiles, reseñas y elegir al que prefieras." },
  { q: "¿Qué métodos de pago aceptan?", a: "Aceptamos tarjetas de crédito/débito, efectivo, y Rubén Pass." },
];

export default function AyudaPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans pb-24 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80"
          alt="Ayuda y Soporte"
          fill
          priority
          className="object-cover opacity-10 filter grayscale"
        />
        <div className="absolute inset-0 bg-black/60 z-10" />
      </div>

      <header className="fixed top-0 left-0 w-full z-50 bg-surface flex items-center px-5 h-16 border-b border-muted/30">
        <Link href="/perfil" className="text-on-surface-variant hover:text-gold transition-colors relative z-10">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h1 className="text-lg font-bold text-gold tracking-[0.2em] uppercase ml-4 relative z-10">Ayuda & Soporte</h1>
      </header>

      <main className="pt-20 px-5 max-w-lg mx-auto relative z-10">
        <div className="flex items-center gap-3 border border-gold/30 px-4 py-3 mb-6">
          <span className="material-symbols-outlined text-gold/60">search</span>
          <input
            type="text"
            placeholder="Buscar ayuda..."
            className="bg-transparent text-on-surface w-full focus:outline-none text-sm placeholder:text-on-surface-variant/30"
          />
        </div>

        <div className="mb-8">
          <h3 className="text-xs font-bold text-gold tracking-[0.1em] uppercase mb-4">Preguntas Frecuentes</h3>
          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-gold/20">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between px-4 py-4 text-left hover:bg-white/[0.02] transition-colors"
                >
                  <span className="text-sm font-medium">{faq.q}</span>
                  <span className={`material-symbols-outlined text-gold transition-transform ${openIndex === i ? "rotate-180" : ""}`}>
                    expand_more
                  </span>
                </button>
                {openIndex === i && (
                  <div className="px-4 pb-4 text-sm text-on-surface-variant/80 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <button className="w-full flex items-center gap-3 px-4 py-4 border border-gold/30 text-left hover:bg-gold/5 transition-colors">
            <span className="material-symbols-outlined text-gold">chat</span>
            <div>
              <p className="text-sm font-bold">Contactar Soporte</p>
              <p className="text-xs text-on-surface-variant/60">Respuesta en menos de 1 hora</p>
            </div>
          </button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-on-surface-variant/40">Versión 1.0.0</p>
          <p className="text-xs text-on-surface-variant/40 mt-1">Premium Support 24/7</p>
        </div>
      </main>
    </div>
  );
}
