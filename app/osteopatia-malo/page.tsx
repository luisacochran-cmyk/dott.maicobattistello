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

const city = cities.find((c) => c.slug === "malo")!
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
        alt: "Dott. Maico Battistello - Osteopatia a Malo",
      },
    ],
  },
}

export default function OsteopatiaMaloPage() {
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
            Nell&apos;area di <strong>Malo</strong> il Dott. Maico Battistello,{" "}
            <strong>medico osteopata</strong> (medico chirurgo e osteopata),
            riceve presso il{" "}
            <strong>Centro Medico Medicalis</strong> di Monte di Malo, a pochi
            minuti dal centro di Malo.
          </p>
          <p>
            Qui esegue <strong>trattamenti osteopatici e manipolativi</strong>{" "}
            per cervicalgia, lombalgia, dolori articolari e limitazioni del
            movimento. Ogni trattamento parte da una valutazione della
            postura e della mobilità, che non si ferma al punto in cui si
            sente dolore ma considera anche i distretti collegati. Quando serve, integra
            l&apos;<strong>ozonoterapia</strong> nella stessa seduta.
          </p>
          <p>
            L&apos;obiettivo è favorire il recupero della{" "}
            <strong>mobilità articolare</strong> e della{" "}
            <strong>funzionalità</strong>, con un percorso costruito sulla
            singola persona.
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
      <SedeRiquadro citta="malo" />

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
        titolo="Un riferimento per Malo e l'Alto Vicentino"
      >
        <p>
          La sede di Monte di Malo è comoda per chi vive a{" "}
          <strong>Malo, Isola Vicentina, Marano Vicentino, Thiene e Villaverla</strong>,
          oltre che negli altri comuni dell&apos;Alto Vicentino.
        </p>
      </LandingSezione>

      <LandingSezione etichetta="Nella stessa sede" titolo="Osteopatia e ozonoterapia, senza cambiare struttura">
        <LandingNota>
          A Medicalis il Dott. Maico Battistello esegue anche
          l&apos;<strong>ossigeno-ozonoterapia</strong> e
          l&apos;<strong>autoemoterapia</strong>. L&apos;osteopatia viene così integrata con l&apos;ozonoterapia nello stesso percorso e nella stessa sede.
        </LandingNota>
        <p>
          <LandingLink href="/ozono-osteo-malo">
            Scopri l&apos;approccio integrato a Malo
          </LandingLink>
        </p>
      </LandingSezione>
    </LandingPage>
  )
}
