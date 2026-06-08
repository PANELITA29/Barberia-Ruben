"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import Image from "next/image";
import { supabase } from "@/lib/supabaseClient";

interface Barber {
  id: string;
  slug: string;
  name: string;
  rating: number;
  specialty: string;
  is_top: boolean;
  avatar_url: string;
  bg_url: string;
}

export default function BarberProfilePage() {
  const router = useRouter();
  const params = useParams();
  const slug = params?.id as string;
  const [barber, setBarber] = useState<Barber | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    supabase
      .from("barbers")
      .select("*")
      .eq("slug", slug)
      .single()
      .then(({ data, error }) => {
        if (!error) setBarber(data);
        setLoading(false);
      });
  }, [slug]);

  const handleReservar = () => {
    if (!barber) return;
    localStorage.setItem("booking_barber_id", barber.id);
    localStorage.setItem("booking_barber", barber.name);
    router.push("/reservar");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!barber) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center text-on-surface-variant">
        Barbero no encontrado.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans pb-24">
      <header className="fixed top-0 left-0 w-full z-50 bg-surface flex items-center px-5 h-16 border-b border-muted/30">
        <Link href="/barberos" className="text-on-surface-variant hover:text-gold transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h1 className="text-lg font-bold text-gold tracking-[0.2em] uppercase ml-4">Perfil</h1>
      </header>

      {/* Workstation Hero Background */}
      <div className="relative h-48 w-full mt-16 overflow-hidden">
        <Image
          src={barber.bg_url}
          alt="Estudio Barbería"
          fill
          priority
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      </div>

      <main className="px-5 max-w-lg mx-auto relative -mt-16 z-10">
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 rounded-full border-2 border-gold overflow-hidden mb-4 relative bg-[#1A1A1A]">
            <Image
              src={barber.avatar_url}
              alt={`${barber.name} Avatar`}
              fill
              className="object-cover"
            />
          </div>
          <h2 className="text-2xl font-bold text-gold">{barber.name}</h2>
          <div className="flex items-center gap-1 mt-1">
            <span className="material-symbols-outlined text-gold" style={{ fontVariationSettings: "'FILL' 1" }}>
              star
            </span>
            <span className="text-lg font-bold text-gold">{barber.rating}</span>
          </div>
          <p className="text-xs text-on-surface-variant mt-1">{barber.specialty}</p>
          {barber.is_top && (
            <span className="mt-2 text-[10px] font-bold text-black bg-gold px-3 py-1 tracking-[0.1em] uppercase">
              BarberScore Elite
            </span>
          )}
        </div>

        <div className="mb-6">
          <h3 className="text-xs font-bold text-gold tracking-[0.1em] uppercase mb-3">Horarios</h3>
          <div className="border border-gold/30 divide-y divide-gold/10">
            {["Lunes a Viernes", "Sábados", "Domingos"].map((day, i) => (
              <div key={i} className="flex justify-between px-4 py-3 text-sm">
                <span className="text-on-surface-variant">{day}</span>
                <span className="text-on-surface">{["9:00 AM - 8:00 PM", "10:00 AM - 6:00 PM", "Cerrado"][i]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-xs font-bold text-gold tracking-[0.1em] uppercase mb-3">Reseñas</h3>
          {[
            "Increíble precisión. Mejor degradado de mi vida.",
            "Siempre impecable, mi barbero de confianza.",
            "Ambiente premium, atención de primera.",
          ].map((r, i) => (
            <div key={i} className="bg-[#1A1A1A] border border-gold/20 p-4 mb-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-gold">Cliente #{i + 1}</span>
                <div className="flex items-center">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <span key={j} className="material-symbols-outlined text-xs text-gold" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-sm text-on-surface-variant">{r}</p>
            </div>
          ))}
        </div>

        <div className="mb-8">
          <h3 className="text-xs font-bold text-gold tracking-[0.1em] uppercase mb-3">Trabajos Realizados</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&q=80",
              "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&q=80",
              "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400&q=80",
              "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=400&q=80",
            ].map((img, idx) => (
              <div key={idx} className="relative aspect-square overflow-hidden border border-gold/20 rounded-lg group">
                <Image
                  src={img}
                  alt={`Corte realizado ${idx + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={handleReservar}
          className="w-full py-4 bg-gold text-black text-xs font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all"
        >
          Reservar con {barber.name.split(" ")[0]}
        </button>
      </main>
    </div>
  );
}
