import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Pagina non trovata | Dott. Maico Battistello",
  robots: { index: false, follow: true },
}

const link = [
  { href: "/ozonoterapia-osteopatia", label: "Ozonoterapia e Osteopatia" },
  { href: "/osteopatia", label: "Osteopatia" },
  { href: "/ozonoterapia", label: "Ozonoterapia" },
  { href: "/medicina-legale", label: "Medicina Legale" },
  { href: "/contatti", label: "Contatti e sedi" },
]

export default function NotFound() {
  return (
    <section className="container mx-auto max-w-3xl px-4 pt-36 pb-24">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#0066CC]">
        Pagina non trovata
      </p>
      <h1 className="mb-6 text-[2.25rem] md:text-5xl font-semibold leading-tight tracking-tight text-slate-900">
        Questa pagina non esiste più
      </h1>
      <p className="mb-8 text-lg text-slate-700">
        Forse il collegamento è vecchio. Puoi ripartire da qui, oppure chiamare
        il{" "}
        <a href="tel:+393487383372" className="text-[#0066CC] underline underline-offset-4">
          348 738 3372
        </a>
        .
      </p>
      <ul className="space-y-3 text-lg">
        {link.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[#0066CC] hover:underline underline-offset-4">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
