"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import type { Barber } from "@/lib/data"
import { barbers } from "@/lib/data"

interface Appointment {
  service: string
  barber: string
  barberId?: string
  date: string
  time: string
  dateISO: string
}

function calculateCountdown(target: Date) {
  const now = new Date()
  const diff = target.getTime() - now.getTime()
  if (diff <= 0) return null
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  return { days, hours, minutes, total: diff }
}

function formatCountdown(countdown: { days: number; hours: number; minutes: number } | null) {
  if (!countdown) return null
  const { days, hours, minutes } = countdown
  if (days > 0) return `${days}d ${hours}h ${minutes}m`
  if (hours > 0) return `${hours}h ${minutes}m`
  return `${minutes}m`
}

export default function AppointmentCard() {
  const router = useRouter()
  const [appointment, setAppointment] = useState<Appointment | null>(null)
  const [countdown, setCountdown] = useState<{ days: number; hours: number; minutes: number } | null>(null)
  const [barber, setBarber] = useState<Barber | null>(null)

  useEffect(() => {
    try {
      const stored: Appointment[] = JSON.parse(localStorage.getItem("appointments") || "[]")
      const now = new Date()
      const upcoming = stored
        .filter((a) => new Date(a.dateISO) >= now)
        .sort((a, b) => new Date(a.dateISO).getTime() - new Date(b.dateISO).getTime())
      if (upcoming.length > 0) {
        setAppointment(upcoming[0])
      } else {
        const saved = localStorage.getItem("next_appointment")
        if (saved) {
          const parsed = JSON.parse(saved) as Appointment
          setAppointment(parsed)
        }
      }
    } catch {
      const saved = localStorage.getItem("next_appointment")
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as Appointment
          setAppointment(parsed)
        } catch {}
      }
    }
  }, [])

  useEffect(() => {
    if (!appointment) return
    const target = new Date(appointment.dateISO)
    const tick = () => {
      setCountdown(calculateCountdown(target))
    }
    tick()
    const interval = setInterval(tick, 60000)
    return () => clearInterval(interval)
  }, [appointment])

  useEffect(() => {
    if (!appointment) return
    const found = barbers.find(
      (b) => appointment.barber && appointment.barber.toLowerCase().includes(b.name.toLowerCase())
    )
    if (found) setBarber(found)
  }, [appointment])

  const formatDate = useCallback((dateStr: string) => {
    const d = new Date(dateStr)
    return d.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" })
  }, [])

  if (appointment) {
    return (
      <div className="relative overflow-hidden rounded-2xl surface-elevated-gold animate-gold-pulse">
        <div className="absolute inset-0 bg-gradient-to-br from-gold-subtle to-transparent opacity-60" />
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold/5 rounded-full blur-3xl" />

        <div className="relative z-10 p-5">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="text-[10px] font-bold text-gold tracking-[0.15em] uppercase mb-2 block">
                PRÓXIMO TURNO
              </span>
              <h3 className="text-xl font-bold text-on-surface leading-tight">
                {appointment.service}
              </h3>
              <p className="text-sm text-on-surface-variant mt-1.5 capitalize">
                {formatDate(appointment.date)}
              </p>
              <p className="text-sm text-on-surface-variant">
                {appointment.time}
              </p>
            </div>
            {barber && (
              <div className="flex flex-col items-center gap-1.5">
                <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-gold/40 ring-offset-2 ring-offset-surface">
                  <Image
                    src={barber.avatar}
                    alt={barber.name}
                    width={56}
                    height={56}
                    className="object-cover w-full h-full"
                  />
                </div>
                <span className="text-[10px] font-semibold text-on-surface-variant tracking-wide">
                  {barber.name}
                </span>
              </div>
            )}
          </div>

          {countdown && (
            <div className="flex items-center gap-3 mb-4 px-3 py-2.5 bg-gold-subtle rounded-xl border border-border-gold">
              <span className="material-symbols-outlined text-gold text-lg">timer</span>
              <div className="flex-1">
                <p className="text-xs text-on-surface-variant/70 font-medium tracking-wide">
                  Tiempo restante
                </p>
                <p className="text-lg font-bold text-gold tabular-nums tracking-tight">
                  {formatCountdown(countdown)}
                </p>
              </div>
              <span className="text-[10px] text-on-surface-variant/50 font-mono">
                {countdown.days > 0 ? `${countdown.days}d` : `${countdown.hours}h`}
              </span>
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={() => router.push("/reservar")}
              className="flex-1 py-3 bg-gold text-black text-xs font-bold uppercase tracking-[0.15em] rounded-xl hover:brightness-110 active:scale-[0.97] transition-all duration-200"
            >
              Nueva Cita
            </button>
            <button
              onClick={() => window.open("https://maps.google.com", "_blank")}
              className="flex-1 py-3 border border-border-gold text-gold text-xs font-bold uppercase tracking-[0.15em] rounded-xl hover:bg-gold-subtle active:scale-[0.97] transition-all duration-200"
            >
              Cómo Llegar
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden rounded-2xl surface-elevated">
      <div className="absolute inset-0 bg-gradient-to-br from-gold-subtle/30 to-transparent" />
      <div className="relative z-10 p-5">
        <div className="flex items-start justify-between mb-5">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant tracking-[0.15em] uppercase mb-2 block">
              SIN RESERVA
            </span>
            <h3 className="text-xl font-bold text-on-surface leading-tight">
              Agenda tu cita
            </h3>
            <p className="text-sm text-on-surface-variant mt-1">
              Elige servicio, barbero y horario
            </p>
          </div>
          <div className="w-14 h-14 rounded-full bg-gold-subtle flex items-center justify-center border border-border-gold">
            <span className="material-symbols-outlined text-gold text-2xl">calendar_month</span>
          </div>
        </div>
        <button
          onClick={() => router.push("/reservar")}
          className="w-full py-3.5 bg-gold text-black text-xs font-bold uppercase tracking-[0.15em] rounded-xl hover:brightness-110 active:scale-[0.97] transition-all duration-200"
        >
          Reservar Ahora
        </button>
      </div>
    </div>
  )
}
