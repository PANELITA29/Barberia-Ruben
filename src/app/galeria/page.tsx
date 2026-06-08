"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface CutItem {
  id: string;
  name: string;
  category: "clasicos" | "modernos" | "barbas" | "infantiles";
  image: string;
  desc: string;
  serviceId: string;
  aspectClass: string;
}

const cuts: CutItem[] = [
  {
    id: "taper-fade",
    name: "Taper Fade",
    category: "modernos",
    image: "/images/taper_fade.png",
    desc: "Degradado taper con desvanecido progresivo hacia la nuca. Un clásico moderno que nunca pasa de moda.",
    serviceId: "degrado",
    aspectClass: "aspect-[3/4]"
  },
  {
    id: "french-crop",
    name: "French Crop",
    category: "modernos",
    image: "/images/french_crop.png",
    desc: "Corte recto con flequillo corto y textura natural en la parte superior. Estilo contemporáneo y versátil.",
    serviceId: "french-crop",
    aspectClass: "aspect-square"
  },
  {
    id: "mullet",
    name: "Mullet Contemporáneo",
    category: "modernos",
    image: "/images/mullet_men.png",
    desc: "El clásico mullet reinventado con líneas más limpias y un acabado texturizado. Personalidad audaz.",
    serviceId: "mullet",
    aspectClass: "aspect-[4/3]"
  },
  {
    id: "classic-bob",
    name: "Classic Bob",
    category: "clasicos",
    image: "/images/classic_bob.png",
    desc: "Corte bob clásico con líneas precisas y un acabado elegante. Perfecto para un look sofisticado y atemporal.",
    serviceId: "classic-bob",
    aspectClass: "aspect-[3/4]"
  },
  {
    id: "pixie-cut",
    name: "Pixie Cut",
    category: "modernos",
    image: "/images/pixie_cut.png",
    desc: "Corte pixie con capas suaves y textura. Un estilo audaz, femenino y de bajo mantenimiento.",
    serviceId: "pixie-cut",
    aspectClass: "aspect-square"
  },
  {
    id: "wolf-cut",
    name: "Wolf Cut",
    category: "modernos",
    image: "/images/wolf_cut.png",
    desc: "Fusión entre un mullet y un shag con capas rebeldes. Estilo desenfadado con mucho movimiento.",
    serviceId: "wolf-cut",
    aspectClass: "aspect-[4/3]"
  },
  {
    id: "pompadour",
    name: "Pompadour Texturizado",
    category: "clasicos",
    image: "/images/wolf_cut.png",
    desc: "Reinterpretación moderna del clásico pompadour, añadiendo textura en la parte superior y un acabado natural mate.",
    serviceId: "pompadour",
    aspectClass: "aspect-[3/4]"
  },
  {
    id: "buzz-cut-modern",
    name: "Buzz Cut Desvanecido",
    category: "clasicos",
    image: "/images/taper_fade.png",
    desc: "Estilo ultra corto muy minimalista y masculino, con un suave degradado en los laterales para mayor definición.",
    serviceId: "buzz-cut",
    aspectClass: "aspect-square"
  }
];

