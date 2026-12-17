import Link from "next/link";
import { formatPrice, type Service } from "@/lib/site";
import { Icon } from "./Icon";

const tint: Record<Service["category"], string> = {
  Personal: "bg-[#e8f0fe] text-[#1a56c4]",
  Business: "bg-[#e6f4ea] text-[#137333]",
  Consultation: "bg-[#fef7e0] text-[#a05a00]",
};

export function ServiceCard({ service }: { service: Service }) {
  const free = service.price === 0;
  return (
    <article className="card card-hover flex h-full flex-col p-7">
      <div className="flex items-start justify-between">
        <span className={`grid size-12 place-items-center rounded-2xl ${tint[service.category]}`}>
          <Icon name={service.icon} />
        </span>
        <span className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-ink-2">{service.category}</span>
      </div>
      <h3 className="mt-6 text-xl font-semibold leading-snug tracking-tight">{service.name}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{service.summary}</p>
      <ul className="mt-5 space-y-2 text-sm text-ink-2">
        {service.includes.map((i) => (
          <li key={i} className="flex gap-2">
            <Icon name="check" className="mt-0.5 size-4 shrink-0 text-brand" />
            <span>{i}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex items-end justify-between pt-7">
        <div>
          <p className={`text-2xl font-semibold tracking-tight ${free ? "text-g-green" : ""}`}>{formatPrice(service.price)}</p>
          <p className="text-xs text-muted">{service.duration} · CAD</p>
        </div>
        <Link
          href={`/book?service=${service.slug}`}
          className="inline-flex items-center gap-1 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition hover:bg-black"
          aria-label={`Book ${service.name}`}
        >
          Book <Icon name="arrow" className="size-4" />
        </Link>
      </div>
    </article>
  );
}
