import type { Metadata } from "next";
import Link from "next/link";
import { Icon, type AnyIcon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Canbec Accounting Services helps individuals, small and medium businesses and e-commerce entrepreneurs in Greater Montreal simplify their finances.",
};

const values: { icon: AnyIcon; title: string; body: string }[] = [
  { icon: "spark", title: "Simplicity", body: "We explain things in plain language and keep the process short. No jargon, no runaround." },
  { icon: "receipt", title: "Transparency", body: "Prices are listed upfront. If a file needs more work, you hear about it before we start." },
  { icon: "shield", title: "Confidentiality", body: "Your financial information stays private and is handled with care, in line with Quebec and federal privacy law." },
  { icon: "cloud", title: "Modern tools", body: "Cloud accounting keeps your books current and accessible, wherever you run your business." },
];

const who = [
  { title: "Individuals and families", body: "Personal tax returns, notices from the CRA and Revenu Québec, deductions and credits." },
  { title: "Self-employed and freelancers", body: "Business income, expenses and instalments, handled at tax time and all year." },
  { title: "Small and medium businesses", body: "Bookkeeping, GST/HST and QST, and corporate T2 and CO-17 returns." },
  { title: "E-commerce entrepreneurs", body: "Clean books for online sellers, with sales tax set up correctly from day one." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About Canbec" title={<>We make the numbers <span className="text-gradient">the easy part.</span></>}>
        Canbec Accounting Services provides bookkeeping, cloud accounting and tax return services to individuals, small and medium businesses and e-commerce entrepreneurs.
      </PageHeader>

      <section className="px-5 pb-20">
        <Reveal className="mx-auto max-w-5xl">
          <div className="card grid gap-10 p-8 sm:p-12 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">Our mission</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">Simplify financial management, so you can focus on what matters.</h2>
            </div>
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              <p>
                Taxes and bookkeeping shouldn’t take over your evenings. Based in Vaudreuil-Dorion, just west of Montreal, Canbec helps local people and businesses stay organized, compliant and confident.
              </p>
              <p>
                Whether you are filing your first return, registering a new business or answering a notice from the government, we guide you through each step with clear advice and fair prices.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-white px-5 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="text-center text-4xl font-semibold tracking-tight sm:text-5xl">What we stand for.</h2>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <div className="h-full rounded-[1.75rem] bg-mist p-7">
                  <Icon name={v.icon} className="size-8 text-brand" />
                  <h3 className="mt-5 text-xl font-semibold tracking-tight">{v.title}</h3>
                  <p className="mt-2 text-muted">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Who we help.</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {who.map((w, i) => (
              <Reveal key={w.title} delay={i * 60}>
                <div className="card flex h-full gap-5 p-7">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-tint text-brand">
                    <Icon name="check" className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">{w.title}</h3>
                    <p className="mt-1 text-muted">{w.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link href="/book" className="rounded-full bg-brand px-7 py-3.5 font-medium text-white transition hover:bg-brand-dark">
              Book a free consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
