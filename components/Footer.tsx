import Link from "next/link";
import { business } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const a = business.address;
  return (
    <footer className="border-t border-line bg-mist text-sm text-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 font-semibold text-ink">
            <Logo className="size-6" /> {business.name}
          </div>
          <p className="mt-3 leading-relaxed">
            Bookkeeping, cloud accounting and tax services for individuals, the self-employed and small businesses in Quebec.
          </p>
        </div>
        <div>
          <h3 className="font-medium text-ink">Explore</h3>
          <ul className="mt-3 space-y-2">
            <li><Link className="hover:text-ink" href="/services">Services</Link></li>
            <li><Link className="hover:text-ink" href="/about">About</Link></li>
            <li><Link className="hover:text-ink" href="/book">Book an appointment</Link></li>
            <li><Link className="hover:text-ink" href="/booking-policy">Booking policy</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-medium text-ink">Visit</h3>
          <address className="mt-3 not-italic leading-relaxed">
            {a.street}<br />{a.city}, {a.region} {a.postal}
          </address>
          <p className="mt-3">Mon–Fri, 9 AM – 6 PM</p>
        </div>
        <div>
          <h3 className="font-medium text-ink">Contact</h3>
          <ul className="mt-3 space-y-2">
            <li><a className="hover:text-ink" href={business.phoneHref}>{business.phone}</a></li>
            <li><a className="hover:text-ink" href={`mailto:${business.email}`}>{business.email}</a></li>
            <li><a className="hover:text-ink" href={business.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-5 py-5 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} {business.legalName} All rights reserved.</p>
          <p>Montreal region · Vaudreuil-Dorion, Quebec</p>
        </div>
      </div>
    </footer>
  );
}
