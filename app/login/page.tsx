/*
  Student Name: Minyan Liu
  Date: November 29, 2026

  Program: IMR admin login page.
  This client page is a separate route at /login so the movie list stays
  uncluttered. An admin signs in with the Supabase Auth email and password.
  Guests use this page only. After a successful login the form is replaced
  by a Next.js Link back to the movies list. The navbar Login link is also
  a Link. 

  Input: email and password typed into the form. The current session comes
  from supabase.auth.getSession and onAuthStateChange.
  Processing: Zod checks the email format and password length first.
  signInWithPassword creates a session only after the values pass.
  signOut clears the session. A session means this user is treated as admin.
  Output: a login form, a login error, or a logged-in message with Log out.
*/

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { loginSchema } from "@/lib/loginSchema";

export default function LoginPage() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // PART 1 — keep isAdmin in sync with the Supabase session
  useEffect(() => {
    if (!supabase) {
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setIsAdmin(Boolean(data.session));
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAdmin(Boolean(session));
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  // PART 2 — Zod checks format, then sign in
  async function handleLogin(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setLoginError(parsed.error.issues[0]?.message ?? "Invalid login details.");
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });
    if (error) {
      setLoginError(error.message);
      return;
    }
    setLoginError("");
    setPassword("");
  }

  // PART 3 — sign out on this page
  async function handleLogout() {
    await supabase.auth.signOut();
  }

  // PART 4 — show the form, or a logged-in message
  return (
    <main className="flex-1 w-full max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold text-slate-900">Admin log in</h1>

      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
        {isAdmin ? (
          <div className="space-y-4">
            <p>You are already logged in as admin.</p>
            <div className="flex gap-2">
              <Link
                href="/"
                className="rounded bg-slate-900 px-4 py-2 text-sm text-white"
              >
                Go to movies
              </Link>
              <button
                type="button"
                className="rounded border border-slate-300 px-4 py-2 text-sm text-red-600"
                onClick={handleLogout}
              >
                Log out
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-3">
            <label className="block text-sm">
              Email
              <input
                className="mt-1 block w-full rounded border border-slate-300 p-2"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label className="block text-sm">
              Password
              <input
                type="password"
                className="mt-1 block w-full rounded border border-slate-300 p-2"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            <button type="submit" className="rounded bg-slate-900 px-4 py-2 text-white">
              Admin log in
            </button>
            {loginError && <p className="text-sm text-red-700">{loginError}</p>}
          </form>
        )}
      </section>
    </main>
  );
}
