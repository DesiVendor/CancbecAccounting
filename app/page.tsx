import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import { business, services } from "@/lib/site";

const featured = ["personal-income-tax-return", "bookkeeping-accounting", "corporate-tax-return"]
  .map((slug) => services.find((s) => s.slug === slug)!)
  .filter(Boolean);

const steps = [
  { n: "1", title: "Pick a service", body: "Browse clear, upfront prices. Not sure? Start with the free 30-minute consultation." },
  { n: "2", title: "Choose a time", body: "Book a slot that suits you, Monday to Friday, 9 AM to 6 PM. Confirmation arrives by email." },
  { n: "3", title: "Meet and relax", body: "Bring your documents and questions. We take care of the numbers and the filing." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden px-5 pb-20 pt-32 sm:pt-44">
        <div className="hero-orb -left-20 top-10 h-80 w-80 bg-[#cfe0ff]" />
        <div className="hero-orb right-0 top-40 h-96 w-96 bg-[#e3dcff]" />
        <div className="hero-orb bottom-0 left-1/3 h-72 w-72 bg-[#c9f2ee]" />

        <div className="relative mx-auto max-w-4xl text-center animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-4 py-1.5 text-sm text-ink-2 backdrop-blur">
            <span className="size-2 rounded-full bg-g-green" /> Now booking for tax season 2027
          </p>
          <h1 className="mt-7 text-5xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-7xl">
            Accounting and tax,
            <br />
            <span className="text-gradient">made simple.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted text-pretty sm:text-xl">
            Bookkeeping, cloud accounting and tax returns for individuals, the self-employed and small businesses across Greater Montreal.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/book" className="rounded-full bg-brand px-7 py-3.5 text-base font-medium text-white shadow-lg shadow-brand/20 transition hover:bg-brand-dark">
              Book an appointment
            </Link>
            <Link href="/services" className="group inline-flex items-center gap-1 rounded-full px-6 py-3.5 text-base font-medium text-brand hover:bg-brand-tint">
              Explore services <Icon name="arrow" className="size-4 transition group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Product-style visual */}
        <Reveal className="relative mx-auto mt-20 max-w-5xl">
          <div className="card grid gap-4 p-4 sm:grid-cols-3 sm:p-6">
            <div className="rounded-3xl bg-mist p-6 sm:col-span-2">
              <p className="text-sm text-muted">Your tax return</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight">T1 + TP-1 · 2026</p>
              <div className="mt-6 space-y-3">
                {[
                  ["Documents received", "done"],
                  ["Deductions and credits reviewed", "done"],
                  ["Filed with CRA and Revenu Québec", "now"],
                ].map(([label, state]) => (
                  <div key={label} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3">
                    <span className={`grid size-6 place-items-center rounded-full ${state === "done" ? "bg-g-green text-white" : "bg-brand-tint text-brand"}`}>
                      {state === "done" ? <Icon name="check" className="size-3.5" /> : <span className="size-2 animate-pulse rounded-full bg-brand" />}
                    </span>
                    <span className="text-sm font-medium">{label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="rounded-3xl bg-ink p-6 text-white">
                <Icon name="calendar" className="size-6 text-white/70" />
                <p className="mt-6 text-sm text-white/60">Next appointment</p>
                <p className="text-lg font-semibold">Tuesday, 10:30 AM</p>
                <p className="text-sm text-white/60">Personal Tax Consultation</p>
              </div>
              <div className="flex-1 rounded-3xl bg-gradient-to-br from-brand to-[#6a4cff] p-6 text-white">
                <p className="text-sm text-white/70">Start for</p>
                <p className="text-4xl font-semibold tracking-tight">Free</p>
                <p className="mt-1 text-sm text-white/70">30-minute intro call</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Bento: what we do */}
      <section className="px-5 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal className="max-w-2xl">
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Everything your finances need. In one place.</h2>
            <p className="mt-4 text-lg text-muted">From your first business registration to year-end, Canbec keeps your books tidy and your filings on time.</p>
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-6">
            <Reveal className="md:col-span-4">
              <div className="card h-full overflow-hidden p-8 sm:p-10">
                <Icon name="cloud" className="size-9 text-brand" />
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">Cloud bookkeeping</h3>
                <p className="mt-2 max-w-md text-muted">Accurate, up-to-date books you can see anytime. Built for small businesses, corporations and e-commerce entrepreneurs.</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {["Monthly reconciliation", "Expense tracking", "Year-end records", "Financial statements"].map((t) => (
                    <span key={t} className="rounded-full bg-brand-tint px-3 py-1.5 text-sm font-medium text-brand-dark">{t}</span>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal className="md:col-span-2" delay={80}>
              <div className="card h-full bg-ink p-8 text-white">
                <Icon name="person" className="size-9 text-white/80" />
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">Personal tax</h3>
                <p className="mt-2 text-white/60">T1 and TP-1 returns, prepared and filed for you.</p>
                <p className="mt-8 text-5xl font-semibold tracking-tight">$60</p>
              </div>
            </Reveal>
            <Reveal className="md:col-span-2" delay={0}>
              <div className="card h-full p-8">
                <Icon name="building" className="size-9 text-g-green" />
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">Corporate tax</h3>
                <p className="mt-2 text-muted">T2 and CO-17 returns with a year-end review.</p>
              </div>
            </Reveal>
            <Reveal className="md:col-span-2" delay={80}>
              <div className="card h-full p-8">
                <Icon name="receipt" className="size-9 text-g-red" />
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">GST/HST & QST</h3>
                <p className="mt-2 text-muted">Registration and filing, explained clearly. First consult is free.</p>
              </div>
            </Reveal>
            <Reveal className="md:col-span-2" delay={160}>
              <div className="card h-full p-8">
                <Icon name="shield" className="size-9 text-[#6a4cff]" />
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">Tax notices</h3>
                <p className="mt-2 text-muted">Help with CRA and Revenu Québec notices, reassessments and corrections.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Popular services */}
      <section className="bg-white px-5 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Popular services</h2>
              <p className="mt-3 text-lg text-muted">Upfront pricing. No surprises.</p>
            </div>
            <Link href="/services" className="group inline-flex items-center gap-1 font-medium text-brand">
              See all {services.length} services <Icon name="arrow" className="size-4 transition group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {featured.map((s, i) => (
              <Reveal key={s.slug} delay={i * 80}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-5 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Booking takes a minute.</h2>
            <p className="mt-3 text-lg text-muted">Three steps. That’s it.</p>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 100}>
                <div className="card h-full p-8">
                  <span className="grid size-11 place-items-center rounded-full bg-brand-tint text-lg font-semibold text-brand">{s.n}</span>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-muted">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24">
        <Reveal className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-8 py-16 text-center text-white sm:px-16 sm:py-20">
            <div className="hero-orb -left-10 -top-10 h-64 w-64 bg-brand opacity-40" />
            <div className="hero-orb -bottom-16 right-0 h-72 w-72 bg-[#6a4cff] opacity-40" />
            <div className="relative">
              <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Let’s get your numbers in order.</h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">Start with a free 30-minute consultation, or call us at {business.phone}.</p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/book" className="rounded-full bg-white px-7 py-3.5 font-medium text-ink transition hover:bg-white/90">Book now</Link>
                <Link href="/contact" className="rounded-full px-7 py-3.5 font-medium text-white ring-1 ring-white/30 transition hover:bg-white/10">Contact us</Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
