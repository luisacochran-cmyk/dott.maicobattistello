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
const service = services.find((s) => s.slug === "osteopatia")!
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
        alt: "Dott. Maico Battistello - Osteopatia a Schio",
      },
    ],
  },
}

export default function OsteopatiaSchioPage() {
  return (
    <LandingPage
      servizio="osteopatia"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Osteopatia", href: "/osteopatia" },
        { label: city.name, href: `/osteopatia-${city.slug}` },
      ]}
      etichetta={`Osteopatia · ${city.name}`}
      titolo={seoData.h1}
      intro={
        <>
          <p>
            A <strong>{city.name}</strong> il Dott. Maico Battistello è{" "}
            <strong>medico osteopata</strong>: medico chirurgo e osteopata,
            valuta il dolore anche dal punto di vista clinico e, quando serve,
            integra l&apos;<strong>ozonoterapia</strong> nella stessa seduta.
          </p>
          <p>
            L&apos;<strong>Osteopatia</strong> è una disciplina manuale che si
            basa sulla valutazione e sul trattamento delle disfunzioni che
            possono influire sull&apos;equilibrio e sulla mobilità del corpo.
          </p>
          <p>
            Alle porte di <strong>Schio</strong>, al Centro Medico Medicalis di
            Santorso, il Dott. Maico Battistello offre{" "}
            <strong>trattamenti osteopatici personalizzati</strong> rivolti a
            persone di ogni età, con un approccio orientato alla ricerca delle
            cause funzionali che possono contribuire a dolore, rigidità e
            limitazioni del movimento.
          </p>
          <p>
            Attraverso una valutazione individuale e tecniche manuali adattate
            alle esigenze del paziente, il trattamento osteopatico mira a
            favorire il recupero della <strong>funzionalità</strong>, della{" "}
            <strong>mobilità articolare</strong> e del benessere generale
            della persona.
          </p>
        </>
      }
      carosello={[
        { title: "Trattamento Osteopatico", image: "/images/nuovaosteo1.jpg", link: "/osteopatia" },
        { title: "Manipolazione Cranio-Sacrale", image: "/images/nuovaosteo2.jpg", link: "/osteopatia" },
        { title: "Trattamento Viscerale", image: "/images/nuovaosteo3.jpg", link: "/osteopatia" },
        { title: "Osteopatia Cervicale", image: "/images/osteopatiacervicale.jpg", link: "/osteopatia" },
      ]}
      datiStrutturati={seoData.structuredData}
    >
      <SedeRiquadro citta="schio" />

      <LandingSezione
        etichetta="Quando rivolgersi"
        titolo={`Quando rivolgersi a un osteopata a ${city.name}`}
      >
        <LandingElenco
          voci={[
            "Mal di schiena, lombalgia e colpo della strega",
            "Cervicale, torcicollo e rigidità del collo",
            "Sciatica e dolore che scende lungo la gamba",
            "Dolori a spalla, anca e ginocchio",
            "Contratture e tensioni muscolari persistenti",
            "Problemi di postura e compensi dopo traumi o interventi",
          ]}
        />
        <LandingNota>
          Essendo anche <strong>medico</strong>, il Dott. Battistello valuta
          il disturbo dal punto di vista clinico: capisce se il trattamento
          osteopatico è indicato, se conviene integrarlo con
          l&apos;ozonoterapia o se servono prima altri accertamenti.
        </LandingNota>
      </LandingSezione>

      <LandingSezione
        etichetta="Area geografica"
        titolo="Osteopatia a Schio e nell'Alto Vicentino"
      >
        <p>
          La sede di Santorso, alle porte di <strong>Schio</strong>, è comoda
          anche per chi vive a{" "}
          <strong>Thiene, Piovene Rocchette, Torrebelvicino e Marano Vicentino</strong>
          , oltre che negli altri comuni dell&apos;Alto Vicentino.
        </p>
      </LandingSezione>

      <LandingSezione etichetta="L'approccio integrato" titolo="Osteopatia e ozonoterapia insieme">
        <LandingNota>
          Nella pratica del Dott. Maico Battistello l&apos;osteopatia è parte di
          un <strong>approccio integrato</strong> con l&apos;ozonoterapia.
        </LandingNota>
        <p>
          <LandingLink href="/ozono-osteo-schio">
            Scopri l&apos;approccio integrato a Schio
          </LandingLink>
        </p>
      </LandingSezione>
    </LandingPage>
  )
}
