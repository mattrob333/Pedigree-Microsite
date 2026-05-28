import Link from "next/link";
import { navItems } from "@/lib/data";
import { LogoutButton } from "./LogoutButton";

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-[100dvh] bg-mist text-ink">
      <header className="sticky top-0 z-20 border-b border-line/80 bg-mist/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-panel bg-ink text-sm font-bold text-white">
              P
            </span>
            <span>
              <span className="block text-sm font-semibold tracking-tight">Pedigree</span>
              <span className="block text-[11px] text-slateText">Private investor room</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-panel px-3 py-2 text-xs font-semibold text-slateText transition duration-300 hover:bg-white hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <LogoutButton />
        </div>
        <nav className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-3 lg:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-panel border border-line bg-white px-3 py-2 text-xs font-semibold text-slateText"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
      {children}
      <footer className="border-t border-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 text-sm text-slateText md:grid-cols-[1fr_auto] md:px-6">
          <p>Confidential materials. Do not forward without permission from Tier 4 Intelligence.</p>
          <p className="font-mono text-xs">Responsibility Layer for AI Agent Governance</p>
        </div>
      </footer>
    </main>
  );
}

export function Section({
  eyebrow,
  title,
  children,
  compact = false
}: {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <section className={compact ? "py-10" : "py-16 md:py-24"}>
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="max-w-3xl">
          {eyebrow ? (
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-steel">{eyebrow}</p>
          ) : null}
          <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">{title}</h2>
        </div>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary"
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  const className =
    variant === "primary"
      ? "bg-ink text-white hover:bg-charcoal"
      : "border border-line bg-white text-ink hover:border-steel";

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-panel px-5 py-3 text-sm font-semibold transition duration-300 active:scale-[0.98] ${className}`}
    >
      {children}
    </Link>
  );
}

export function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-panel border border-line bg-white p-5 shadow-panel">
      <p className="text-2xl font-semibold tracking-tight text-ink">{value}</p>
      <p className="mt-2 text-sm leading-6 text-slateText">{label}</p>
    </div>
  );
}

export function ImageFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="rounded-panel border border-line bg-white p-2 shadow-soft">
      <img src={src} alt={alt} className="aspect-video w-full rounded-[6px] object-cover" />
    </div>
  );
}
