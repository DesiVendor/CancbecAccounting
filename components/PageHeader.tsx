import type { ReactNode } from "react";

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden px-5 pb-14 pt-32 text-center sm:pt-40">
      <div className="hero-orb -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 bg-[#cfe0ff]" />
      <div className="relative mx-auto max-w-3xl animate-rise">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">{eyebrow}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{title}</h1>
        {children && <div className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted text-pretty sm:text-xl">{children}</div>}
      </div>
    </section>
  );
}
