"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function ReservaExitosaPage() {
  const router = useRouter();
  const [appointment, setAppointment] = useState({
    service: "", barber: "", date: "", time: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("next_appointment");
    if (saved) {
      const parsed = JSON.parse(saved);
      setTimeout(() => setAppointment(parsed), 0);
    }
  }, []);

  const addToCalendar = () => {
    const now = new Date();
    const startDate = new Date(now);
    startDate.setDate(startDate.getDate() + 1);
    const timeMatch = appointment.time.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (timeMatch) {
      let hours = parseInt(timeMatch[1]);
      const minutes = parseInt(timeMatch[2]);
      const ampm = timeMatch[3].toUpperCase();
      if (ampm === "PM" && hours !== 12) hours += 12;
      if (ampm === "AM" && hours === 12) hours = 0;
      startDate.setHours(hours, minutes, 0);
    } else {
      startDate.setHours(10, 0, 0);
    }
    const endDate = new Date(startDate);
    endDate.setHours(endDate.getHours() + 1);

    const formatICS = (d: Date) =>
      d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Barbería Rubén//ES",
      "BEGIN:VEVENT",
      `DTSTART:${formatICS(startDate)}`,
      `DTEND:${formatICS(endDate)}`,
      `SUMMARY:Corte en BARBERÍA RUBÉN - ${appointment.service}`,
      `DESCRIPTION:Barbero: ${appointment.barber}\\nFecha: ${appointment.date}\\nHora: ${appointment.time}`,
      "LOCATION:BARBERÍA RUBÉN",
      "BEGIN:VALARM",
      "TRIGGER:-PT15M",
      "ACTION:DISPLAY",
      "DESCRIPTION:Recordatorio de tu cita",
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `cita-barberia-ruben.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans flex flex-col items-center justify-center px-5 relative overflow-hidden py-12">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1512690190571-d130d7425482?w=800&q=80"
          alt="Celebración"
          fill
          priority
          className="object-cover opacity-10 filter grayscale"
        />
        <div className="absolute inset-0 bg-black/60 z-10" />
      </div>

      <div className="w-full max-w-md text-center relative z-10">
        <div className="mb-6">
          <div className="w-24 h-24 border-2 border-gold rounded-full flex items-center justify-center mx-auto animate-float">
            <span className="material-symbols-outlined text-gold !text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gold mb-2">¡Reserva Confirmada!</h1>
        <p className="text-sm text-on-surface-variant mb-8">Tu cita está asegurada. Te esperamos.</p>

        <div className="bg-[#1A1A1A] border border-gold/30 p-6 mb-6 text-left rounded-2xl shadow-xl">
          <div className="space-y-3">
            {[
              { label: "Servicio", value: appointment.service },
              { label: "Barbero", value: appointment.barber },
              { label: "Fecha", value: appointment.date },
              { label: "Hora", value: appointment.time },
            ].map((item, i) => (
              <div key={i} className="flex justify-between py-2 border-b border-gold/10 last:border-0">
                <span className="text-sm text-on-surface-variant">{item.label}</span>
                <span className="text-sm text-on-surface font-medium">{item.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-gold/20 flex flex-col items-center">
            <div className="p-2 bg-white rounded-xl shadow-[0_0_15px_rgba(255,215,0,0.3)]">
              <svg className="w-28 h-28 text-black" viewBox="0 0 100 100" fill="currentColor">
                <rect x="10" y="10" width="25" height="25" rx="2" fill="none" stroke="currentColor" strokeWidth="6"/>
                <rect x="16" y="16" width="13" height="13" rx="1" />
                <rect x="65" y="10" width="25" height="25" rx="2" fill="none" stroke="currentColor" strokeWidth="6"/>
                <rect x="71" y="16" width="13" height="13" rx="1" />
                <rect x="10" y="65" width="25" height="25" rx="2" fill="none" stroke="currentColor" strokeWidth="6"/>
                <rect x="16" y="71" width="13" height="13" rx="1" />
                <rect x="45" y="45" width="10" height="10" rx="1"/>
                <rect x="45" y="15" width="8" height="20" rx="1"/>
                <rect x="15" y="45" width="20" height="8" rx="1"/>
                <rect x="65" y="45" width="20" height="15" rx="1"/>
                <rect x="45" y="65" width="12" height="20" rx="1"/>
                <rect x="65" y="65" width="20" height="8" rx="1"/>
                <rect x="75" y="75" width="15" height="15" rx="1"/>
              </svg>
            </div>
            <p className="text-[10px] text-gold font-bold tracking-[0.2em] uppercase mt-3">TU PASE DIGITAL</p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-xs text-gold font-bold">Tu cita comienza en</p>
          <div className="text-4xl font-bold text-gold">23h 45m</div>
        </div>

        <div className="flex gap-4 mt-8 w-full">
          <button
            onClick={() => router.push("/home")}
            className="flex-1 py-4 border border-gold/50 text-gold text-xs font-bold uppercase tracking-widest hover:bg-gold/10 active:scale-95 transition-all"
          >
            Volver al Inicio
          </button>
          <button
            onClick={addToCalendar}
            className="flex-[2] py-4 bg-gold text-black text-xs font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all"
          >
            Agregar al Calendario
          </button>
        </div>
      </div>
    </div>
  );
}
