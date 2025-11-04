import React, { useState } from "react";

// Minimal, Apple‑inspired landing + login in one component
// - Clean typography, generous whitespace, subtle dividers
// - Fully responsive
// - TypeScript types on form state
// - Replace the TODO in onSubmit with your real auth call

export default function LandingLogin() {
    const [form, setForm] = useState<{ email: string; password: string }>({ // handing login input - making sure they are strings and will return NULL if not 
        email: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const onChange = ( // onChange will update the state 
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
    const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => { // On submit - prevents defaults, sims login 
        e.preventDefault();
        setError(null);

    // super‑light client checks
        if (!form.email.includes("@")) {
            setError("Please enter a valid email.");
            return;
        }
        if (!form.password) {
            setError("Password is required.");
            return;
        }

        try {
        setLoading(true);
            // TODO: Replace with your auth request
            await new Promise((r) => setTimeout(r, 600));
            alert(`Welcome, ${form.email}! (replace alert with navigate('/app'))`);
        } catch (err) {
            setError("Login failed. Please try again.");
        } finally {
            setLoading(false);
        }
    }; // end on submit 

    // ================================================

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Top nav */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-gray-200">
        <nav className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="h-16 flex items-center justify-between">
            <button
              aria-label="Home"
              className="text-xl font-semibold tracking-tight hover:opacity-80 transition-opacity"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              The Collective
            </button>
            <div className="flex items-center gap-4">
              <a
                href="#features"
                className="hidden sm:inline-block text-sm text-gray-600 hover:text-gray-900"
              >
                Features
              </a>
              <a
                href="#about"
                className="hidden sm:inline-block text-sm text-gray-600 hover:text-gray-900"
              >
                About
              </a>
              <a
                href="#login"
                className="inline-block text-sm text-gray-900 hover:opacity-80"
              >
                Sign in
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-14 sm:pt-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Copy */}
          <div>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1]">
              Train with clarity.
              <br className="hidden sm:block" />
              Progress with intention.
            </h1>
            <p className="mt-5 text-lg text-gray-600 max-w-prose">
              Gymini keeps your workouts simple and your focus sharp. A clean space
              for logging, learning, and leveling up.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <a
                href="#login"
                className="inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium text-white bg-black hover:bg-gray-900 transition-colors"
              >
                Start training
              </a>
              <a
                href="#features"
                className="text-sm font-medium text-gray-900 hover:opacity-80"
              >
                Learn more →
              </a>
            </div>
            <div className="mt-10 flex items-center gap-3 text-xs text-gray-500">
              <div className="h-px w-8 bg-gray-200" />
              No clutter. No ads. Just progress.
            </div>
          </div>

          {/* Login Card */}
          <div id="login" className="lg:justify-self-end">
            <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-semibold tracking-tight">Sign in</h2>
              <p className="mt-1 text-sm text-gray-600">
                Use your email to continue.
              </p>

              <form onSubmit={onSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={onChange}
                    className="mt-1 block w-full rounded-xl border border-gray-300 px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-gray-200"
                    placeholder="you@domain.com"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={form.password}
                    onChange={onChange}
                    className="mt-1 block w-full rounded-xl border border-gray-300 px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-gray-200"
                    placeholder="••••••••"
                  />
                </div>

                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full bg-black px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-900 disabled:opacity-60"
                >
                  {loading ? "Signing in…" : "Sign in"}
                </button>

                <div className="text-center">
                  <a
                    href="#"
                    className="text-xs text-gray-600 hover:text-gray-900"
                  >
                    Forgot password?
                  </a>
                </div>
              </form>
            </div>
            <p className="mt-4 text-xs text-gray-500 text-center">
              By continuing you agree to our Terms and Privacy Policy.
            </p>
          </div>
        </div>
      </section>

      {/* Slim features + about to anchor links (optional, minimal content for now) */}
      <section id="features" className="mx-auto max-w-6xl px-4 sm:px-6 mt-20 sm:mt-28">
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { title: "Effortless logging", body: "Track sets in seconds with keyboard‑first controls." },
            { title: "Progress insights", body: "Clear charts that highlight what actually matters." },
            { title: "Private by default", body: "Your data stays yours. Period." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-gray-200 p-6">
              <h3 className="text-base font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-4 sm:px-6 mt-16 sm:mt-24 mb-24">
        <div className="border-t border-gray-200 pt-10">
          <h2 className="text-lg font-semibold">About</h2>
          <p className="mt-2 max-w-prose text-sm text-gray-600">
            We’re building a calm, focused fitness companion—no noise, just the tools
            you need to get better every week.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between text-xs text-gray-500">
          <span>© {new Date().getFullYear()} Gymini</span>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gray-700">Privacy</a>
            <a href="#" className="hover:text-gray-700">Terms</a>
            <a href="#" className="hover:text-gray-700">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
