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

const city = cities.find((c) => c.slug === "marostica")!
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
        alt: "Dott. Maico Battistello - Osteopatia a Marostica",
      },
    ],
  },
}

export default function OsteopatiaMarosticaPage() {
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
            L&apos;<strong>Osteopatia</strong> è una disciplina manuale che
            considera la persona nella sua globalità, con l&apos;obiettivo di
            individuare e trattare le alterazioni funzionali che possono
            influire sul movimento, sulla postura e sul benessere generale.
          </p>
          <p>
            A <strong>Marostica</strong>, il Dott. Maico Battistello offre{" "}
            <strong>trattamenti osteopatici personalizzati</strong> rivolti a
            persone di ogni età, attraverso una valutazione accurata delle
            problematiche muscolo-scheletriche, delle tensioni posturali e
            delle limitazioni funzionali.
          </p>
          <p>
            Il trattamento osteopatico può essere utile in presenza di
            cervicalgia, lombalgia, dolori articolari, disturbi posturali e
            problematiche legate alla mobilità, con l&apos;obiettivo di
            favorire il recupero della <strong>funzionalità</strong>, della{" "}
            <strong>mobilità articolare</strong> e del benessere della persona.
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
      <SedeRiquadro citta="marostica" />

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
        titolo="Un riferimento per Marostica e l'area pedemontana"
      >
        <p>
          Lo studio di <strong>Marostica</strong> è facilmente raggiungibile
          anche da{" "}
          <strong>
            Bassano del Grappa, Nove, Schiavon, Colceresa, Breganze, Sandrigo
            e Lusiana Conco
          </strong>
          , oltre che dagli altri comuni dell&apos;area Bassanese e
          pedemontana vicentina.
        </p>
      </LandingSezione>

      <LandingSezione etichetta="L'approccio integrato" titolo="Osteopatia e ozonoterapia insieme">
        <LandingNota>
          Nella pratica del Dott. Maico Battistello l&apos;osteopatia è parte di
          un <strong>approccio integrato</strong> con l&apos;ozonoterapia.
        </LandingNota>
        <p>
          <LandingLink href="/ozono-osteo-marostica">
            Scopri l&apos;approccio integrato a Marostica
          </LandingLink>
        </p>
      </LandingSezione>
    </LandingPage>
  )
}
