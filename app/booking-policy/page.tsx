import type { Metadata } from "next";
import Link from "next/link";
import { Icon, type AnyIcon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { business } from "@/lib/site";

export const metadata: Metadata = {
  title: "Booking policy",
  description: "How to book, reschedule and cancel appointments with Canbec Accounting Services.",
};

const highlights: { icon: AnyIcon; title: string; body: string }[] = [
  { icon: "clock", title: "24-hour notice", body: "Cancel or reschedule at least 24 hours before your appointment." },
  { icon: "calendar", title: "Arrive on time", body: "After 15 minutes late, we may need to reschedule." },
  { icon: "ledger", title: "Come prepared", body: "Bring every document your service needs so we can finish in one visit." },
];

const sections: { title: string; items: string[] }[] = [
  {
    title: "1. Booking your appointment",
    items: [
      "Book online on our booking page, or by phone during business hours (Monday to Friday, 9 AM to 6 PM Eastern). Online bookings can be made from 2 hours to 60 days ahead.",
      "Choose the service that matches what you need. Each service has a set length. If you need more than one service, book each one, or book the longer slot.",
      "One booking covers one person or one business. Couples filing two personal returns should book two Personal Income Tax Return appointments.",
      "Your booking is confirmed on screen with a reference number (for example CB-1A2B3C). Keep it, together with the email you booked with, to manage your appointment.",
      "Please make sure your name, email and phone number are correct so we can reach you if anything changes.",
      "To keep the calendar fair, you can book one appointment per day online. Call us if you need more.",
    ],
  },
  {
    title: "2. Free consultations",
    items: [
      "The free initial consultation (30 minutes) is an introduction to understand your needs and recommend a service.",
      "It does not include tax preparation, document review or detailed tax advice. Those are booked as paid services.",
      "The free GST/HST & QST Filing Consultation covers registration, filing and account questions only.",
      "Free consultations are limited to one per client.",
    ],
  },
  {
    title: "3. Cancelling and rescheduling",
    items: [
      "Please cancel or reschedule at least 24 hours before your appointment, on the Manage booking page (/book/manage) or by calling us.",
      "Late cancellations (less than 24 hours) and missed appointments may be charged up to 50% of the service fee.",
      "After two missed appointments, we may ask for payment in advance for future bookings.",
      "If we need to reschedule, we will contact you as early as possible and offer the next available time.",
    ],
  },
  {
    title: "4. Arriving late",
    items: [
      "Please arrive 5 minutes early.",
      "If you are late, your appointment will still end at its scheduled time so the next client is not delayed.",
      "If you are more than 15 minutes late, we may need to reschedule, and the late-cancellation policy may apply.",
    ],
  },
  {
    title: "5. Documents and preparation",
    items: [
      "Bring all slips (T4, T5, RL-1, RL-3 and others), receipts, last year’s notices of assessment and photo ID.",
      "Business clients should bring sales and expense records, bank statements and GST/HST and QST numbers.",
      "If documents are missing, we may need a second appointment to complete your file.",
      "Returns are filed only after all required information is received and you have approved them.",
    ],
  },
  {
    title: "6. Fees and payment",
    items: [
      "Listed prices are starting prices in Canadian dollars. Complex files may cost more, and we will tell you before any extra work begins.",
      "Payment is due at the end of the appointment, or before filing for tax returns.",
      "Applicable taxes may be added.",
    ],
  },
  {
    title: "7. Privacy and confidentiality",
    items: [
      "Your personal and financial information is kept confidential and used only to provide the services you ask for.",
      "We handle personal information in line with Quebec’s privacy law (Law 25) and federal privacy law (PIPEDA).",
      "Please do not send your SIN or tax documents by regular email. Ask us for a secure way to share them.",
    ],
  },
  {
    title: "8. Deadlines",
    items: [
      "To file on time, book personal tax appointments well before April 30, or before June 15 if you or your spouse are self-employed. Any balance owing is still due April 30.",
      "Appointments fill up fast from March to April. We cannot guarantee filing by the deadline for files received late.",
    ],
  },
];

export default function BookingPolicyPage() {
  return (
    <>
      <PageHeader eyebrow="Booking policy" title="A few simple rules. So every visit runs smoothly.">
        Please read this before you book. By booking an appointment you agree to this policy.
      </PageHeader>

      <section className="px-5 pb-24">
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-4 sm:grid-cols-3">
            {highlights.map((h) => (
              <div key={h.title} className="card p-6">
                <Icon name={h.icon} className="size-7 text-brand" />
                <h2 className="mt-4 font-semibold tracking-tight">{h.title}</h2>
                <p className="mt-1 text-sm text-muted">{h.body}</p>
              </div>
            ))}
          </div>

          <div className="card mt-6 divide-y divide-line p-2 sm:p-4">
            {sections.map((s) => (
              <details key={s.title} className="group px-4 py-5 sm:px-6" open>
                <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-semibold tracking-tight">
                  {s.title}
                  <span className="grid size-8 place-items-center rounded-full bg-mist text-muted transition group-open:rotate-45">+</span>
                </summary>
                <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink-2">
                  {s.items.map((i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center gap-3 text-center">
            <p className="text-muted">
              Questions about this policy? Call <a href={business.phoneHref} className="font-medium text-ink">{business.phone}</a> or email{" "}
              <a href={`mailto:${business.email}`} className="font-medium text-ink">{business.email}</a>.
            </p>
            <Link href="/book" className="mt-2 rounded-full bg-brand px-7 py-3.5 font-medium text-white transition hover:bg-brand-dark">
              I understand. Book now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
