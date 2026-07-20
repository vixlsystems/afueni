import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-svh flex-col items-center justify-center bg-forest-3 px-6 text-center">
      <span className="font-serif text-7xl text-gold">404</span>
      <h1 className="mt-6 font-serif text-3xl text-cream">Page not found</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/60">
        The page you are looking for does not exist or has moved. / A página que procura não existe
        ou foi movida.
      </p>
      <Link
        href="/"
        className="mt-10 rounded-full bg-gold px-7 py-3 text-[0.78rem] font-bold tracking-[0.08em] uppercase text-forest-3"
      >
        AFUENI Home
      </Link>
    </section>
  );
}
