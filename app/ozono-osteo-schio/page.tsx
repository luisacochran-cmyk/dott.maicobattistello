import type { Metadata } from "next"
import { cities, services, generateLocalSEO } from "@/lib/seo-config"
import {
  LandingPage,
  LandingSezione,
  LandingElenco,
  LandingNota,
  LandingLink,
} from "@/components/landing-layout"
import SedeRiquadro from "@/components/sede-riquadro"

const city = cities.find((c) => c.slug === "schio")!
const service = services.find((s) => s.slug === "ozono-osteo")!
const seoData = generateLocalSEO(service, city)

export const metadata: Metadata = {
  title: seoData.title,
  description: seoData.description,
  alternates: {
    canonical: seoData.canonical,
  },
  openGraph: {
    title: seoData.title,
    description: seoData.description,
    url: seoData.canonical,
    images: [
      {
        url: "https://dottmaicobattistello.it/images/Ritratto%20del%20medico%20in%20clinica.png",
        alt: "Dott. Maico Battistello - Ozonoterapia e Osteopatia a Schio",
      },
    ],
  },
}

export default function OzonoOsteoSchioPage() {
  return (
    <LandingPage
      servizio="ozono-osteo"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Ozonoterapia + Osteopatia", href: "/ozonoterapia-osteopatia" },
        { label: city.name, href: `/ozono-osteo-${city.slug}` },
      ]}
      etichetta={`Approccio integrato · ${city.name}`}
      titolo={seoData.h1}
      intro={
        <>
          <p>
            Alle porte di <strong>Schio</strong>, al Centro Medico Medicalis di
            Santorso, il Dott. Maico Battistello integra
            ossigeno-ozonoterapia e osteopatia in un percorso personalizzato
            dedicato a disturbi muscolo-scheletrici, dolore cronico e
            limitazioni funzionali.
          </p>
          <p>
            L&apos;approccio combinato consente di valutare sia la componente{" "}
            <strong>infiammatoria</strong> sia le alterazioni della{" "}
            <strong>mobilità articolare, muscolare o posturale</strong>, con
            particolare attenzione alle esigenze delle{" "}
            <strong>persone attive</strong> e ai disturbi legati a{" "}
            <strong>sovraccarichi lavorativi o sportivi</strong>.
          </p>
          <p>
            L&apos;obiettivo è favorire il recupero della{" "}
            <strong>funzionalità</strong> e una migliore{" "}
            <strong>qualità del movimento</strong>.
          </p>
        </>
      }
      carosello={[
        { title: "Ozonoterapia Cervicale", image: "/images/ozcervicale.jpg", link: "/ozonoterapia-osteopatia" },
        { title: "Osteopatia Cervicale", image: "/images/osteopatiacervicale2.jpg", link: "/ozonoterapia-osteopatia" },
        { title: "Consulenza Specialistica", image: "/images/nuovaozono2.jpg", link: "/ozonoterapia-osteopatia" },
        { title: "Osteopatia Lombare", image: "/images/oslombare.jpg", link: "/ozonoterapia-osteopatia" },
        { title: "Ozonoterapia Spalla", image: "/images/ozspalla.jpg", link: "/ozonoterapia-osteopatia" },
        { title: "Osteopatia Spalla", image: "/images/osspalla.jpg", link: "/ozonoterapia-osteopatia" },
      ]}
      datiStrutturati={seoData.structuredData}
    >
      <SedeRiquadro citta="schio" />

      <LandingSezione
        etichetta="Area geografica"
        titolo="Ozonoterapia e Osteopatia a Schio e nell'Alto Vicentino"
      >
        <p>
          La sede di Santorso, alle porte di <strong>Schio</strong>, è comoda
          anche per chi vive a{" "}
          <strong>Thiene, Piovene Rocchette, Torrebelvicino e Marano Vicentino</strong>
          , oltre che negli altri comuni dell&apos;Alto Vicentino.
        </p>
      </LandingSezione>

      <LandingSezione
        etichetta="Valutazione personalizzata"
        titolo="Quando può essere indicato l'approccio integrato a Schio"
      >
        <LandingElenco
          voci={[
            "Cervicalgia e lombalgia",
            "Ernie e protrusioni discali",
            "Sciatalgia e dolore radicolare",
            "Artrosi e problematiche articolari",
            "Contratture muscolari persistenti",
            "Disturbi correlati a sovraccarichi lavorativi o sportivi",
            "Limitazioni della mobilità e recupero funzionale",
          ]}
        />
        <LandingNota>
          Il percorso viene sempre definito dopo una{" "}
          <strong>valutazione individuale</strong>, che permette di stabilire
          come integrare le due metodiche in base al quadro clinico e alle
          esigenze della persona.
        </LandingNota>
      </LandingSezione>

      <LandingSezione etichetta="Il metodo" titolo="Grande e piccola autoemoterapia a Schio">
        <p>
          Il Dott. Maico Battistello esegue anche la grande autoemoterapia
          (GAET) e la piccola autoemoterapia (PAET).
        </p>
        <p>
          <LandingLink href="/ozonoterapia-schio">
            Scopri le metodiche di ozonoterapia a Schio
          </LandingLink>
        </p>
      </LandingSezione>
    </LandingPage>
  )
}
