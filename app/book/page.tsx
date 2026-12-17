import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BookingFlow } from "@/components/BookingFlow";

export const metadata: Metadata = {
  title: "Book an appointment",
  description: "Book an accounting or tax appointment with Canbec online in under a minute. Live availability, instant confirmation.",
};

export default function BookPage() {
  return (
    <section className="relative overflow-hidden px-5 pb-24 pt-28 sm:pt-32">
      <div className="hero-orb -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 bg-[#cfe0ff]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Book an appointment</h1>
          <p className="mt-3 text-muted">
            Monday to Friday, 9 AM to 6 PM. Already booked?{" "}
            <Link href="/book/manage" className="font-medium text-brand underline-offset-4 hover:underline">Manage your booking</Link>
          </p>
        </div>
        <Suspense>
          <BookingFlow />
        </Suspense>
      </div>
    </section>
  );
}
