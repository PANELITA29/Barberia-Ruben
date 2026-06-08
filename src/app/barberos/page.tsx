"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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

export default function BarberosPage() {
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("barbers")
      .select("*")
      .order("name")
      .then(({ data, error }) => {
        if (!error) setBarbers(data ?? []);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans pb-24">
      <header className="fixed top-0 left-0 w-full z-50 bg-surface flex items-center px-5 h-16 border-b border-muted/30">
        <Link href="/servicios" className="text-on-surface-variant hover:text-gold transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h1 className="text-lg font-bold text-gold tracking-[0.2em] uppercase ml-4">Elige tu barbero</h1>
      </header>

      <main className="pt-20 px-5 max-w-lg mx-auto">
        {loading ? (
          <div className="flex justify-center pt-20">
            <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="space-y-4">
            {barbers.map((b) => (
              <Link
                key={b.id}
                href={`/barberos/${b.slug}`}
                className="flex items-center gap-4 bg-[#1A1A1A] border border-gold/30 p-4 hover:border-gold transition-all duration-300 group relative overflow-hidden rounded-xl min-h-[100px]"
              >
                <Image
                  src={b.bg_url}
                  alt="Estación de trabajo"
                  fill
                  className="object-cover opacity-10 z-0"
                />
                <div className="absolute inset-0 bg-black/40 z-0" />

                <div className="w-16 h-16 rounded-full border border-gold/50 overflow-hidden flex-shrink-0 relative z-10">
                  <Image src={b.avatar_url} alt={b.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0 relative z-10">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-sm truncate text-white">{b.name}</h3>
                    {b.is_top && (
                      <span className="text-[8px] font-bold text-black bg-gold px-1.5 py-0.5 tracking-[0.1em] uppercase">
                        TOP
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-on-surface-variant truncate">{b.specialty}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="material-symbols-outlined text-sm text-gold" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    <span className="text-xs font-bold text-gold">{b.rating}</span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant/40 group-hover:text-gold transition-colors relative z-10">
                  chevron_right
                </span>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
