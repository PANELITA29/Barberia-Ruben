"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import Image from "next/image";
import { supabase } from "@/lib/supabaseClient";
import { services as allServices } from "@/lib/data";

const localServices: Record<string, { name: string; price: number; duration_min: number; image_url: string; popular: boolean }> =
  Object.fromEntries(
    allServices.map((s) => [
      s.id,
      { name: s.name, price: s.priceValue, duration_min: s.durationMin, image_url: s.image, popular: s.popular },
    ])
  );

const extras = [
  { id: "barba", label: "Perfilado de Barba", price: 8, priceStr: "+$8", image: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?w=100&q=80" },
  { id: "tratamiento", label: "Tratamiento Capilar", price: 15, priceStr: "+$15", image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=100&q=80" },
  { id: "cejas", label: "Cejas", price: 5, priceStr: "+$5", image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=100&q=80" },
  { id: "toalla", label: "Toalla Caliente", price: 3, priceStr: "+$3", image: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=100&q=80" },
];

interface Service {
  id: string;
  slug: string;
  name: string;
  price: number;
  duration_min: number;
  image_url: string;
  popular: boolean;
}

export default function ServiceDetailPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params?.id as string;
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    supabase
      .from("services")
      .select("*")
      .eq("slug", slug)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!error && data) {
          setService(data);
        } else {
          const local = localServices[slug];
          if (local) setService({ id: slug, slug, ...local });
        }
        setLoading(false);
      });
  }, [slug]);

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const extrasTotal = selectedExtras.reduce((sum, eid) => {
    const e = extras.find((ex) => ex.id === eid);
    return sum + (e?.price ?? 0);
  }, 0);

  const handleAgendar = () => {
    if (!service) return;
    const extrasList = selectedExtras
      .map((id) => extras.find((e) => e.id === id)?.label)
      .filter(Boolean)
      .join(", ");

    // Guardar en localStorage para pasarlos por el flujo de reserva
    localStorage.setItem("booking_service_id", service.id);
    localStorage.setItem("booking_service", service.name);
    localStorage.setItem("booking_price", `$${service.price + extrasTotal}`);
    localStorage.setItem("booking_extras", extrasList);
    router.push("/reservar");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center text-on-surface-variant">
        Servicio no encontrado.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans pb-24">
      <header className="fixed top-0 left-0 w-full z-50 bg-surface flex items-center px-5 h-16 border-b border-muted/30">
        <Link href="/servicios" className="text-on-surface-variant hover:text-gold transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h1 className="text-lg font-bold text-gold tracking-[0.2em] uppercase ml-4">Detalle</h1>
      </header>

      <main className="pt-20 px-5 max-w-lg mx-auto">
        <div className="w-full aspect-video border border-gold/30 mb-6 relative overflow-hidden rounded-xl">
          <Image
            src={service.image_url}
            alt={service.name}
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-3xl font-bold text-gold">{service.name}</h2>
            <span className="text-2xl font-bold text-gold">${service.price + extrasTotal}</span>
          </div>
          <div className="flex items-center gap-4 text-xs text-on-surface-variant/60">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-sm text-gold">schedule</span>
              {service.duration_min} min
            </span>
            {service.popular && (
              <span className="text-[10px] font-bold text-gold tracking-widest uppercase px-2 py-0.5 bg-gold/20">
                POPULAR
              </span>
            )}
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-sm font-bold text-gold tracking-[0.1em] uppercase mb-4">Servicios Adicionales</h3>
          <div className="flex flex-col gap-3">
            {extras.map((extra) => (
              <button
                key={extra.id}
                onClick={() => toggleExtra(extra.id)}
                className={`flex items-center gap-4 p-3 text-xs font-bold border transition-all text-left rounded-lg ${
                  selectedExtras.includes(extra.id)
                    ? "bg-gold text-black border-gold"
                    : "border-gold/30 text-gold hover:bg-gold/10"
                }`}
              >
                <div className="w-12 h-12 relative overflow-hidden rounded bg-zinc-800 shrink-0">
                  <Image src={extra.image} alt={extra.label} fill className="object-cover" />
                </div>
                <div className="flex-grow">
                  <p className="font-semibold text-sm">{extra.label}</p>
                  <p className="text-xs opacity-75">{extra.priceStr}</p>
                </div>
                {selectedExtras.includes(extra.id) && (
                  <span className="material-symbols-outlined text-black">check_circle</span>
                )}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleAgendar}
          className="w-full py-4 bg-gold text-black text-xs font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all"
        >
          Agendar — ${service.price + extrasTotal}
        </button>
      </main>
    </div>
  );
}
