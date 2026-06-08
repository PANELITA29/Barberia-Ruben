"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
  "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM",
];

const dayNames = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const monthNames = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

export default function HorarioPage() {
  const router = useRouter();
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const days = useMemo(() => {
    const today = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      return {
        dayName: dayNames[d.getDay()],
        dayNum: d.getDate(),
        month: monthNames[d.getMonth()],
        dateISO: d.toISOString().split("T")[0],
        label: `${dayNames[d.getDay()]} ${d.getDate()} ${monthNames[d.getMonth()]}`,
      };
    });
  }, []);

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans pb-24 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80"
          alt="Calendario minimalista"
          fill
          priority
          className="object-cover opacity-10 filter grayscale"
        />
        <div className="absolute inset-0 bg-black/60 z-10" />
      </div>

      <header className="fixed top-0 left-0 w-full z-50 bg-surface flex items-center px-5 h-16 border-b border-muted/30">
        <button onClick={() => router.back()} className="text-on-surface-variant hover:text-gold transition-colors relative z-10">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-gold tracking-[0.2em] uppercase ml-4 relative z-10">Selecciona tu horario</h1>
      </header>

      <main className="pt-20 px-5 max-w-lg mx-auto relative z-10">
        <div className="mb-6">
          <h3 className="text-xs font-bold text-gold tracking-[0.1em] uppercase mb-4">Fecha</h3>
          <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
            {days.map((d, i) => (
              <button
                key={i}
                onClick={() => setSelectedDayIdx(i)}
                className={`flex flex-col items-center px-4 py-3 border min-w-[60px] transition-all ${
                  i === selectedDayIdx
                    ? "bg-gold text-black border-gold"
                    : "border-gold/30 text-on-surface-variant hover:border-gold"
                }`}
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.1em]">{d.dayName}</span>
                <span className="text-lg font-bold mt-1">{d.dayNum}</span>
                <span className="text-[8px] opacity-60 mt-0.5">{d.month}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-xs font-bold text-gold tracking-[0.1em] uppercase mb-4">Horario</h3>
          <div className="grid grid-cols-3 gap-2">
            {timeSlots.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`py-3 text-xs font-bold border transition-all ${
                  selectedTime === time
                    ? "bg-gold text-black border-gold"
                    : "border-gold/30 text-gold hover:bg-gold/10"
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => {
            const selected = days[selectedDayIdx];
            localStorage.setItem("booking_date", selected.label);
            localStorage.setItem("booking_date_iso", selected.dateISO);
            localStorage.setItem("booking_time", selectedTime!);
            router.push("/reserva/confirmar");
          }}
          disabled={!selectedTime}
          className={`w-full py-4 text-xs font-bold uppercase tracking-widest active:scale-95 transition-all ${
            selectedTime
              ? "bg-gold text-black hover:brightness-110"
              : "bg-gold/20 text-gold/40 cursor-not-allowed"
          }`}
        >
          Confirmar Horario
        </button>
      </main>
    </div>
  );
}
