import Link from "next/link"
import Image from "next/image"
import Breadcrumb from "@/components/breadcrumb"
import ContactForm from "@/components/contact-form"
import AnimatedScrollElement from "@/components/animated-scroll-element"
import QuadrantCarousel from "@/components/quadrant-carousel"

export const metadata = {
  title: "Ozonoterapia e Osteopatia a Marostica, Schio, Malo e Padova | Dott. Maico Battistello",
  description:
    "L'approccio integrato del Dott. Maico Battistello: ossigeno-ozonoterapia e osteopatia in un unico percorso per dolore, infiammazione e recupero funzionale.",
  alternates: {
    canonical: "https://dottmaicobattistello.it/ozonoterapia-osteopatia",
  },
}

const locations = [
  { name: "Marostica", href: "/ozono-osteo-marostica" },
  { name: "Schio", href: "/ozono-osteo-schio" },
  { name: "Malo", href: "/ozono-osteo-malo" },
  { name: "Padova", href: "/ozono-osteo-padova" },
]

const indications = [
  "Cervicalgia e lombalgia",
  "Ernie e protrusioni discali",
  "Sciatalgia e dolore radicolare",
  "Artrosi e problematiche articolari",
  "Contratture muscolari persistenti",
  "Limitazioni della mobilità",
  "Disturbi muscolo-scheletrici cronici",
  "Dolore correlato a sovraccarichi posturali",
]

