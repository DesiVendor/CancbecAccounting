import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFlow } from "@/components/BookingFlow";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Book an appointment",
  description: "Choose a service, agree to our booking policy and pick a time that works for you.",
};

export default function BookPage() {
  return (
    <>
      <PageHeader eyebrow="Book an appointment" title="Pick a service. Pick a time.">
        Appointments are available Monday to Friday, 9 AM to 6 PM Eastern.
      </PageHeader>
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-6xl">
          <Suspense>
            <BookingFlow />
          </Suspense>
        </div>
      </section>
    </>
  );
}
