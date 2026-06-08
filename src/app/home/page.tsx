"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { auth } from "@/lib/supabaseClient"
import AppointmentCard from "./components/AppointmentCard"
import ServicesGrid from "./components/ServicesGrid"
import MembershipBanner from "./components/MembershipBanner"
import QuickReserveDrawer from "./components/QuickReserveDrawer"
import BottomNav from "@/components/BottomNav"
import { services } from "@/lib/data"

export default function HomePage() {
  const [userName, setUserName] = useState("")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [preselectedService, setPreselectedService] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    auth.getUser().then(({ data, error }) => {
      if (error) return
      const user = data?.user
      const meta = user?.user_metadata
      const name = meta?.full_name || user?.email?.split("@")[0] || "Usuario"
      setUserName(name.split(" ")[0])
    })
  }, [])

  const handleQuickReserve = (serviceId?: string) => {
    if (serviceId) setPreselectedService(serviceId)
    else setPreselectedService(null)
    setDrawerOpen(true)
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans">
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-xl border-b border-border">
        <div className="flex items-center justify-between max-w-lg mx-auto px-5 h-14">
          <button className="w-9 h-9 rounded-xl bg-muted/20 flex items-center justify-center hover:bg-muted/40 transition-colors active:scale-90">
            <span className="material-symbols-outlined text-on-surface-variant text-lg">menu</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-badge-glow" />
            <h1 className="text-sm font-bold tracking-[0.25em] text-gold uppercase">
              Barbería Rubén
            </h1>
          </div>
          <Link
            href="/notificaciones"
            className="w-9 h-9 rounded-xl bg-muted/20 flex items-center justify-center hover:bg-muted/40 transition-colors active:scale-90 relative"
          >
            <span className="material-symbols-outlined text-on-surface-variant text-lg">notifications</span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-gold animate-badge-glow" />
          </Link>
        </div>
      </header>

      <main className="pt-[72px] pb-24 max-w-lg mx-auto px-5">
        <section className="mb-7 pt-2 animate-slide-up">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-on-surface-variant/70 tracking-[0.15em] uppercase mb-1">
                Bienvenido de nuevo
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-on-surface leading-tight tracking-tight">
                Hola, {userName}
              </h2>
            </div>
            <div className="relative">
              <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-gold/30 ring-offset-2 ring-offset-background">
                <Image
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80"
                  alt={userName}
                  width={56}
                  height={56}
                  className="object-cover w-full h-full"
                />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-gold border-2 border-background rounded-full flex items-center justify-center">
                <span className="text-[6px] text-black font-black">✦</span>
              </span>
            </div>
          </div>
        </section>

        <section className="mb-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <AppointmentCard />
        </section>

        <section className="mb-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-on-surface tracking-tight">
              Servicios Populares
            </h3>
            <button
              onClick={() => handleQuickReserve()}
              className="text-[10px] font-bold text-gold tracking-[0.15em] uppercase hover:text-gold-dim transition-colors flex items-center gap-1"
            >
              Reserva Rápida
              <span className="material-symbols-outlined text-sm">bolt</span>
            </button>
          </div>
          <ServicesGrid onSelectService={handleQuickReserve} />
        </section>

        <section className="mb-6 animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-on-surface tracking-tight">
              Membresía
            </h3>
            <Link
              href="/pass"
              className="text-[10px] font-bold text-on-surface-variant/60 hover:text-gold transition-colors tracking-[0.15em] uppercase"
            >
              Ver todo
            </Link>
          </div>
          <MembershipBanner userName={userName} />
        </section>

        <section className="animate-slide-up" style={{ animationDelay: "0.35s" }}>
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-surface-card border border-border">
            <div className="w-10 h-10 rounded-xl bg-gold-subtle flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-gold text-lg">phone_in_talk</span>
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-on-surface">¿Hablamos?</p>
              <p className="text-[11px] text-on-surface-variant/70">Agenda tu llamada con un barbero</p>
            </div>
            <button className="text-[10px] font-bold text-gold tracking-[0.1em] uppercase px-3 py-2 border border-border-gold rounded-xl hover:bg-gold-subtle transition-all active:scale-95">
              Llamar
            </button>
          </div>
        </section>
      </main>

      <QuickReserveDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        preselectedService={preselectedService}
      />

      <BottomNav />
    </div>
  )
}
