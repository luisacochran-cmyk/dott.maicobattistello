import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
})

const ERRORE_PAZIENTE =
  "Non è stato possibile inviare il messaggio. Chiama o scrivi su WhatsApp al 348 738 3372."

// Il modulo si può usare solo dal sito (e dalle anteprime Vercel)
function origineAmmessa(origin: string | null) {
  if (!origin) return false
  try {
    const host = new URL(origin).hostname
    return (
      host === "dottmaicobattistello.it" ||
      host === "www.dottmaicobattistello.it" ||
      host.endsWith(".vercel.app") ||
      host === "localhost"
    )
  } catch {
    return false
  }
}

// Evita che il testo scritto nel modulo diventi codice dentro l'email
function pulisci(testo: string) {
  return testo
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function campo(valore: unknown, max: number) {
  return typeof valore === "string" ? valore.trim().slice(0, max + 1) : ""
}

export async function POST(request: Request) {
  try {
    if (!origineAmmessa(request.headers.get("origin"))) {
      return NextResponse.json({ error: ERRORE_PAZIENTE }, { status: 403 })
    }

    const dati = await request.json()

    // Campo trappola invisibile: lo compilano solo i programmi automatici
    if (campo(dati.website, 200) !== "") {
      return NextResponse.json({ success: true, message: "Email inviata con successo" })
    }

    const firstName = campo(dati.firstName, 100)
    const lastName = campo(dati.lastName, 100)
    const email = campo(dati.email, 200)
    const phone = campo(dati.phone, 30)
    const reason = campo(dati.reason, 3000)

    const valido =
      firstName.length >= 1 && firstName.length <= 100 &&
      lastName.length >= 1 && lastName.length <= 100 &&
      email.length <= 200 && (email === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) &&
      phone.length <= 30 && /^[0-9+()\s./-]{6,30}$/.test(phone) &&
      reason.length >= 1 && reason.length <= 3000

    if (!valido) {
      return NextResponse.json(
        { error: "Controlla i campi del modulo, oppure chiama o scrivi su WhatsApp al 348 738 3372." },
        { status: 400 },
      )
    }

    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      console.error("GMAIL_USER o GMAIL_APP_PASSWORD non configurate")
      return NextResponse.json({ error: ERRORE_PAZIENTE }, { status: 500 })
    }

    const formattedDate = new Date().toLocaleDateString("it-IT", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Rome",
    })

    const n = pulisci(`${firstName} ${lastName}`)
    const e = pulisci(email)
    const t = pulisci(phone)
    const r = pulisci(reason).replace(/\n/g, "<br>")

    const mailOptions = {
      from: '"Sito Web Dott. Battistello" <maico.battistello@gmail.com>',
      to: "maico.battistello@gmail.com",
      subject: `Nuovo contatto dal sito: ${firstName} ${lastName}`.replace(/[\r\n]/g, " "),
      ...(email ? { replyTo: email } : {}),
      text: `
        Nuovo messaggio ricevuto dal modulo di contatto del sito web.

        Data: ${formattedDate}

        DATI DEL CONTATTO:
        Nome: ${firstName} ${lastName}
        Email: ${email || "non indicata"}
        Telefono: ${phone}

        MOTIVO DEL CONTATTO:
        ${reason}

        Questo messaggio è stato inviato automaticamente dal sito web.
      `,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 5px;">
          <h2 style="color: #1e88e5; border-bottom: 1px solid #e0e0e0; padding-bottom: 10px;">Nuovo messaggio dal sito web</h2>
          <p style="color: #666; font-size: 14px;">Data: ${formattedDate}</p>
          <h3 style="margin-top: 20px; color: #333;">Dati del contatto:</h3>
          <p><strong>Nome:</strong> ${n}</p>
          <p><strong>Email:</strong> ${e || "non indicata"}</p>
          <p><strong>Telefono:</strong> ${t}</p>
          <h3 style="margin-top: 20px; color: #333;">Motivo del contatto:</h3>
          <div style="background-color: #f5f5f5; padding: 15px; border-radius: 4px;">${r}</div>
          <p style="margin-top: 30px; font-size: 12px; color: #999; text-align: center; border-top: 1px solid #e0e0e0; padding-top: 15px;">
            Questo messaggio è stato inviato automaticamente dal sito web del Dott. Maico Battistello.
          </p>
        </div>
      `,
    }

    try {
      await transporter.sendMail(mailOptions)
      return NextResponse.json({ success: true, message: "Email inviata con successo" })
    } catch (emailError) {
      console.error("Errore nell'invio dell'email:", emailError)
      return NextResponse.json({ error: ERRORE_PAZIENTE }, { status: 500 })
    }
  } catch {
    return NextResponse.json({ error: ERRORE_PAZIENTE }, { status: 500 })
  }
}
