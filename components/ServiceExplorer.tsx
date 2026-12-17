"use client";

import { useState } from "react";
import { services, type Category } from "@/lib/site";
import { ServiceCard } from "./ServiceCard";

const filters: ("All" | Category)[] = ["All", "Personal", "Business", "Consultation"];

export function ServiceExplorer() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const shown = active === "All" ? services : services.filter((s) => s.category === active);

  return (
    <div>
      <div role="tablist" aria-label="Filter services" className="mx-auto mb-10 flex w-fit flex-wrap justify-center gap-1 rounded-full bg-mist p-1">
        {filters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={active === f}
            onClick={() => setActive(f)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${
              active === f ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((s) => (
          <ServiceCard key={s.slug} service={s} />
        ))}
      </div>
    </div>
  );
}
