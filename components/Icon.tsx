import type { IconName } from "@/lib/site";

const paths: Record<IconName | "check" | "arrow" | "phone" | "mail" | "pin" | "clock" | "calendar" | "shield" | "cloud" | "globe" | "instagram", string> = {
  spark: "M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1",
  receipt: "M6 3h12v18l-3-2-3 2-3-2-3 2V3Zm3 5h6m-6 4h6m-6 4h4",
  person: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0",
  briefcase: "M4 8h16v11H4V8Zm5 0V5h6v3M4 13h16",
  building: "M5 21V4h10v17M15 9h4v12M8 8h4m-4 4h4m-4 4h4M3 21h18",
  rocket: "M14 4c3 0 6 3 6 6l-7 7-6-6 7-7Zm-7 9-3 1 2-4m7 7-1 3 4-2m1-9.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z",
  chat: "M4 5h16v11H9l-5 4V5Zm4 5h8m-8 3h5",
  ledger: "M4 4h16v16H4V4Zm0 5h16M9 9v11",
  envelope: "M3 6h18v12H3V6Zm0 0 9 7 9-7",
  check: "m5 12 4 4 10-10",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  mail: "M3 6h18v12H3V6Zm0 0 9 7 9-7",
  pin: "M12 21s-7-6.5-7-12a7 7 0 1 1 14 0c0 5.5-7 12-7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5l3 2",
  calendar: "M4 6h16v15H4V6Zm0 5h16M8 3v4m8-4v4",
  shield: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Zm-3 9 2 2 4-4",
  cloud: "M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9H7Z",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-9-9h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9Z",
  instagram: "M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Zm8 8a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm5-9.5h.01",
};

export type AnyIcon = keyof typeof paths;

export function Icon({ name, className = "size-6" }: { name: AnyIcon; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
