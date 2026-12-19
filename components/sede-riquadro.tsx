import { LandingRiquadro } from "@/components/landing-layout"
import { sedi } from "@/lib/sedi"

const titoli = {
  marostica: "Dove riceve a Marostica",
  schio: "Dove riceve a Schio",
  malo: "Dove riceve nell'area di Malo",
  padova: "Dove riceve a Padova",
}

export default function SedeRiquadro({
  citta,
}: {
  citta: keyof typeof sedi
}) {
  const s = sedi[citta]
  return (
    <LandingRiquadro etichetta="La sede" titolo={titoli[citta]}>
      <p>
        <strong>
          {s.struttura}, {s.via}, {s.localita} ({s.provincia}).
        </strong>{" "}
        {s.dettagli}
      </p>
      <p>
        Di norma il dottore riceve qui il <strong>{s.giorni}</strong>, su
        appuntamento. Gli orari vengono concordati al momento della
        prenotazione.{" "}
        <a
          href={s.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#0066CC] underline underline-offset-4"
        >
          Indicazioni stradali
        </a>
      </p>
    </LandingRiquadro>
  )
}
