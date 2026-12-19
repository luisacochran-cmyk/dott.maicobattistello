// Dati unici delle sedi: usati dal riquadro "La sede", dall'elenco sedi
// e dai dati strutturati per Google. Devono restare identici alle schede Google.
export interface Sede {
  citta: string
  struttura: string
  via: string
  cap: string
  localita: string
  provincia: string
  giorni: string
  dettagli?: string
  mapsUrl: string
}

export const sedi: Record<"marostica" | "schio" | "malo" | "padova", Sede> = {
  marostica: {
    citta: "Marostica",
    struttura: "Ambulatorio medico",
    via: "Via Ragazzoni 36",
    cap: "36063",
    localita: "Marostica",
    provincia: "VI",
    giorni: "lunedì e giovedì",
    dettagli:
      "L'ambulatorio è al piano superiore, sopra i negozi. È disponibile il parcheggio.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Via+Ragazzoni+36+36063+Marostica+VI",
  },
  schio: {
    citta: "Schio",
    struttura: "Centro Medico Medicalis",
    via: "Via Europa 41",
    cap: "36014",
    localita: "Santorso",
    provincia: "VI",
    giorni: "mercoledì",
    dettagli: "Santorso è alle porte di Schio.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Via+Europa+41+36014+Santorso+VI",
  },
  malo: {
    citta: "Malo",
    struttura: "Centro Medico Medicalis",
    via: "Via Sile 40",
    cap: "36030",
    localita: "Monte di Malo",
    provincia: "VI",
    giorni: "mercoledì mattina e venerdì",
    dettagli: "È disponibile il parcheggio presso il centro medico.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Via+Sile+40+36030+Monte+di+Malo+VI",
  },
  padova: {
    citta: "Padova",
    struttura: "Clinica Cittàgiardino",
    via: "Via F. Piccoli 6",
    cap: "35123",
    localita: "Padova",
    provincia: "PD",
    giorni: "martedì pomeriggio",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Via+Francesco+Piccoli+6+35123+Padova",
  },
}
