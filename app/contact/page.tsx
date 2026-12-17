import type { Metadata } from "next";
import Link from "next/link";
import { Icon, type AnyIcon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { business } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, email or visit Canbec Accounting Services at 183-A rue Bourget, Vaudreuil-Dorion, QC.",
};

export default function ContactPage() {
  const a = business.address;
  const tiles: { icon: AnyIcon; label: string; value: string; href: string; external?: boolean }[] = [
    { icon: "phone", label: "Call", value: business.phone, href: business.phoneHref },
    { icon: "mail", label: "Email", value: business.email, href: `mailto:${business.email}` },
    { icon: "pin", label: "Visit", value: `${a.street}, ${a.city}`, href: business.mapsUrl, external: true },
    { icon: "instagram", label: "Instagram", value: "@canbecaccounting", href: business.instagram, external: true },
  ];

  return (
    <>
      <PageHeader eyebrow="Contact" title="We’re here to help.">
        Reach out by phone or email, or book a time to meet. We usually reply within one business day.
      </PageHeader>

      <section className="px-5 pb-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tiles.map((t) => (
              <a
                key={t.label}
                href={t.href}
                {...(t.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="card card-hover block p-6"
              >
                <span className="grid size-11 place-items-center rounded-2xl bg-brand-tint text-brand">
                  <Icon name={t.icon} className="size-5" />
                </span>
                <p className="mt-5 text-sm text-muted">{t.label}</p>
                <p className="mt-0.5 break-words font-medium">{t.value}</p>
              </a>
            ))}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-5">
            <div className="card overflow-hidden lg:col-span-3">
              <iframe
                src={business.mapsEmbed}
                title="Map showing Canbec Accounting Services in Vaudreuil-Dorion"
                className="h-[420px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="card flex flex-col p-8 lg:col-span-2">
              <h2 className="text-2xl font-semibold tracking-tight">Office</h2>
              <address className="mt-3 not-italic leading-relaxed text-ink-2">
                {business.legalName}<br />
                {a.street}<br />
                {a.city}, {a.region} {a.postal}<br />
                {a.country}
              </address>

              <h3 className="mt-8 flex items-center gap-2 font-semibold"><Icon name="clock" className="size-5 text-brand" /> Hours</h3>
              <dl className="mt-3 space-y-2 text-sm">
                {business.hours.map((h) => (
                  <div key={h.days} className="flex justify-between border-b border-line pb-2">
                    <dt className="text-muted">{h.days}</dt>
                    <dd className="font-medium">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs text-muted">Visits are by appointment.</p>

              <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
                <Link href="/book" className="flex-1 rounded-full bg-brand px-6 py-3 text-center font-medium text-white transition hover:bg-brand-dark">
                  Book an appointment
                </Link>
                <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-full bg-mist px-6 py-3 text-center font-medium transition hover:bg-line">
                  Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
