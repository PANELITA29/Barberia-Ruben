"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { services as servicesData, barbers as barbersData } from "@/lib/data";

const SERVICES = servicesData.map((s) => ({
  id: s.id, name: s.name, price: s.priceValue,
  duration: s.duration, image: s.image, popular: s.popular,
}));

const BARBERS = barbersData.map((b) => ({
  id: b.id, name: b.name, specialty: b.role, rating: b.rating,
  avatar: b.avatar, top: b.rating >= 4.8,
}));

const TIME_SLOTS = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
  "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM",
];

function getNext7Days() {
  const dayNames = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  const monthNames = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
  const fullMonths = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const today = new Date();
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i + 1);
    return {
      dayName: dayNames[d.getDay()],
      dayNum: d.getDate(),
      month: monthNames[d.getMonth()],
      label: `${dayNames[d.getDay()]} ${d.getDate()} de ${fullMonths[d.getMonth()]}`,
      dateISO: d.toISOString(),
    };
  });
}

type Service = typeof SERVICES[0];
type Barber = typeof BARBERS[0];
type DayInfo = ReturnType<typeof getNext7Days>[0];

const STEP_TITLES = ["Elige tu Servicio", "Elige tu Barbero", "Fecha & Hora", "Confirmar Reserva"];

export default function ReservarPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [service, setService] = useState<Service | null>(null);
  const [barber, setBarber] = useState<Barber | null>(null);
  const [days] = useState(getNext7Days);
  const [selectedDay, setSelectedDay] = useState<DayInfo | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const goNext = () => setStep((s) => Math.min(s + 1, 4));
  const goBack = () => {
    if (step > 1) setStep((s) => s - 1);
    else router.back();
  };

  const handleConfirm = () => {
    if (!service || !barber || !selectedDay || !selectedTime) return;
    setLoading(true);

    const appointment = {
      id: Math.random().toString(36).substring(2, 11),
      service: service.name,
      serviceId: service.id,
      price: service.price,
      duration: service.duration,
      serviceImage: service.image,
      barber: barber.name,
      barberId: barber.id,
      barberImage: barber.avatar,
      date: selectedDay.label,
      dateISO: selectedDay.dateISO,
      time: selectedTime,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    try {
      const existing: typeof appointment[] = JSON.parse(localStorage.getItem("appointments") || "[]");
      existing.push(appointment);
      localStorage.setItem("appointments", JSON.stringify(existing));
      localStorage.setItem("next_appointment", JSON.stringify(appointment));
      // Legacy keys for backward compat
      localStorage.setItem("booking_service", appointment.service);
      localStorage.setItem("booking_barber", appointment.barber);
      localStorage.setItem("booking_date", appointment.date);
      localStorage.setItem("booking_time", appointment.time);
    } catch (e) {
      console.error(e);
    }

    setTimeout(() => router.push("/reserva/exito"), 500);
  };

  const canProceedStep3 = selectedDay && selectedTime;

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 border-b border-gold/20"
        style={{ background: "rgba(18,19,23,0.95)", backdropFilter: "blur(12px)" }}>
        <div className="flex items-center px-5 h-16 max-w-lg mx-auto">
          <button
            onClick={goBack}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gold/10 transition-colors text-on-surface-variant hover:text-gold"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>

          <div className="flex-1 flex flex-col items-center gap-1.5 px-4">
            <p className="text-xs font-bold text-gold tracking-[0.15em] uppercase">{STEP_TITLES[step - 1]}</p>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`h-[3px] rounded-full transition-all duration-500 ${
                    s === step ? "w-7 bg-gold" : s < step ? "w-3 bg-gold/50" : "w-3 bg-white/10"
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="w-9" />
        </div>
      </header>

      <main className="pt-20 pb-36 px-5 max-w-lg mx-auto">

        {/* ── STEP 1: Services ─────────────────────────────── */}
        {step === 1 && (
          <div className="animate-step-in pt-4">
            <p className="text-xs text-on-surface-variant/50 mb-4">Selecciona un servicio para comenzar</p>
            <div className="grid grid-cols-2 gap-3">
              {SERVICES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => { setService(s); goNext(); }}
                  className={`relative overflow-hidden rounded-2xl min-h-[148px] flex flex-col items-center justify-end p-4 text-center border-2 transition-all duration-300 active:scale-95 ${
                    service?.id === s.id ? "border-gold shadow-[0_0_20px_rgba(255,215,0,0.2)]" : "border-white/5 hover:border-gold/40"
                  }`}
                >
                  <Image src={s.image} alt={s.name} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10" />
                  {s.popular && (
                    <span className="absolute top-2 right-2 text-[8px] font-bold text-black bg-gold px-2 py-0.5 rounded-full z-10 tracking-wider">
                      POPULAR
                    </span>
                  )}
                  <div className="relative z-10">
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-white leading-tight">{s.name}</p>
                    <div className="flex items-center justify-center gap-2 mt-1.5">
                      <span className="text-sm font-bold text-gold">${s.price}</span>
                      <span className="text-[10px] text-white/50">{s.duration}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── STEP 2: Barbers ──────────────────────────────── */}
        {step === 2 && (
          <div className="animate-step-in pt-4 space-y-3">
            <p className="text-xs text-on-surface-variant/50 mb-4">Elige al profesional que te atenderá</p>
            {BARBERS.map((b) => (
              <button
                key={b.id}
                onClick={() => { setBarber(b); goNext(); }}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-300 text-left active:scale-[0.98] ${
                  barber?.id === b.id
                    ? "border-gold bg-gold/5 shadow-[0_0_20px_rgba(255,215,0,0.1)]"
                    : "border-white/5 bg-[#1a1b1f] hover:border-gold/40"
                }`}
              >
                <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0 border-2 border-gold/20">
                  <Image src={b.avatar} alt={b.name} fill sizes="56px" className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-bold text-sm text-on-surface">{b.name}</p>
                    {b.top && (
                      <span className="text-[8px] font-bold bg-gold/20 text-gold px-2 py-0.5 rounded-full tracking-wider">TOP</span>
                    )}
                  </div>
                  <p className="text-xs text-on-surface-variant/60 mt-0.5 truncate">{b.specialty}</p>
                  <div className="flex items-center gap-1 mt-1.5">
                    <span className="material-symbols-outlined text-gold text-[13px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="text-xs font-bold text-gold">{b.rating}</span>
                    <span className="text-[10px] text-on-surface-variant/40 ml-1">Calificación</span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-gold/30 shrink-0">chevron_right</span>
              </button>
            ))}
          </div>
        )}

        {/* ── STEP 3: Date & Time ──────────────────────────── */}
        {step === 3 && (
          <div className="animate-step-in pt-4">
            {/* Mini summary bar */}
            {service && barber && (
              <div className="flex items-center gap-3 p-3 rounded-xl bg-gold/5 border border-gold/20 mb-6">
                <div className="relative w-8 h-8 rounded-full overflow-hidden border border-gold/20 shrink-0">
                  <Image src={barber.avatar} alt={barber.name} fill sizes="32px" className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-white truncate">{service.name} con {barber.name}</p>
                  <p className="text-[10px] text-gold/60">${service.price} · {service.duration}</p>
                </div>
              </div>
            )}

            <div className="mb-6">
              <h3 className="text-xs font-bold text-gold tracking-[0.1em] uppercase mb-3">Selecciona una fecha</h3>
              <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
                {days.map((d, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedDay(d)}
                    className={`flex flex-col items-center px-3.5 py-3 border-2 min-w-[62px] rounded-xl transition-all duration-200 shrink-0 ${
                      selectedDay?.dayNum === d.dayNum
                        ? "bg-gold text-black border-gold shadow-[0_0_15px_rgba(255,215,0,0.3)]"
                        : "border-white/8 text-on-surface-variant hover:border-gold/40 bg-[#1a1b1f]"
                    }`}
                  >
                    <span className="text-[9px] font-bold uppercase tracking-wider">{d.dayName}</span>
                    <span className="text-xl font-bold mt-0.5">{d.dayNum}</span>
                    <span className="text-[9px] opacity-60 mt-0.5">{d.month}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-2">
              <h3 className="text-xs font-bold text-gold tracking-[0.1em] uppercase mb-3">Selecciona un horario</h3>
              {!selectedDay && (
                <p className="text-xs text-on-surface-variant/40 mb-3">Primero selecciona una fecha</p>
              )}
              <div className="grid grid-cols-3 gap-2">
                {TIME_SLOTS.map((time) => (
                  <button
                    key={time}
                    onClick={() => selectedDay && setSelectedTime(time)}
                    className={`py-3 text-xs font-bold border-2 rounded-xl transition-all duration-200 ${
                      selectedTime === time
                        ? "bg-gold text-black border-gold shadow-[0_0_12px_rgba(255,215,0,0.25)]"
                        : selectedDay
                        ? "border-white/8 text-gold hover:bg-gold/10 bg-[#1a1b1f] hover:border-gold/40"
                        : "border-white/5 text-white/20 bg-[#141418] cursor-not-allowed"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── STEP 4: Confirm ──────────────────────────────── */}
        {step === 4 && service && barber && selectedDay && selectedTime && (
          <div className="animate-step-in pt-4">
            <div className="rounded-2xl overflow-hidden border border-gold/20 mb-5"
              style={{ background: "#121317" }}>
              {/* Service hero */}
              <div className="relative h-36">
                <Image src={service.image} alt={service.name} fill sizes="(max-width: 768px) 100vw, 500px" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />
                <div className="absolute inset-0 flex flex-col justify-end p-5">
                  <span className="text-[9px] font-bold text-gold/70 tracking-[0.15em] uppercase">Servicio seleccionado</span>
                  <p className="text-xl font-bold text-white mt-1">{service.name}</p>
                </div>
              </div>

              <div className="p-5 space-y-4">
                {/* Barber */}
                <div className="flex items-center gap-3 pb-4 border-b border-white/5">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-gold/30 shrink-0">
                    <Image src={barber.avatar} alt={barber.name} fill sizes="44px" className="object-cover" />
                  </div>
                  <div>
                    <p className="text-[9px] text-gold/50 font-bold uppercase tracking-[0.15em]">Tu barbero</p>
                    <p className="text-sm font-bold text-white">{barber.name}</p>
                    <p className="text-xs text-on-surface-variant/50">{barber.specialty}</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1">
                    <span className="material-symbols-outlined text-gold text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="text-xs font-bold text-gold">{barber.rating}</span>
                  </div>
                </div>

                {/* Date & Time grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl p-3" style={{ background: "rgba(0,0,0,0.3)" }}>
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="material-symbols-outlined text-gold text-[14px]">calendar_today</span>
                      <p className="text-[9px] text-gold/50 font-bold uppercase tracking-wider">Fecha</p>
                    </div>
                    <p className="text-sm font-bold text-white leading-snug">{selectedDay.label}</p>
                  </div>
                  <div className="rounded-xl p-3" style={{ background: "rgba(0,0,0,0.3)" }}>
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="material-symbols-outlined text-gold text-[14px]">schedule</span>
                      <p className="text-[9px] text-gold/50 font-bold uppercase tracking-wider">Hora</p>
                    </div>
                    <p className="text-sm font-bold text-white">{selectedTime}</p>
                  </div>
                </div>

                {/* Duration */}
                <div className="flex justify-between items-center py-3 border-t border-white/5">
                  <span className="text-sm text-on-surface-variant/60">Duración estimada</span>
                  <span className="text-sm font-semibold text-on-surface">{service.duration}</span>
                </div>

                {/* Total */}
                <div className="flex justify-between items-center pt-3 border-t border-gold/20">
                  <span className="text-base font-bold text-gold">Total</span>
                  <span className="text-3xl font-bold text-gold">${service.price}</span>
                </div>
              </div>
            </div>

            {/* Cancel & Policy note */}
            <div className="flex items-start gap-2 p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="material-symbols-outlined text-gold/40 text-[16px] mt-0.5 shrink-0">info</span>
              <p className="text-[11px] text-on-surface-variant/40 leading-relaxed">
                Puedes cancelar o reagendar tu cita hasta 2 horas antes sin cargo adicional. Al confirmar aceptas los términos de BARBERÍA RUBÉN.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* ── Sticky Bottom CTA ──────────────────────────────── */}
      <div className="fixed bottom-0 left-0 w-full z-40 px-5 pt-3 pb-5"
        style={{ background: "linear-gradient(to top, #000000 80%, transparent)" }}>
        <div className="max-w-lg mx-auto">
          {step === 3 && (
            <button
              onClick={goNext}
              disabled={!canProceedStep3}
              className={`w-full py-4 text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-300 ${
                canProceedStep3
                  ? "bg-gold text-black hover:brightness-110 active:scale-95 shadow-[0_0_25px_rgba(255,215,0,0.2)]"
                  : "bg-white/5 text-white/20 cursor-not-allowed"
              }`}
            >
              {canProceedStep3 ? "Continuar al Resumen" : "Selecciona fecha y hora"}
            </button>
          )}
          {step === 4 && (
            <button
              onClick={handleConfirm}
              disabled={loading}
              className="w-full py-4 bg-gold text-black text-sm font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all rounded-xl shadow-[0_0_30px_rgba(255,215,0,0.25)] disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  Confirmando...
                </span>
              ) : "Confirmar Reserva"}
            </button>
          )}
          {step > 1 && (
            <p className="text-center text-[10px] text-on-surface-variant/30 mt-2 tracking-wider">
              PASO {step} DE 4
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