export default function LookbookPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"todos" | "clasicos" | "modernos" | "barbas" | "infantiles">("todos");
  const [selectedCut, setSelectedCut] = useState<CutItem | null>(null);

  const filteredCuts = activeTab === "todos" ? cuts : cuts.filter(c => c.category === activeTab);

  const handleBook = (cut: CutItem) => {
    localStorage.setItem("booking_service", cut.name);
    router.push(`/servicios/${cut.serviceId}`);
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans pb-24">
      {/* Top Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-surface flex items-center px-5 h-16 border-b border-muted/30">
        <Link href="/home" className="text-on-surface-variant hover:text-gold transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h1 className="text-lg font-bold text-gold tracking-[0.2em] uppercase ml-4">Lookbook</h1>
      </header>

      {/* Hero Banner */}
      <section className="relative h-64 mt-16 w-full overflow-hidden border-b border-gold/20">
        <Image
          src="/images/taper_fade.png"
          alt="Cortes Exclusivos"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="absolute bottom-6 left-6 z-10">
          <span className="text-[10px] font-bold text-gold tracking-[0.25em] uppercase">Galería de Estilos</span>
          <h2 className="text-3xl font-extrabold text-white mt-1">Elige tu Identidad</h2>
          <p className="text-xs text-on-surface-variant/80 mt-1 max-w-sm">Inspiración visual de las últimas tendencias diseñadas por nuestros barberos.</p>
        </div>
      </section>

      {/* Category Tabs */}
      <main className="px-5 max-w-4xl mx-auto mt-8">
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 hide-scrollbar">
          {[
            { id: "todos", label: "Todos" },
            { id: "clasicos", label: "Clásicos" },
            { id: "modernos", label: "Modernos" },
            { id: "barbas", label: "Barbas" },
            { id: "infantiles", label: "Infantiles" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as "todos" | "clasicos" | "modernos" | "barbas" | "infantiles")}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] border transition-colors rounded-full whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-gold text-black border-gold shadow-[0_0_10px_rgba(255,215,0,0.2)]"
                  : "border-gold/30 text-gold hover:bg-gold/10"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid - Masonry style */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {filteredCuts.map((cut) => (
            <div
              key={cut.id}
              onClick={() => setSelectedCut(cut)}
              className={`break-inside-avoid relative overflow-hidden border border-gold/20 rounded-2xl group cursor-pointer bg-[#111] hover:border-gold transition-all duration-300 ${cut.aspectClass}`}
            >
              <Image
                src={cut.image}
                alt={cut.name}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-[9px] font-bold text-gold tracking-widest uppercase">{cut.category}</p>
                <h4 className="text-sm font-bold text-white mt-0.5">{cut.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Lightbox Modal */}
      {selectedCut && (
        <div className="fixed inset-0 z-999 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md transition-all duration-300">
          <div className="relative w-full max-w-lg bg-[#111] border border-gold/30 overflow-hidden rounded-2xl shadow-[0_0_40px_rgba(255,215,0,0.15)] flex flex-col">
            
            <button
              onClick={() => setSelectedCut(null)}
              className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-black/60 border border-gold/30 flex items-center justify-center text-white hover:text-gold transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <div className="relative w-full aspect-video">
              <Image
                src={selectedCut.image}
                alt={selectedCut.name}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />
            </div>

            <div className="p-6">
              <span className="text-[10px] font-bold text-gold tracking-[0.2em] uppercase">{selectedCut.category}</span>
              <h3 className="text-2xl font-bold text-white mt-1">{selectedCut.name}</h3>
              <p className="text-sm text-on-surface-variant/80 mt-3 leading-relaxed">
                {selectedCut.desc}
              </p>

              <div className="mt-8 flex gap-3">
                <button
                  onClick={() => setSelectedCut(null)}
                  className="flex-1 py-4 border border-gold/50 text-gold text-xs font-bold uppercase tracking-widest hover:bg-gold/10 transition-all rounded-lg"
                >
                  Cerrar
                </button>
                <button
                  onClick={() => handleBook(selectedCut)}
                  className="flex-[2] py-4 bg-gold text-black text-xs font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all rounded-lg shadow-[0_0_15px_rgba(255,215,0,0.2)]"
                >
                  Reservar este estilo
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Footer Navigation */}
      <nav className="fixed bottom-0 left-0 w-full z-50 bg-surface-container flex justify-around items-center px-4 py-3 border-t border-gold/30">
        {[
          { icon: "home", label: "Inicio", href: "/home" },
          { icon: "content_cut", label: "Servicios", href: "/servicios" },
          { icon: "style", label: "Lookbook", href: "/galeria", active: true },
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
    </div>
  );
}
