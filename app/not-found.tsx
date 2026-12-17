import Link from "next/link";

export default function NotFound() {
  return (
    <section className="px-5 pb-32 pt-44 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">404</p>
      <h1 className="mt-4 text-5xl font-semibold tracking-tight">This page doesn’t add up.</h1>
      <p className="mt-4 text-lg text-muted">The page you are looking for has moved or doesn’t exist.</p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-brand px-7 py-3.5 font-medium text-white hover:bg-brand-dark">Back to home</Link>
    </section>
  );
}