export default function OzoneOsteopathyPage() {
  return (
    <main className="pt-20 lg:pt-24 bg-white">
      <div className="w-full bg-[#F2F7FD]">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Ozonoterapia + Osteopatia", href: "/ozonoterapia-osteopatia" },
          ]}
        />
      </div>

      {/* Un unico sfondo per introduzione, sedi e passaggio al carosello:
          il crema emerge al centro e sfuma verso il bianco in uscita. */}
      <div className="bg-[linear-gradient(to_bottom,#F2F7FD_0%,#FFFFFF_22%,#F8F5F0_43%,#F0EAE0_63%,#F8F5F0_81%,#FFFFFF_100%)]">
        {/* Introduzione */}
        <section className="pt-10 pb-6 md:pt-16 md:pb-8">
          <div className="container mx-auto max-w-6xl px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <AnimatedScrollElement direction="up" delay={0.1}>
              <div>
                <p className="text-xs uppercase tracking-[0.24em] font-semibold text-[#0066CC] mb-4">
                  Approccio integrato
                </p>
                <h1 className="text-[2.25rem] md:text-5xl font-semibold leading-tight tracking-tight text-slate-900 mb-5">
                  Ozonoterapia e Osteopatia<span className="text-[#0066CC]">.</span>
                </h1>
                <div className="h-1 w-16 rounded-full bg-[#E8CFB0] mb-7" aria-hidden="true" />
                <div className="space-y-5 text-lg md:text-xl leading-relaxed text-slate-600 [&_strong]:font-semibold [&_strong]:text-slate-900">
                  <p>
                    <strong>L&apos;ossigeno-ozonoterapia e l&apos;osteopatia</strong>{" "}
                    sono due discipline <strong>differenti e sinergiche</strong>. Nella
                    pratica clinica del Dott. Maico Battistello diventano un{" "}
                    <strong>approccio unico e integrato</strong>: non l&apos;una o
                    l&apos;altra, ma due metodiche che si completano all&apos;interno
                    della <strong>stessa seduta terapeutica</strong>.
                  </p>
                  <p>
                    L&apos;ozonoterapia può intervenire sulla componente{" "}
                    <strong>infiammatoria</strong> e sul dolore; l&apos;osteopatia
                    lavora sulle alterazioni della{" "}
                    <strong>mobilità articolare, muscolare o posturale</strong>.
                    Integrarle permette di affrontare in modo{" "}
                    <strong>più completo</strong> le diverse componenti del problema.
                  </p>
                  <p>
                    L&apos;obiettivo è intervenire non solo sul sintomo doloroso, ma
                    anche sui fattori biomeccanici che possono contribuire al
                    mantenimento del problema nel tempo.
                  </p>
                </div>
              </div>
            </AnimatedScrollElement>

            {/* Due foto reali affiancate, unite da un "+": l'integrazione raccontata per immagini */}
            <AnimatedScrollElement direction="up" delay={0.2}>
              <div className="relative">
                <div className="grid grid-cols-2 gap-3 md:gap-5">
                  <div className="relative aspect-square overflow-hidden rounded-[1.5rem] shadow-[0_24px_70px_-40px_rgba(20,35,55,0.5)]">
                    <Image
                      src="/images/DSCF5346.JPG"
                      alt="Il Dott. Maico Battistello durante un trattamento di ossigeno-ozonoterapia alla spalla"
                      fill
                      priority
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-[65%_center]"
                    />
                  </div>

                  <div className="relative mt-10 md:mt-14 aspect-square overflow-hidden rounded-[1.5rem] shadow-[0_24px_70px_-40px_rgba(20,35,55,0.5)]">
                    <Image
                      src="/images/DSCF5366.JPG"
                      alt="Il Dott. Maico Battistello durante un trattamento osteopatico alla spalla"
                      fill
                      priority
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-[40%_center]"
                    />
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-3xl font-light text-[#0066CC] shadow-lg ring-1 ring-black/5 md:h-14 md:w-14"
                >
                  +
                </div>
              </div>
            </AnimatedScrollElement>
          </div>
        </section>

        {/* Perché integrare */}
        <section className="py-8 md:py-10">
          <div className="container mx-auto max-w-6xl px-4">
            <AnimatedScrollElement direction="up" delay={0.2}>
              <div className="grid gap-6 md:grid-cols-[0.75fr_1.25fr] md:gap-12">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] font-semibold text-[#0066CC] mb-4">Perché integrare</p>
                  <h2 className="text-[2rem] md:text-4xl font-semibold leading-tight tracking-tight text-slate-900">
                    Il dolore non sempre nasce dove si sente<span className="text-[#0066CC]">.</span>
                  </h2>
                </div>
                <div className="space-y-5 text-lg md:text-xl leading-relaxed text-slate-600 [&_strong]:font-semibold [&_strong]:text-slate-900">
                  <p>
                    Un dolore che dura nel tempo ha quasi sempre due componenti: una 
                    <strong>infiammazione</strong> che lo alimenta e un 
                    <strong>problema meccanico</strong> (rigidità, tensioni, compensi) che lo mantiene.
                  </p>
                  <p>
                    Trattare solo l&apos;una o solo l&apos;altra spesso dà un sollievo che non dura.
                    Per questo il Dott. Battistello le affronta insieme, nella stessa seduta:
                    l&apos;ozono sull&apos;infiammazione, le mani sulla meccanica.
                  </p>
                </div>
              </div>
            </AnimatedScrollElement>
          </div>
        </section>

        {/* Indicazioni e valutazione individuale */}
        <section className="py-8 md:py-10">
          <div className="container mx-auto max-w-6xl px-4">
            <AnimatedScrollElement direction="up" delay={0.2}>
              <div className="max-w-4xl">
                <p className="text-xs uppercase tracking-[0.24em] font-semibold text-[#0066CC] mb-4">
                  Valutazione personalizzata
                </p>
                <h2 className="text-[2rem] md:text-4xl font-semibold leading-tight tracking-tight text-slate-900 mb-8">
                  Quando può essere indicato un approccio integrato<span className="text-[#0066CC]">?</span>
                </h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 mb-8 text-base md:text-lg leading-relaxed text-slate-700">
                  {indications.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0066CC]/60" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="border-l-2 border-[#0066CC]/30 pl-5 text-lg md:text-xl leading-relaxed text-slate-600 [&_strong]:font-semibold [&_strong]:text-slate-900">
                  Il percorso viene sempre definito dopo una{" "}
                  <strong>valutazione individuale</strong>, che permette di stabilire
                  come integrare le due metodiche in base al quadro clinico e alle
                  esigenze della persona.
                </p>
              </div>
            </AnimatedScrollElement>
          </div>
        </section>

        {/* Come si svolge una seduta */}
        <section className="py-8 md:py-10">
          <div className="container mx-auto max-w-6xl px-4">
            <AnimatedScrollElement direction="up" delay={0.2}>
              <p className="text-xs uppercase tracking-[0.24em] font-semibold text-[#0066CC] mb-4">La seduta</p>
              <h2 className="text-[2rem] md:text-4xl font-semibold leading-tight tracking-tight text-slate-900 mb-8">
                Come si svolge una seduta<span className="text-[#0066CC]">.</span>
              </h2>
              <div className="grid gap-8 md:grid-cols-3">
                <div className="border-l-2 border-[#D9CDBE] pl-5">
                  <h3 className="text-lg md:text-xl font-semibold text-slate-900 mb-2">La valutazione</h3>
                  <p className="text-base md:text-lg leading-relaxed text-slate-600">Il dottore raccoglie la storia del dolore, osserva come la persona si muove e individua i punti trigger, cioè i punti da cui il dolore parte o si mantiene.</p>
                </div>
                <div className="border-l-2 border-[#D9CDBE] pl-5">
                  <h3 className="text-lg md:text-xl font-semibold text-slate-900 mb-2">L&apos;infiltrazione di ossigeno-ozono</h3>
                  <p className="text-base md:text-lg leading-relaxed text-slate-600">Nei punti individuati esegue l&apos;infiltrazione. Aghi e concentrazione di ozono vengono scelti in base al dolore e al tipo di problema.</p>
                </div>
                <div className="border-l-2 border-[#D9CDBE] pl-5">
                  <h3 className="text-lg md:text-xl font-semibold text-slate-900 mb-2">Il trattamento osteopatico</h3>
                  <p className="text-base md:text-lg leading-relaxed text-slate-600">Subito dopo procede con il trattamento manuale: manipolazioni, tecniche osteopatiche o massaggio, secondo quello che serve dopo l&apos;infiltrazione.</p>
                </div>
              </div>
              <p className="mt-8 border-l-2 border-[#0066CC]/30 pl-5 text-lg md:text-xl leading-relaxed text-slate-600 [&_strong]:font-semibold [&_strong]:text-slate-900">
                Una seduta dura in genere <strong>45-50 minuti</strong>. La 
                <strong>grande e la piccola autoemoterapia</strong> (GAET e PAET), che agiscono per via sistemica, si eseguono in sedute dedicate.
              </p>
            </AnimatedScrollElement>
          </div>
        </section>

        {/* Domande frequenti */}
        <section className="py-8 md:py-10">
          <div className="container mx-auto max-w-4xl px-4">
            <AnimatedScrollElement direction="up" delay={0.2}>
              <p className="text-xs uppercase tracking-[0.24em] font-semibold text-[#0066CC] mb-4">Domande frequenti</p>
              <h2 className="text-[2rem] md:text-4xl font-semibold leading-tight tracking-tight text-slate-900 mb-4">
                Prima di prenotare<span className="text-[#0066CC]">.</span>
              </h2>
              <div>
                <details className="group border-b border-[#D9CDBE] py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg md:text-xl font-semibold text-slate-900">
                    Quante sedute servono?
                    <span aria-hidden="true" className="text-2xl font-light text-[#0066CC] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-base md:text-lg leading-relaxed text-slate-600">In genere si imposta un ciclo di circa dieci sedute, ma numero e frequenza vengono decisi dopo la prima visita, in base al problema e alla risposta al trattamento.</p>
                </details>
                <details className="group border-b border-[#D9CDBE] py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg md:text-xl font-semibold text-slate-900">
                    Devo fare per forza sia l&apos;ozonoterapia sia l&apos;osteopatia?
                    <span aria-hidden="true" className="text-2xl font-light text-[#0066CC] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-base md:text-lg leading-relaxed text-slate-600">No. È la valutazione a stabilire se integrare le due metodiche o se, nel suo caso, ne basta una.</p>
                </details>
                <details className="group border-b border-[#D9CDBE] py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg md:text-xl font-semibold text-slate-900">
                    Quanto dura una seduta?
                    <span aria-hidden="true" className="text-2xl font-light text-[#0066CC] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-base md:text-lg leading-relaxed text-slate-600">In genere 45-50 minuti, valutazione compresa.</p>
                </details>
                <details className="group border-b border-[#D9CDBE] py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg md:text-xl font-semibold text-slate-900">
                    GAET e PAET si fanno nella stessa seduta?
                    <span aria-hidden="true" className="text-2xl font-light text-[#0066CC] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-base md:text-lg leading-relaxed text-slate-600">No: la grande e la piccola autoemoterapia si eseguono in sedute dedicate, perché richiedono tempi diversi.</p>
                </details>
              </div>
            </AnimatedScrollElement>
          </div>
        </section>

        {/* Approfondisci */}
        <section className="py-8 md:py-10">
          <div className="container mx-auto max-w-6xl px-4">
            <AnimatedScrollElement direction="up" delay={0.2}>
              <p className="text-xs uppercase tracking-[0.24em] font-semibold text-[#0066CC] mb-4">Dal blog</p>
              <h2 className="text-[2rem] md:text-4xl font-semibold leading-tight tracking-tight text-slate-900 mb-6">
                Approfondisci<span className="text-[#0066CC]">.</span>
              </h2>
              <ul className="space-y-3 text-base md:text-lg">
                  <li className="flex items-start gap-3">
                    <span className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0066CC]/60" aria-hidden="true" />
                    <Link href="/blog/ozonoterapia-approccio-osteopatico" className="font-semibold text-[#0066CC] underline decoration-[#0066CC]/30 underline-offset-4 transition-colors hover:decoration-[#0066CC]">Ozonoterapia con approccio osteopatico</Link>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0066CC]/60" aria-hidden="true" />
                    <Link href="/blog/lombalgia-approccio-integrato-osteopatia-ozonoterapia" className="font-semibold text-[#0066CC] underline decoration-[#0066CC]/30 underline-offset-4 transition-colors hover:decoration-[#0066CC]">Lombalgia: l&apos;approccio integrato</Link>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0066CC]/60" aria-hidden="true" />
                    <Link href="/blog/lombosciatalgia-dolore-schiena-gamba" className="font-semibold text-[#0066CC] underline decoration-[#0066CC]/30 underline-offset-4 transition-colors hover:decoration-[#0066CC]">Lombosciatalgia: sintomi e quanto dura</Link>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0066CC]/60" aria-hidden="true" />
                    <Link href="/blog/male-al-ginocchio-artrosi" className="font-semibold text-[#0066CC] underline decoration-[#0066CC]/30 underline-offset-4 transition-colors hover:decoration-[#0066CC]">Male al ginocchio: è davvero solo artrosi?</Link>
                  </li>
              </ul>
            </AnimatedScrollElement>
          </div>
        </section>

        {/* Sedi: stesso stile della sezione "Dove riceve" della home */}
        <section className="pt-8 pb-12 md:pt-10 md:pb-16">
          <div className="container mx-auto max-w-6xl px-4">
            <AnimatedScrollElement direction="up" delay={0.3}>
              <div className="mb-8">
                <p className="text-xs uppercase tracking-[0.24em] font-semibold text-[#0066CC] mb-4">
                  Le sedi
                </p>
                <h2 className="text-[2rem] md:text-4xl font-semibold leading-tight tracking-tight text-slate-900 mb-3">
                  Dove riceve per Ozonoterapia e Osteopatia<span className="text-[#0066CC]">.</span>
                </h2>
                <p className="text-base md:text-lg text-slate-600">
                  Scopri le informazioni e i servizi disponibili nelle diverse sedi.
                </p>
              </div>
              <div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 md:gap-x-9">
                  {locations.map((location) => (
                    <Link
                      key={location.href}
                      href={location.href}
                      aria-label={`Ozonoterapia e Osteopatia a ${location.name}`}
                      className="group flex min-h-24 items-center border-b border-[#D4DFE9] py-5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC] sm:min-h-28"
                    >
                      <span className="text-xl font-medium tracking-tight text-slate-800 transition-colors group-hover:text-[#0066CC] sm:text-2xl md:text-[1.7rem]">
                        {location.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </AnimatedScrollElement>
          </div>
        </section>
      </div>

      {/* Carosello esistente, con immagini originali e collegamenti corretti */}
      <section className="bg-white py-10 md:py-14">
        <div className="container mx-auto max-w-6xl px-4">
          <AnimatedScrollElement direction="up" delay={0.5}>
            <QuadrantCarousel
              items={[
                { title: "Ozonoterapia Cervicale", image: "/images/ozcervicale.jpg", link: "/ozonoterapia-osteopatia" },
                { title: "Osteopatia Cervicale", image: "/images/osteopatiacervicale2.jpg", link: "/ozonoterapia-osteopatia" },
                { title: "Consulenza Specialistica", image: "/images/nuovaozono2.jpg", link: "/ozonoterapia-osteopatia" },
                { title: "Osteopatia Lombare", image: "/images/oslombare.jpg", link: "/ozonoterapia-osteopatia" },
                { title: "Ozonoterapia Spalla", image: "/images/ozspalla.jpg", link: "/ozonoterapia-osteopatia" },
                { title: "Osteopatia Spalla", image: "/images/osspalla.jpg", link: "/ozonoterapia-osteopatia" },
              ]}
            />
          </AnimatedScrollElement>
        </div>
      </section>

      <section className="bg-white">
        <ContactForm />
      </section>
    </main>
  )
}
