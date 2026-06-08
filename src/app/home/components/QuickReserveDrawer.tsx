"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { services, barbers, quickSlots } from "@/lib/data"

type Step = "service" | "barber" | "time" | "confirm"

export default function QuickReserveDrawer({
  isOpen,
  onClose,
  preselectedService,
}: {
  isOpen: boolean
  onClose: () => void
  preselectedService?: string | null
}) {
  const router = useRouter()
  const [step, setStep] = useState<Step>("service")
  const [selectedService, setSelectedService] = useState<string | null>(null)
  const [selectedBarber, setSelectedBarber] = useState<string | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [animClass, setAnimClass] = useState("")
  const [panelVisible, setPanelVisible] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setPanelVisible(true)
      if (preselectedService) {
        setSelectedService(preselectedService)
        setStep("barber")
      } else {
        setStep("service")
      }
      document.body.style.overflow = "hidden"
    } else {
      setPanelVisible(false)
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen, preselectedService])

  const goToStep = useCallback((nextStep: Step) => {
    setAnimClass("step-exit")
    setTimeout(() => {
      setStep(nextStep)
      setAnimClass("step-enter")
    }, 150)
  }, [])

  const handleServiceSelect = (id: string) => {
    setSelectedService(id)
    goToStep("barber")
  }

  const handleBarberSelect = (id: string) => {
    setSelectedBarber(id)
    goToStep("time")
  }

  const handleConfirm = () => {
    const service = services.find((s) => s.id === selectedService)
    const barber = barbers.find((b) => b.id === selectedBarber)
    if (service && barber && selectedTime) {
      const appointment = {
        service: service.name,
        barber: barber.name,
        barberId: barber.id,
        date: new Date().toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" }),
        time: selectedTime,
        dateISO: new Date().toISOString(),
      }
      const existing = JSON.parse(localStorage.getItem("appointments") || "[]")
      existing.push(appointment)
      localStorage.setItem("appointments", JSON.stringify(existing))
      onClose()
      router.push("/home")
    }
  }

  const getSelectedServiceObj = () => services.find((s) => s.id === selectedService)
  const getSelectedBarberObj = () => barbers.find((b) => b.id === selectedBarber)

  if (!isOpen && !panelVisible) return null

  return (
    <div className="fixed inset-0 z-[60]">
      <div
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      <div
        className={`absolute bottom-0 left-0 right-0 max-h-[85vh] rounded-t-3xl bg-surface border-t border-border-gold/30 shadow-2xl transition-transform duration-400 ease-out ${
          isOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 pt-5 pb-3 border-b border-border">
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant tracking-[0.15em] uppercase">
              {step === "service" && "Paso 1 de 3"}
              {step === "barber" && "Paso 2 de 3"}
              {step === "time" && "Paso 3 de 3"}
              {step === "confirm" && "Confirmar"}
            </span>
            <h3 className="text-lg font-bold text-on-surface mt-0.5">
              {step === "service" && "Elige Servicio"}
              {step === "barber" && "Elige Barbero"}
              {step === "time" && "Elige Horario"}
              {step === "confirm" && "Resumen de Cita"}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-muted/30 flex items-center justify-center hover:bg-muted/50 transition-colors"
          >
            <span className="material-symbols-outlined text-on-surface-variant text-lg">close</span>
          </button>
        </div>

        <div className="overflow-y-auto p-6" style={{ maxHeight: "calc(85vh - 120px)" }}>
          {step === "service" && (
            <div className={`space-y-2 ${animClass}`}>
              {services.map((s) => (
                <button
                  key={s.id}
                  onClick={() => handleServiceSelect(s.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 hover:border-gold/40 active:scale-[0.99] ${
                    selectedService === s.id
                      ? "border-gold bg-gold-subtle"
                      : "border-border bg-surface-card"
                  }`}
                >
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
                    <Image src={s.image} alt={s.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-semibold text-on-surface">{s.name}</p>
                    <p className="text-[11px] text-on-surface-variant/70">{s.duration}</p>
                  </div>
                  <span className="text-sm font-bold text-gold">{s.price}</span>
                </button>
              ))}
            </div>
          )}

          {step === "barber" && (
            <div className={`space-y-2 ${animClass}`}>
              {getSelectedServiceObj() && (
                <div className="flex items-center gap-2 px-3 py-2 mb-3 bg-gold-subtle/50 rounded-xl border border-border-gold/20">
                  <span className="material-symbols-outlined text-gold text-base">check_circle</span>
                  <span className="text-xs text-on-surface-secondary">
                    Servicio: <strong className="text-gold">{getSelectedServiceObj()?.name}</strong>
                  </span>
                </div>
              )}
              {barbers.map((b) => (
                <button
                  key={b.id}
                  onClick={() => handleBarberSelect(b.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 hover:border-gold/40 active:scale-[0.99] ${
                    selectedBarber === b.id
                      ? "border-gold bg-gold-subtle"
                      : "border-border bg-surface-card"
                  }`}
                >
                  <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 ring-1 ring-border">
                    <Image src={b.avatar} alt={b.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-semibold text-on-surface">{b.name}</p>
                    <p className="text-[11px] text-on-surface-variant/70">{b.role}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <span className="material-symbols-outlined text-gold text-[12px]">star</span>
                      <span className="text-[10px] text-on-surface-variant/60">{b.rating} ({b.reviews})</span>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant/40 text-lg">chevron_right</span>
                </button>
              ))}
              <button
                onClick={() => goToStep("service")}
                className="w-full py-2 text-xs text-on-surface-variant/60 hover:text-gold transition-colors"
              >
                ← Volver a servicios
              </button>
            </div>
          )}

          {step === "time" && (
            <div className={`${animClass}`}>
              {getSelectedBarberObj() && (
                <div className="flex items-center gap-2 px-3 py-2 mb-3 bg-gold-subtle/50 rounded-xl border border-border-gold/20">
                  <span className="material-symbols-outlined text-gold text-base">check_circle</span>
                  <span className="text-xs text-on-surface-secondary">
                    Barbero: <strong className="text-gold">{getSelectedBarberObj()?.name}</strong>
                  </span>
                </div>
              )}
              <div className="grid grid-cols-3 gap-2">
                {quickSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => {
                      setSelectedTime(slot)
                      goToStep("confirm")
                    }}
                    className={`py-2.5 text-xs font-semibold rounded-xl border transition-all duration-200 ${
                      selectedTime === slot
                        ? "border-gold bg-gold text-black"
                        : "border-border bg-surface-card text-on-surface hover:border-gold/40"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              <button
                onClick={() => goToStep("barber")}
                className="w-full py-2 mt-3 text-xs text-on-surface-variant/60 hover:text-gold transition-colors"
              >
                ← Volver a barberos
              </button>
            </div>
          )}

          {step === "confirm" && (
            <div className={`space-y-4 ${animClass}`}>
              <div className="p-4 rounded-xl bg-surface-card border border-border space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-on-surface-variant">Servicio</span>
                  <span className="text-sm font-semibold text-on-surface">{getSelectedServiceObj()?.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-on-surface-variant">Barbero</span>
                  <span className="text-sm font-semibold text-on-surface">{getSelectedBarberObj()?.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-on-surface-variant">Horario</span>
                  <span className="text-sm font-semibold text-on-surface">{selectedTime}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-border">
                  <span className="text-xs text-on-surface-variant">Total</span>
                  <span className="text-lg font-bold text-gold">{getSelectedServiceObj()?.price}</span>
                </div>
              </div>

              <button
                onClick={handleConfirm}
                className="w-full py-3.5 bg-gold text-black text-xs font-bold uppercase tracking-[0.15em] rounded-xl hover:brightness-110 active:scale-[0.97] transition-all duration-200"
              >
                Confirmar Reserva
              </button>
              <button
                onClick={() => goToStep("time")}
                className="w-full py-2 text-xs text-on-surface-variant/60 hover:text-gold transition-colors"
              >
                ← Volver a horario
              </button>
            </div>
          )}
        </div>

        <div className="flex justify-center gap-1.5 py-4 border-t border-border">
          {(["service", "barber", "time"] as Step[]).map((s) => (
            <div
              key={s}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                step === s ? "w-6 bg-gold" : "bg-muted/50"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
