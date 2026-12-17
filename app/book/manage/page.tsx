import type { Metadata } from "next";
import { ManageBooking } from "@/components/ManageBooking";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Manage your booking",
  description: "Look up or cancel your Canbec Accounting appointment with your booking reference.",
};

export default function ManagePage() {
  return (
    <>
      <PageHeader eyebrow="Manage booking" title="Check or cancel your appointment.">
        Enter the reference from your confirmation and the email you booked with.
      </PageHeader>
      <section className="px-5 pb-24">
        <ManageBooking />
      </section>
    </>
  );
}
