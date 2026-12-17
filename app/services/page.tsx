import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ServiceExplorer } from "@/components/ServiceExplorer";

export const metadata: Metadata = {
  title: "Services and pricing",
  description:
    "Personal and corporate tax returns, bookkeeping, GST/HST and QST filing, business registration and help with CRA and Revenu Québec notices. Clear prices in CAD.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Services" title="Clear services. Honest prices.">
        Every service is priced upfront in Canadian dollars. Not sure which one fits? Start with a free consultation.
      </PageHeader>
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-6xl">
          <ServiceExplorer />
          <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-muted">
            Prices are per appointment and may vary with complexity. Applicable taxes may apply. Please read our{" "}
            <Link href="/booking-policy" className="text-brand underline-offset-4 hover:underline">booking policy</Link> before you book.
          </p>
        </div>
      </section>
    </>
  );
}
