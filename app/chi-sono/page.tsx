
import Breadcrumb from "@/components/breadcrumb"
import ContactForm from "@/components/contact-form"
import WordCarousel from "@/components/word-carousel"
import type { Metadata } from "next"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Chi Sono - Dott. Maico Battistello | Medico Specialista",
  description:
    "Dott. Maico Battistello, Medico Legale, Osteopata e Ozonoterapeuta. Un percorso professionale costruito tra Medicina, valutazione funzionale e approccio personalizzato.",
  openGraph: {
    title: "Chi Sono - Dott. Maico Battistello",
    description:
      "Dott. Maico Battistello, Medico Legale, Osteopata e Ozonoterapeuta.",
    images: [
      {
        url: "https://dottmaicobattistello.it/images/og-dott-battistello.jpg",
        width: 800,
        height: 600,
        alt: "Dott. Maico Battistello - Medico Legale, Osteopata e Ozonoterapeuta",
      },
    ],
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chi Sono - Dott. Maico Battistello",
    description:
      "Dott. Maico Battistello, Medico Legale, Osteopata e Ozonoterapeuta.",
    images: [
      "https://dottmaicobattistello.it/images/og-dott-battistello.jpg",
    ],
  },
  alternates: {
    canonical: "https://dottmaicobattistello.it/chi-sono",
  },
}

