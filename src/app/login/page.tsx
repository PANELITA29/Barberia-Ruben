"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/supabaseClient";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error: authError } = await auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    setLoading(false);
    router.push("/home");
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

      <div className="relative z-10 w-full max-w-[400px] flex flex-col items-center">
        <div className="mb-12">
          <h1 className="text-2xl md:text-3xl font-bold text-gold tracking-[0.2em] uppercase text-center">
            BARBERÍA RUBÉN
          </h1>
        </div>

        <div className="w-full bg-[#1A1A1A] border border-gold/30 p-6 sm:p-8 shadow-[0_0_15px_rgba(255,215,0,0.1)]">
          <div className="mb-6">
            <h2 className="text-xl text-on-surface mb-2">Bienvenido de nuevo</h2>
            <p className="text-sm text-on-surface-variant/70">Ingresa tus credenciales para acceder al club.</p>
          </div>

          {error && (
            <div className="mb-4 p-3 border border-red-500/50 bg-red-500/10 text-red-400 text-sm">
              {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleLogin}>
            <div className="flex flex-col space-y-2">
              <label className="text-xs font-bold text-on-surface-variant tracking-[0.1em] uppercase">Email</label>
              <input
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-transparent border-b border-gold/30 text-on-surface py-3 px-0 focus:outline-none focus:border-gold transition-colors placeholder:text-on-surface-variant/30 text-base"
              />
            </div>

            <div className="flex flex-col space-y-2">
              <label className="text-xs font-bold text-on-surface-variant tracking-[0.1em] uppercase">Contraseña</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-transparent border-b border-gold/30 text-on-surface py-3 px-0 focus:outline-none focus:border-gold transition-colors placeholder:text-on-surface-variant/30 text-base"
              />
            </div>

            <div className="flex justify-end">
              <Link href="/pass" className="text-xs font-bold text-on-surface-variant/60 hover:text-gold transition-colors tracking-[0.1em] uppercase">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold text-black text-xs font-bold py-4 uppercase tracking-widest hover:brightness-110 transition-all active:scale-95 disabled:opacity-50"
            >
              {loading ? "Ingresando..." : "Ingresar"}
            </button>
          </form>

          <div className="flex items-center my-6">
            <div className="flex-grow h-[1px] bg-white/10" />
            <span className="px-4 text-[10px] font-bold text-on-surface-variant/40 tracking-[0.1em] uppercase">O CONTINUAR CON</span>
            <div className="flex-grow h-[1px] bg-white/10" />
          </div>

          <button className="w-full flex items-center justify-center space-x-3 border border-gold/30 py-3 hover:bg-white/5 transition-colors group">
            <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#FFD700" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#FFD700" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FFD700" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="#FFD700" />
            </svg>
            <span className="text-xs font-bold text-on-surface uppercase tracking-[0.1em]">Google</span>
          </button>
        </div>

        <p className="mt-6 text-sm text-on-surface-variant/50">
          ¿No tienes una cuenta?{" "}
          <button onClick={() => router.push("/register")} className="text-gold font-bold hover:underline ml-1">
            Regístrate
          </button>
        </p>
      </div>
    </main>
  );
}
