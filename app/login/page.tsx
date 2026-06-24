"use client";

import { Suspense, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Email o contraseña incorrectos.");
      return;
    }

    router.push(searchParams.get("callbackUrl") ?? "/admin");
  }

  return (
    <main className="flex flex-1 items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-5 border border-ink/15 bg-paper p-8"
      >
        <div className="mb-2 flex items-center gap-2">
          <span className="registration-mark text-ink/40" aria-hidden />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50">
            Acceso editorial
          </span>
        </div>
        <h1 className="font-display text-2xl italic text-ink">Iniciar sesión</h1>

        <div className="space-y-1">
          <label htmlFor="email" className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/60">
            Email
          </label>
          <Input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="password" className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/60">
            Contraseña
          </label>
          <Input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <p className="font-sans text-sm text-red-700">{error}</p>}

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Entrando..." : "Entrar"}
        </Button>
      </form>
    </main>
  );
}
