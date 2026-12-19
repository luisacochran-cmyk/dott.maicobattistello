import type { Metadata } from "next"
import { cities, services, generateLocalSEO } from "@/lib/seo-config"
import {
  LandingPage,
  LandingSezione,
  LandingVideo,
  LandingLink,
} from "@/components/landing-layout"
import SedeRiquadro from "@/components/sede-riquadro"
import { VIDEO_GAET, VIDEO_PAET } from "@/lib/video"

const city = cities.find((c) => c.slug === "schio")!
const service = services.find((s) => s.slug === "ozonoterapia")!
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
        alt: "Dott. Maico Battistello - Ozonoterapia a Schio",
      },
    ],
  },
}

export default function OzonoterapiaSchioPage() {
  return (
    <LandingPage
      servizio="ozonoterapia"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Ozonoterapia", href: "/ozonoterapia" },
        { label: city.name, href: `/ozonoterapia-${city.slug}` },
      ]}
      etichetta={`Ozonoterapia · ${city.name}`}
      titolo={seoData.h1}
      intro={
        <>
          <p>
            Alle porte di <strong>Schio</strong>, al Centro Medico Medicalis di
            Santorso, il Dott. Maico Battistello svolge con
            particolare continuità l&apos;attività di{" "}
            <strong>ossigeno-ozonoterapia</strong>, sia con trattamenti locali
            sia con le metodiche sistemiche di{" "}
            <strong>Grande e Piccola Autoemoterapia</strong>.
          </p>
          <p>
            Per chi vive o lavora nell&apos;<strong>Alto Vicentino</strong>,
            avere un riferimento vicino rende più semplice seguire un percorso
            che può prevedere <strong>più sedute</strong>, programmate dopo la
            valutazione iniziale.
          </p>
          <p>
            L&apos;ozonoterapia viene utilizzata per{" "}
            <strong>dolore, infiammazione e limitazioni funzionali</strong>{" "}
            della colonna e delle articolazioni, disturbi frequenti in chi
            svolge <strong>lavori fisici</strong> o{" "}
            <strong>attività sportive</strong>.
          </p>
        </>
      }
      carosello={[
        { title: "Trattamento Combinato", image: "/images/nuovaozonosteo1.jpg", link: "/ozonoterapia" },
        { title: "Terapia Integrata", image: "/images/osteozonoterapia1.jpg", link: "/ozonoterapia" },
        { title: "Risultati Clinici", image: "/images/osteozonoterapia2.jpg", link: "/ozonoterapia" },
        { title: "Ozonoterapia Avanzata", image: "/images/ozonoterapia.jpg", link: "/ozonoterapia" },
        { title: "Trattamento di Ozonoterapia", image: "/images/ozonoterapia3.jpg", link: "/ozonoterapia" },
      ]}
      datiStrutturati={seoData.structuredData}
    >
      <SedeRiquadro citta="schio" />

      <LandingSezione
        etichetta="Area geografica"
        titolo="Un riferimento per Schio e l'Alto Vicentino"
      >
        <p>
          La sede di Santorso, alle porte di <strong>Schio</strong>, è comoda
          anche per chi vive a{" "}
          <strong>Thiene, Piovene Rocchette, Torrebelvicino e Marano Vicentino</strong>
          , oltre che negli altri comuni dell&apos;Alto Vicentino.
        </p>
      </LandingSezione>

      <LandingVideo
        titolo={`Grande Autoemoterapia (GAET) a ${city.name}`}
        video={VIDEO_GAET.src}
        videoMobile={VIDEO_GAET.srcMobile}
        poster={VIDEO_GAET.poster}
        titoloVideo={VIDEO_GAET.titolo}
      >
        <p>
          La Grande Autoemoterapia è una metodica di ozonoterapia sistemica che il dottore utilizza all&apos;interno del percorso.
        </p>
        <p>
          Indicazioni, modalità di trattamento e appropriatezza vengono
          definite dal medico dopo una valutazione individuale, tenendo
          conto del quadro clinico complessivo e delle eventuali
          controindicazioni.
        </p>
      </LandingVideo>

      <LandingVideo
        titolo={`Piccola Autoemoterapia (PAET) a ${city.name}`}
        video={VIDEO_PAET.src}
        videoMobile={VIDEO_PAET.srcMobile}
        poster={VIDEO_PAET.poster}
        titoloVideo={VIDEO_PAET.titolo}
        invertito
      >
        <p>
          La Piccola Autoemoterapia è una delle metodiche dell&apos;ozonoterapia utilizzate dal dottore.
        </p>
        <p>
          Il suo utilizzo viene definito dal medico in relazione
          al quadro clinico, agli obiettivi del trattamento e alle
          caratteristiche della persona.
        </p>
      </LandingVideo>

      <LandingSezione etichetta="Approfondimenti" titolo="Approfondisci l'Ozonoterapia">
        <p>
          Per conoscere i metodi di somministrazione, le indicazioni
          clinico-terapeutiche suddivise per livello di evidenza e le
          controindicazioni, consulta la pagina completa dedicata
          all&apos;Ozonoterapia.
        </p>
        <p>
          <LandingLink href="/ozonoterapia">
            Scopri metodi, indicazioni e controindicazioni
          </LandingLink>
        </p>
      </LandingSezione>
    </LandingPage>
  )
}
