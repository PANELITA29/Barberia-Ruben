"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/supabaseClient";

export default function EditarPerfilPage() {
  const router = useRouter();
  const [nameInput, setNameInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    auth.getUser().then(({ data, error }) => {
      if (error) return;
      const user = data?.user;
      const meta = user?.user_metadata;
      setNameInput(meta?.full_name || "");
      setPhoneInput(meta?.phone || "");
      setUserEmail(user?.email || "");
    });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await auth.updateUser({
      data: { full_name: nameInput, phone: phoneInput },
    });
    setLoading(false);
    router.push("/perfil");
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans pb-24">
      <header className="fixed top-0 left-0 w-full z-50 bg-surface flex items-center px-5 h-16 border-b border-muted/30">
        <Link href="/perfil" className="text-on-surface-variant hover:text-gold transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h1 className="text-lg font-bold text-gold tracking-[0.2em] uppercase ml-4">Editar Perfil</h1>
      </header>

      <main className="pt-20 px-5 max-w-lg mx-auto">
        <div className="flex flex-col items-center mb-8">
          <div className="relative w-20 h-20 rounded-full border-2 border-gold overflow-hidden mb-3 bg-gradient-to-br from-zinc-700 to-zinc-900 flex items-center justify-center">
            <span className="material-symbols-outlined text-gold !text-4xl">person</span>
            <div className="absolute bottom-0 right-0 w-6 h-6 bg-gold rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-black !text-sm">camera_alt</span>
            </div>
          </div>
        </div>

        <form className="space-y-6" onSubmit={handleSave}>
          <div>
            <label className="block text-xs font-bold text-on-surface-variant mb-2 tracking-[0.1em] uppercase">Nombre</label>
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="w-full bg-transparent border-b border-gold/30 focus:border-gold text-on-surface py-3 px-0 outline-none transition-all text-base"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-on-surface-variant mb-2 tracking-[0.1em] uppercase">Teléfono</label>
            <input
              type="tel"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              className="w-full bg-transparent border-b border-gold/30 focus:border-gold text-on-surface py-3 px-0 outline-none transition-all text-base"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-on-surface-variant mb-2 tracking-[0.1em] uppercase">Email</label>
            <input
              type="email"
              value={userEmail}
              readOnly
              className="w-full bg-transparent border-b border-gold/30 text-on-surface/50 py-3 px-0 outline-none text-base cursor-not-allowed"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gold text-black text-xs font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all disabled:opacity-50"
          >
            {loading ? "GUARDANDO..." : "Guardar Cambios"}
          </button>

          <button className="w-full py-4 border border-gold/50 text-gold text-xs font-bold uppercase tracking-widest hover:bg-gold/10 active:scale-95 transition-all">
            Cambiar Contraseña
          </button>
        </form>
      </main>
    </div>
  );
}
