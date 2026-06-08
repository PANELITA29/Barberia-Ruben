"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/supabaseClient";
import Image from "next/image";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    setLoading(true);

    const { error: authError } = await auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
          phone,
        },
      },
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    setLoading(false);
    router.push("/login?registered=true");
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-5 py-12 relative overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?w=800&q=80"
          alt="Textura de barbería"
          fill
          priority
          className="object-cover opacity-10 filter grayscale"
        />
        <div className="absolute inset-0 bg-black/60 z-10" />
      </div>

      <div className="z-10 text-center mb-8">
        <h1 className="text-2xl md:text-3xl text-gold tracking-[0.3em] font-bold uppercase mb-2">
          BARBERÍA RUBÉN
        </h1>
        <p className="text-xs font-bold text-on-surface-variant/60 tracking-[0.1em] uppercase">
          TRADICIÓN Y ESTILO
        </p>
      </div>

      <div className="z-10 w-full max-w-[440px] bg-[#1A1A1A] border border-gold/30 p-6 md:p-10 shadow-[0_0_1px_1px_rgba(255,215,0,0.1)]">
        <h2 className="text-xl text-gold mb-6 text-center">
          Crear una cuenta
        </h2>

        {error && (
          <div className="mb-4 p-3 border border-red-500/50 bg-red-500/10 text-red-400 text-sm">
            {error}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleRegister}>
          <div className="relative group">
            <label className="block text-xs font-bold text-on-surface-variant mb-2 tracking-[0.1em] uppercase">
              Nombre completo
            </label>
            <input
              type="text"
              placeholder="Escribe tu nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full bg-transparent border-b border-gold/30 focus:border-gold text-on-surface py-3 px-0 outline-none transition-all duration-300 text-base placeholder:text-on-surface-variant/30"
            />
          </div>

          <div className="relative group">
            <label className="block text-xs font-bold text-on-surface-variant mb-2 tracking-[0.1em] uppercase">
              Email
            </label>
            <input
              type="email"
              placeholder="tu@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-transparent border-b border-gold/30 focus:border-gold text-on-surface py-3 px-0 outline-none transition-all duration-300 text-base placeholder:text-on-surface-variant/30"
            />
          </div>

          <div className="relative group">
            <label className="block text-xs font-bold text-on-surface-variant mb-2 tracking-[0.1em] uppercase">
              Teléfono
            </label>
            <input
              type="tel"
              placeholder="+54 000 0000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-transparent border-b border-gold/30 focus:border-gold text-on-surface py-3 px-0 outline-none transition-all duration-300 text-base placeholder:text-on-surface-variant/30"
            />
          </div>

          <div className="relative group">
            <label className="block text-xs font-bold text-on-surface-variant mb-2 tracking-[0.1em] uppercase">
              Contraseña
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-transparent border-b border-gold/30 focus:border-gold text-on-surface py-3 px-0 outline-none transition-all duration-300 text-base placeholder:text-on-surface-variant/30"
            />
          </div>

          <div className="relative group">
            <label className="block text-xs font-bold text-on-surface-variant mb-2 tracking-[0.1em] uppercase">
              Confirmar Contraseña
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full bg-transparent border-b border-gold/30 focus:border-gold text-on-surface py-3 px-0 outline-none transition-all duration-300 text-base placeholder:text-on-surface-variant/30"
            />
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold text-black text-xs font-bold py-4 tracking-widest hover:brightness-110 active:scale-95 transition-all duration-200 uppercase disabled:opacity-50"
            >
              {loading ? "CREANDO CUENTA..." : "CREAR CUENTA"}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => router.push("/login")}
            className="text-xs font-bold text-gold hover:text-gold-dim transition-colors tracking-[0.1em] uppercase"
          >
            YA TENGO CUENTA
          </button>
        </div>
      </div>

      <p className="z-10 mt-8 text-sm text-on-surface-variant/40 max-w-xs text-center">
        Al registrarte, aceptas nuestros Términos de Servicio y Política de Privacidad.
      </p>
    </main>
  );
}
