"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Step 1 — create the user via the API
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      setLoading(false);
      setError(data.error ?? "Registration failed");
      return;
    }

    // Step 2 — sign in immediately after successful registration
    const signInRes = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (signInRes?.error) {
      setError("Account created, but sign-in failed. Please log in manually.");
      return;
    }

    router.push("/account");
    router.refresh();
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-velora-black px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <Link
          href="/"
          className="mb-8 inline-block font-display text-2xl font-bold tracking-[0.22em] text-white"
        >
          VELORA
        </Link>

        <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-white/60">
          Join the VELORA universe. Dream bigger. Shop bolder.
        </p>

        <form onSubmit={submit} className="mt-8 space-y-4">
          <div>
            <label className="mb-2 block text-xs uppercase tracking-wider text-white/60">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:border-violet-500/50"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs uppercase tracking-wider text-white/60">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:border-violet-500/50"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs uppercase tracking-wider text-white/60">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:border-violet-500/50"
              placeholder="At least 6 characters"
            />
          </div>

          {error && (
            <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white shadow-[0_4px_15px_rgba(139,92,246,0.4)] transition-all hover:shadow-[0_4px_25px_rgba(139,92,246,0.6)] disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Create Account"} <ArrowRight size={14} />
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-white/50">
          Already have an account?{" "}
          <Link href="/login" className="text-violet-400 hover:text-violet-300">
            Sign in
          </Link>
        </p>
      </motion.div>
    </main>
  );
}