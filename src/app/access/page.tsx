"use client";

import { FormEvent, useState } from "react";

export default function AccessPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");

    const response = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });

    if (response.ok) {
      window.location.href = new URLSearchParams(window.location.search).get("from") || "/";
      return;
    }

    const payload = await response.json().catch(() => null);
    setError(payload?.error || "Unable to verify access.");
    setBusy(false);
  }

  return (
    <main className="min-h-[100dvh] bg-mist px-5 py-8 text-ink">
      <div className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-6xl items-center">
        <section className="grid w-full gap-8 lg:grid-cols-[1fr_440px] lg:items-center">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-steel">
              Private investor microsite
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl">
              Pedigree
            </h1>
            <p className="mt-5 max-w-2xl text-xl leading-8 text-slateText">
              This private Pedigree investor microsite contains confidential product, market,
              and strategy materials. Enter the access password to continue.
            </p>
            <div className="mt-10 grid max-w-3xl gap-3 text-sm text-slateText sm:grid-cols-3">
              {["Responsibility Layer", "Agent Governance", "Audit Evidence"].map((item) => (
                <div key={item} className="rounded-panel border border-line bg-white p-4 shadow-panel">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={submit} className="rounded-panel border border-line bg-white p-6 shadow-soft">
            <label className="text-sm font-semibold text-ink" htmlFor="password">
              Access password
            </label>
            <input
              id="password"
              className="mt-3 w-full rounded-panel border border-line px-4 py-3 text-base outline-none transition focus:border-steel focus:ring-4 focus:ring-steel/10"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoFocus
            />
            {error ? <p className="mt-3 text-sm font-medium text-danger">{error}</p> : null}
            <button
              className="mt-5 w-full rounded-panel bg-ink px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-charcoal active:scale-[0.99]"
              type="submit"
              disabled={busy}
            >
              {busy ? "Checking access" : "Enter microsite"}
            </button>
            <p className="mt-5 text-xs leading-5 text-slateText">
              Confidential materials. Do not forward without permission from Tier 4 Intelligence.
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}
