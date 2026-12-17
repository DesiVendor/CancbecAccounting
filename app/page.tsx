import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { business, formatPrice, services } from "@/lib/site";

const steps = [
  { n: "1", title: "Pick a service", body: "Browse clear, upfront prices. Not sure? Start with the free 30-minute consultation." },
  { n: "2", title: "Choose a time", body: "See live availability and pick a slot, Monday to Friday, 9 AM to 6 PM." },
  { n: "3", title: "Get confirmed instantly", body: "You get a booking reference right away, plus a calendar invite. Bring your documents and we handle the rest." },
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

        {/* Quick book: every service, one tap to book */}
        <div className="relative mx-auto mt-16 max-w-5xl animate-rise [animation-delay:150ms]">
          <div className="card p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-4 pt-1">
              <div>
                <h2 className="text-xl font-semibold tracking-tight">Book in under a minute</h2>
                <p className="text-sm text-muted">Pick a service to see live availability.</p>
              </div>
              <p className="inline-flex items-center gap-2 rounded-full bg-[#e6f4ea] px-3 py-1 text-xs font-semibold text-[#137333]">
                <Icon name="clock" className="size-3.5" /> Mon–Fri · 9 AM – 6 PM
              </p>
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`/book?service=${s.slug}`}
                  className="group flex items-center gap-3 rounded-2xl bg-mist p-4 transition hover:bg-brand-tint"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-brand shadow-sm">
                    <Icon name={s.icon} className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold leading-snug">{s.name}</span>
                    <span className="block text-xs text-muted">
                      {s.duration} · <span className={s.price === 0 ? "font-semibold text-g-green" : ""}>{formatPrice(s.price)}</span>
                      {s.popular && <span className="ml-1.5 font-semibold text-[#a05a00]">· Popular</span>}
                    </span>
                  </span>
                  <Icon name="arrow" className="size-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-brand" />
                </Link>
              ))}
            </div>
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

      {/* Bento: what we do */}
      <section className="px-5 pb-24">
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
