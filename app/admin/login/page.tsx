"use client";
import { useState } from "react";
import Image from "next/image";
import { signIn } from "next-auth/react";
import { Eye, EyeOff } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit() {
    setBusy(true);
    setError("");
    try {
      const result = await signIn("credentials", {
        email: email.trim(),
        password,
        callbackUrl: "/admin",
        redirect: false,
      });
      if (result?.ok && !result.error) {
        window.location.assign(result.url ?? "/admin");
        return;
      }
      setError(
        result?.error === "CredentialsSignin"
          ? "Sign-in failed. Check your email and password; repeated attempts may be temporarily limited."
          : "Sign-in failed. Please try again; if this continues, contact the site administrator.",
      );
    } catch {
      setError("Could not reach the sign-in service. Your entries are still here; please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-stone-100 p-4 text-stone-900">
      <div className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-6 shadow">
        {/* Light-background logo (brown version from the client) */}
        <Image src="/logo-light.png" alt="Taste haven Bites & Food" width={220} height={80} className="mx-auto" priority />
        <form onSubmit={(event) => { event.preventDefault(); void submit(); }} className="space-y-4">
          <input name="email" value={email} onChange={(e) => setEmail(e.target.value)} type="email" autoComplete="username" placeholder="Email" aria-label="Email" required className="w-full rounded-lg border p-2.5" />
          <div className="relative">
            <input name="password" value={password} onChange={(e) => setPassword(e.target.value)} type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Password" aria-label="Password" required className="w-full rounded-lg border p-2.5 pr-12" />
            <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} className="absolute inset-y-0 right-0 inline-flex items-center px-3 text-stone-600 hover:text-stone-900">
              {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
            </button>
          </div>
          {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
          <button type="submit" disabled={busy} className="w-full rounded-lg bg-orange-500 p-2.5 font-semibold text-white disabled:opacity-50">
            {busy ? "Signing in…" : "Log in"}
          </button>
        </form>
      </div>
    </main>
  );
}
