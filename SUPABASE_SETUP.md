# Antigravity — Variables de Entorno

## Supabase (Requerido para Login/Registro)

Copia `.env.local.example` a `.env.local` y completa:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key-publica-aqui
```

### ¿Cómo obtenerlas?

1. Ve a [https://supabase.com](https://supabase.com) e inicia sesión
2. Crea un nuevo proyecto o selecciona uno existente
3. Ve a **Project Settings > API**
4. Copia:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Dependencias

```bash
npm install @supabase/supabase-js
npm install @supabase/ssr
```
