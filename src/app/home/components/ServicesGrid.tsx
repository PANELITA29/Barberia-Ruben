"use client"

import { useState } from "react"
import Image from "next/image"
import { services } from "@/lib/data"

export default function ServicesGrid({ onSelectService }: { onSelectService?: (serviceId: string) => void }) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const featured = services.filter((s) => s.popular).slice(0, 4)

  return (
    <div className="grid grid-cols-2 gap-3">
      {featured.map((service, index) => (
        <button
          key={service.id}
          onClick={() => onSelectService?.(service.id)}
          onMouseEnter={() => setHoveredId(service.id)}
          onMouseLeave={() => setHoveredId(null)}
          className="group relative overflow-hidden rounded-2xl bg-surface-card border border-border hover:border-border-gold transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
          style={{ animationDelay: `${index * 80}ms` }}
        >
          <div className="relative h-32 overflow-hidden">
            <Image
              src={service.image}
              alt={service.name}
              fill
              className={`object-cover transition-all duration-700 ${
                hoveredId === service.id ? "scale-110 brightness-110" : "scale-100 brightness-75"
              }`}
            />
            <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 ${
              hoveredId === service.id ? "opacity-90" : "opacity-100"
            }`} />
            {service.popular && (
              <span className="absolute top-2.5 right-2.5 text-[8px] font-bold text-black bg-gold px-2 py-0.5 rounded-full tracking-[0.1em] uppercase z-10">
                Popular
              </span>
            )}
            <div className="absolute bottom-0 left-0 right-0 p-3 z-10">
              <h4 className="text-sm font-bold text-white leading-tight">
                {service.name}
              </h4>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm font-bold text-gold">{service.price}</span>
                <span className="text-[10px] text-on-surface-variant/70">{service.duration}</span>
              </div>
            </div>
          </div>
          <div className={`px-3 py-2.5 flex items-center justify-between transition-all duration-300 ${
            hoveredId === service.id ? "bg-gold-subtle" : "bg-surface-card"
          }`}>
            <span className="text-[9px] font-semibold text-on-surface-variant uppercase tracking-[0.1em]">
              Reservar
            </span>
            <span className={`material-symbols-outlined text-base transition-all duration-300 ${
              hoveredId === service.id ? "text-gold translate-x-0.5" : "text-on-surface-variant/50"
            }`}>
              arrow_forward
            </span>
          </div>
        </button>
      ))}
    </div>
  )
}
