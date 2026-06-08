"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { membership } from "@/lib/data"

export default function MembershipBanner({ userName }: { userName?: string }) {
  const [expanded, setExpanded] = useState(false)
  const [badgeAnimating, setBadgeAnimating] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)
  const [contentHeight, setContentHeight] = useState(0)

  useEffect(() => {
    if (expanded && contentRef.current) {
      setContentHeight(contentRef.current.scrollHeight)
    } else {
      setContentHeight(0)
    }
  }, [expanded])

  const toggleExpand = () => {
    setBadgeAnimating(true)
    setExpanded((prev) => !prev)
    setTimeout(() => setBadgeAnimating(false), 600)
  }

  return (
    <div className="relative overflow-hidden rounded-2xl surface-elevated border border-border-gold/40">
      <div className="absolute inset-0 bg-gradient-to-br from-gold-subtle/20 via-transparent to-black/60" />
      <Image
        src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80"
        alt=""
        fill
        className="object-cover opacity-15"
      />

      <div className="relative z-10 p-5">
        <button
          onClick={toggleExpand}
          className="w-full flex items-center gap-4 text-left"
        >
          <div className={`relative shrink-0 animate-badge-glow ${badgeAnimating ? "scale-110" : ""} transition-transform duration-300`}>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold to-gold-dim flex items-center justify-center shadow-lg shadow-gold/20">
              <span className="material-symbols-outlined text-black text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                military_tech
              </span>
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-gold rounded-full flex items-center justify-center animate-badge-glow">
              <span className="text-[7px] text-black font-black">✦</span>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-[10px] font-bold text-gold tracking-[0.15em] uppercase mb-0.5 block">
              Membresía Elite
            </span>
            <h4 className="text-base font-bold text-on-surface">
              {userName ? `${userName}, eres ` : ""}Gold Member
            </h4>
            <p className="text-xs text-on-surface-variant/80 mt-0.5">
              {membership.price}/mes — Acceso prioritario
            </p>
          </div>
          <span className={`material-symbols-outlined text-gold transition-transform duration-300 ${
            expanded ? "rotate-180" : ""
          }`}>
            expand_more
          </span>
        </button>

        <div
          className="overflow-hidden transition-all duration-400 ease-out"
          style={{ maxHeight: expanded ? `${contentHeight}px` : "0", opacity: expanded ? 1 : 0 }}
        >
          <div ref={contentRef} className="pt-4 space-y-2">
            {membership.benefits.map((benefit, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-gold-subtle/50 border border-border-gold/20 animate-slide-up"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="w-8 h-8 rounded-lg bg-gold/15 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-gold text-base">
                    {benefit.icon}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-on-surface">{benefit.label}</p>
                  <p className="text-[10px] text-on-surface-variant/70">{benefit.desc}</p>
                </div>
                <span className="material-symbols-outlined text-gold text-sm">check_circle</span>
              </div>
            ))}
            <button className="w-full mt-2 py-2.5 text-xs font-bold text-gold uppercase tracking-[0.15em] border border-border-gold rounded-xl hover:bg-gold-subtle active:scale-[0.98] transition-all duration-200">
              Gestionar Membresía
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
