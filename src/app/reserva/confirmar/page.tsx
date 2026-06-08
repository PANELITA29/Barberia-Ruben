"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { auth, supabase } from "@/lib/supabaseClient";

export default function ConfirmarPage() {
  const router = useRouter();
  const [data, setData] = useState({
    serviceId: "",
    barberId: "",
    service: "",
    barber: "",
    date: "",
    time: "",
    extras: "",
    price: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setTimeout(() => {
      setData({
        serviceId: localStorage.getItem("booking_service_id") || "",
        barberId: localStorage.getItem("booking_barber_id") || "",
        service: localStorage.getItem("booking_service") || "Corte Rubén",
        barber: localStorage.getItem("booking_barber") || "Carlos Mendoza",
        date: localStorage.getItem("booking_date") || "Jueves 24 de Junio",
        time: localStorage.getItem("booking_time") || "10:30 AM",
        extras: localStorage.getItem("booking_extras") || "—",
        price: localStorage.getItem("booking_price") || "$35",
      });
    }, 0);
  }, []);

  const handleConfirm = async () => {
    setLoading(true);
    setError(null);

    try {
      const { data: authData, error: authError } = await auth.getUser();
      if (authError || !authData?.user) {
        setError("Debes iniciar sesión para confirmar una reserva.");
        setLoading(false);
        return;
      }
      const userId = authData.user.id;

      const dateStr =
        localStorage.getItem("booking_date_iso") ||
        new Date().toISOString().split("T")[0];

      // Parsear hora (e.g. "10:30 AM" → "10:30:00")
      const [timePart, meridian] = data.time.split(" ");
      const [hours, minutes] = timePart.split(":").map(Number);
      let hour24 = hours;
      if (meridian === "PM" && hours !== 12) hour24 += 12;
      if (meridian === "AM" && hours === 12) hour24 = 0;
      const timeStr = `${String(hour24).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:00`;

      // Si no se tienen IDs de base de datos (caso de navegación directa), obtenerlos por nombre
      let serviceId = data.serviceId;
      let barberId = data.barberId;

      if (!serviceId) {
        const { data: svc } = await supabase
          .from("services")
          .select("id")
          .eq("name", data.service)
          .single();
        serviceId = svc?.id || "";
      }

      if (!barberId) {
        const { data: brb } = await supabase
          .from("barbers")
          .select("id")
          .eq("name", data.barber)
          .single();
        barberId = brb?.id || "";
      }

      if (!serviceId || !barberId) {
        setError("No se pudo identificar el servicio o barbero. Intenta nuevamente.");
        setLoading(false);
        return;
      }

      // Insertar cita en Supabase
      const { error: insertError } = await supabase.from("appointments").insert({
        user_id: userId,
        service_id: serviceId,
        barber_id: barberId,
        appointment_date: dateStr,
        appointment_time: timeStr,
        extras: data.extras !== "—" ? data.extras : null,
        status: "confirmed",
      });

      if (insertError) {
        setError("Error al guardar la reserva: " + insertError.message);
        setLoading(false);
        return;
      }

      // Limpiar localStorage del flujo de reserva
      [
        "booking_service_id", "booking_barber_id", "booking_service",
        "booking_barber", "booking_date", "booking_time", "booking_extras",
        "booking_price",
      ].forEach((k) => localStorage.removeItem(k));

      router.push("/reserva/exito");
    } catch (err: unknown) {
      setError("Error inesperado: " + (err as Error).message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans flex flex-col items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 border-2 border-gold rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="material-symbols-outlined text-gold !text-4xl">check</span>
          </div>
          <h2 className="text-2xl font-bold text-on-surface">¡Casi listo!</h2>
          <p className="text-sm text-on-surface-variant mt-1">Revisa tu reserva antes de confirmar</p>
        </div>

        <div className="bg-[#1A1A1A] border border-gold/30 p-6 mb-8 rounded-2xl">
          <h3 className="text-xs font-bold text-gold tracking-[0.1em] uppercase mb-4">Resumen de Reserva</h3>

          <div className="flex items-center gap-4 mb-4 border-b border-gold/10 pb-4">
            <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-gold/20 shrink-0 bg-zinc-800">
              <Image
                src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=150&q=80"
                alt={data.service}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gold/60 tracking-wider uppercase">Servicio</p>
              <p className="text-sm font-bold text-white">{data.service}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-6 border-b border-gold/10 pb-4">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gold/20 shrink-0 bg-zinc-800">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80"
                alt={data.barber}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gold/60 tracking-wider uppercase">Barbero</p>
              <p className="text-sm font-bold text-white">{data.barber}</p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { label: "Fecha", value: data.date },
              { label: "Hora", value: data.time },
              { label: "Adicionales", value: data.extras || "—" },
            ].map((item, i) => (
              <div key={i} className="flex justify-between py-2 border-b border-gold/10 last:border-0">
                <span className="text-sm text-on-surface-variant">{item.label}</span>
                <span className="text-sm text-on-surface font-medium">{item.value}</span>
              </div>
            ))}
            <div className="flex justify-between pt-3">
              <span className="text-base font-bold text-gold">Total</span>
              <span className="text-xl font-bold text-gold">{data.price}</span>
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-900/30 border border-red-500/50 rounded-lg text-red-400 text-xs">
            {error}
          </div>
        )}

        <div className="flex gap-4">
          <button
            onClick={() => router.push("/reserva/horario")}
            disabled={loading}
            className="flex-1 py-4 border border-gold/50 text-gold text-xs font-bold uppercase tracking-widest hover:bg-gold/10 active:scale-95 transition-all disabled:opacity-50"
          >
            Editar
          </button>
          <button
            onClick={handleConfirm}
            disabled={loading}
            className="flex-[2] py-4 bg-gold text-black text-xs font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                Guardando...
              </>
            ) : (
              "Confirmar Reserva"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