export default function ChiSonoPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Dott. Maico Battistello",
    jobTitle: "Medico Chirurgo",
    description: "Medico Legale, Osteopata e Ozonoterapeuta",
    image:
      "https://dottmaicobattistello.it/images/og-dott-battistello.jpg",
    url: "https://dottmaicobattistello.it/chi-sono",
    sameAs: ["https://dottmaicobattistello.it"],
    alumniOf: [
      {
        "@type": "EducationalOrganization",
        name: "Università di Padova",
      },
      {
        "@type": "EducationalOrganization",
        name: "Università di Parma",
      },
    ],
    knowsAbout: [
      "Medicina Legale",
      "Osteopatia",
      "Ozonoterapia",
      "Pet Therapy",
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <div className="pt-20">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Chi Sono", href: "/chi-sono" },
          ]}
        />

        <div className="container mx-auto px-4 py-10 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-[430px_1fr] gap-10 lg:gap-14 items-start">
            <div>
              <div className="w-full max-w-[430px] mx-auto md:mx-0">
                <Image
                  src="/images/ritratto-dott-battistello.jpg"
                  alt="Dott. Maico Battistello - Medico Legale, Osteopata e Ozonoterapeuta"
                  width={430}
                  height={600}
                  priority
                  sizes="(max-width: 768px) 100vw, 430px"
                  className="w-full h-[600px] object-cover object-top rounded-xl shadow-sm"
                />
              </div>
            </div>

            <div
              className="prose prose-lg max-w-none"
              itemScope
              itemType="https://schema.org/Person"
            >
              <h1
                className="text-3xl font-bold mb-3"
                itemProp="name"
              >
                Dott. Maico Battistello
              </h1>

              <h2
                className="text-xl mb-5 italic text-gray-600"
                itemProp="jobTitle"
              >
                Medico Legale · Osteopata · Ozonoterapeuta
              </h2>

              <p
                className="text-xl font-medium leading-relaxed mb-8 text-gray-800"
                itemProp="description"
              >
                Quello del Dott. Maico Battistello è un percorso professionale
                cresciuto nel tempo, attraversando discipline diverse e
                mettendole progressivamente in relazione. Dalla Medicina
                Legale all&apos;Osteopatia, fino all&apos;Ossigeno-Ozonoterapia,
                ogni nuova competenza ha aggiunto una prospettiva alla
                precedente.
              </p>

              <div className="text-xl leading-relaxed space-y-6">
                <p>
                  Laureato in Medicina e Chirurgia presso
                  l&apos;Università di Padova nel 1999, prosegue la propria
                  formazione conseguendo nel 2004 la specializzazione in
                  Medicina Legale presso l&apos;Università di Parma. Un ambito
                  che ancora oggi rappresenta una parte importante della sua
                  attività professionale, attraverso visite e consulenze
                  medico-legali.
                </p>

                <p>
                  Parallelamente, l&apos;interesse per una lettura funzionale
                  dell&apos;apparato muscolo-scheletrico lo porta ad
                  approfondire l&apos;Osteopatia. Nel 2005 consegue il diploma
                  presso l&apos;Istituto Europeo per la Medicina Osteopatica
                  (EIOM) di Padova.
                </p>
              </div>
            </div>
          </div>

          <div className="prose prose-lg max-w-none mt-10 md:mt-12">
            <div className="text-xl leading-relaxed space-y-6">
              <p>
                Dal 2017 integra nella propria attività clinica anche
                l&apos;Ossigeno-Ozonoterapia, ampliando ulteriormente le
                possibilità di valutazione e trattamento delle problematiche
                dolorose e muscolo-scheletriche.
              </p>

              <div className="my-10 border-l-4 border-primary pl-6">
                <p className="text-xl md:text-2xl font-semibold leading-relaxed text-gray-900 m-0">
                  Osteopatia e Ossigeno-Ozonoterapia non sono rimaste, nel suo
                  percorso, due competenze parallele. L&apos;esperienza maturata
                  sul campo le ha portate a incontrarsi. Ed è proprio in questo
                  incontro che oggi si riconosce uno degli elementi più
                  distintivi del suo lavoro.
                </p>
              </div>

              <p>
                Due discipline diverse, due prospettive sul dolore e sulla
                funzionalità, un&apos;esperienza clinica che permette di
                metterle in relazione.
              </p>

              <p>
                Accanto all&apos;attività medica, nel 2019 consegue anche
                la certificazione nell&apos;ambito della Pet Therapy,
                qualificandosi come Project Manager, Coordinatore di Intervento
                e Conduttore di Cani: un&apos;ulteriore esperienza
                all&apos;interno di un percorso professionale caratterizzato
                dall&apos;interesse per modalità diverse di relazione, cura e
                assistenza.
              </p>

              <p>
                Nell&apos;ambito dell&apos;Ossigeno-Ozonoterapia opera facendo
                riferimento alle linee guida e alle buone pratiche
                professionali del settore.
              </p>

              <p>
                Il Dott. Maico Battistello riceve su appuntamento nelle sedi di
                <strong> Marostica, Malo, Schio e Padova</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Percorso professionale: linea del tempo */}
        <section className="mt-6 rounded-[2rem] bg-gradient-to-b from-[#EFF5FA] via-[#F8FAFC] to-[#F0EAE0] px-6 py-10 md:px-12 md:py-14">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#0066CC]">
            Formazione ed esperienza
          </p>
          <h2 className="mb-10 text-[2rem] md:text-4xl font-semibold leading-tight tracking-tight text-slate-900">
            Il percorso professionale<span className="text-[#0066CC]">.</span>
          </h2>
          <ol className="relative ml-2 border-l-2 border-[#0066CC]/25">
            {[
              { anno: "1999", titolo: "Laurea in Medicina e Chirurgia", luogo: "Università di Padova" },
              { anno: "2001", titolo: "Inizio dell'attività in Medicina Legale e delle Assicurazioni", luogo: "Consulenze e perizie medico-legali" },
              { anno: "2004", titolo: "Specializzazione in Medicina Legale", luogo: "Università di Parma" },
              { anno: "2005", titolo: "Diploma in Osteopatia", luogo: "Istituto Europeo per la Medicina Osteopatica (EIOM), Padova" },
              { anno: "2017", titolo: "Ossigeno-Ozonoterapia nella pratica clinica", luogo: "Integrata con l'osteopatia nello stesso percorso terapeutico" },
              { anno: "2019", titolo: "Certificazione in Pet Therapy", luogo: "Project Manager, Coordinatore di Intervento e Conduttore di Cani" },
            ].map((tappa) => (
              <li key={tappa.anno} className="relative mb-8 pl-8 last:mb-0">
                <span
                  aria-hidden="true"
                  className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-white bg-[#0066CC] shadow"
                />
                <p className="text-sm font-semibold tracking-wide text-[#0066CC]">{tappa.anno}</p>
                <p className="mt-1 text-lg md:text-xl font-semibold text-slate-900">{tappa.titolo}</p>
                <p className="mt-1 text-base md:text-lg text-slate-600">{tappa.luogo}</p>
              </li>
            ))}
          </ol>
        </section>

        <div className="my-14">
          <WordCarousel
            words={[
              "Professionalità",
              "Affidabilità",
              "Esperienza",
              "Passione",
            ]}
          />
        </div>

        <ContactForm />
      </div>
    </>
  )
}
