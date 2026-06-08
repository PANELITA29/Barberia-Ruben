"use client";

import Link from "next/link";
import Image from "next/image";

const notifications = [
  { image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=100&q=80", text: "Tu cita con Carlos Mendoza es mañana a las 10:30 AM", time: "Hace 2 horas", unread: true },
  { image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80", text: "¡Nuevo! Califica tu experiencia con Javier Ríos", time: "Hace 1 día", unread: true },
  { image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&q=80", text: "Felicitaciones, ahora eres Miembro Gold de BARBERÍA RUBÉN", time: "Hace 3 días", unread: true },
  { image: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=100&q=80", text: "Oferta exclusiva: 20% OFF en tu próximo tratamiento capilar", time: "Hace 5 días", unread: false },
  { image: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?w=100&q=80", text: "Recordatorio: Tu pase Rubén Pass se renueva en 7 días", time: "Hace 1 semana", unread: false },
  { image: "https://images.unsplash.com/photo-1512690190571-d130d7425482?w=100&q=80", text: "Reserva confirmada: Corte Rubén con Andrés Soto", time: "Hace 2 semanas", unread: false },
];

export default function NotificacionesPage() {
  return (
    <div className="min-h-screen bg-background text-on-surface font-sans pb-24">
      <header className="fixed top-0 left-0 w-full z-50 bg-surface flex items-center px-5 h-16 border-b border-muted/30">
        <Link href="/perfil" className="text-on-surface-variant hover:text-gold transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h1 className="text-lg font-bold text-gold tracking-[0.2em] uppercase ml-4">Notificaciones</h1>
        <button className="ml-auto text-xs font-bold text-gold">Marcar todo</button>
      </header>

      <main className="pt-20 px-5 max-w-lg mx-auto">
        <div className="space-y-1">
          {notifications.map((n, i) => (
            <div
              key={i}
              className={`flex items-start gap-4 py-4 px-2 border-b border-gold/5 transition-colors hover:bg-white/[0.02] ${
                n.unread ? "border-l-2 border-gold pl-3" : ""
              }`}
            >
              <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-gold/20 bg-zinc-800">
                <Image
                  src={n.image}
                  alt="Notificación"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm ${n.unread ? "font-bold text-on-surface" : "text-on-surface-variant/80"}`}>
                  {n.text}
                </p>
                <p className="text-xs text-on-surface-variant/40 mt-1">{n.time}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
