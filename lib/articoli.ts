/* ------------------------------------------------------------------
   Archivio degli articoli del blog.
   Per aggiungere un articolo basta aggiungere un elemento a questo
   elenco: la pagina /blog/<slug> si crea da sola.
------------------------------------------------------------------- */

export type CategoriaArticolo = "Ozonoterapia" | "Osteopatia" | "Medicina Legale" | "Ozonoterapia + Osteopatia"

export interface Articolo {
  slug: string
  titolo: string
  descrizione: string
  immagine: string
  immagineIntera?: boolean
  /* inquadratura della copertina, es. "center 25%" (default: centro) */
  posizioneImmagine?: string
  categoria: CategoriaArticolo
  data: string // formato AAAA-MM-GG
  contenuto: string
  bibliografia?: string[]
  /* riquadro "Le cose da sapere" in cima all'articolo */
  daSapere?: string[]
  /* titolo della sezione finale; se manca: "Riferimenti bibliografici" */
  titoloBibliografia?: string
}

const bibliografiaOzono = [
  "Bocci VA, Zanardi I, Travagli V. 'Ozone acting on human blood yields a hormetic dose-response relationship.' Journal of Translational Medicine. 2011;9:66.",
  "Re L, Malcangi G, Martinez-Sanchez G. 'Ozone therapy: A clinical overview and mechanisms.' Evidence-Based Complementary and Alternative Medicine.",
  "Smith NL, Wilson AL, Gandhi J, Vatsia S, Khan SA. 'Ozone therapy: An overview of pharmacodynamics, current research, and clinical utility.' Medical Gas Research. 2017;7(3):212-219.",
  "Elvis AM, Ekta JS. 'Ozone therapy: A clinical review.' Journal of Natural Science, Biology and Medicine. 2011;2(1):66-70.",
  "Borrelli E, et al. 'Mechanisms of action of ozone therapy in medical practice.' International Journal of Ozone Therapy.",
]

export const articoli: Articolo[] = [
  {
    slug: "male-alla-spalla-cause",
    titolo: "Male alla spalla quando alzi il braccio o di notte: le cause più frequenti",
    descrizione:
      "Dolore alla spalla quando alzi il braccio o di notte: tendini, borsite, spalla congelata. Quando preoccuparsi e come ozonoterapia e osteopatia si integrano.",
    immagine: "/images/ozspalla.jpg",
    categoria: "Ozonoterapia + Osteopatia",
    data: "2026-12-21",
    bibliografia: [
      "Lewis J. Rotator cuff related shoulder pain: assessment, management and uncertainties. Manual Therapy. 2016;23:57-68.",
      "Millar NL, et al. Tendinopathy. Nature Reviews Disease Primers. 2021;7(1):1.",
    ],
    contenuto: `**Pettinarsi, infilare una giacca, prendere un piatto dallo scaffale alto.** Sono gesti che non pensiamo nemmeno di fare, finché la spalla non comincia a protestare. E spesso il dolore non si ferma di giorno: la notte non si riesce a dormire sul fianco, a volte nemmeno a pancia in su.

### Una parola, tante cause diverse

Un tempo si diceva "periartrite" e si metteva tutto insieme. Oggi sappiamo che dietro il male alla spalla ci sono situazioni diverse.

La più frequente riguarda i **tendini della cuffia dei rotatori**, quelli che muovono la spalla: si sovraccaricano, si infiammano o si usurano. Altre volte a infiammarsi è la **borsa**, la piccola sacca che aiuta i tendini a scorrere. Nel tendine possono formarsi **depositi di calcio**, a volte molto dolorosi. Nella **spalla congelata** l'articolazione si irrigidisce poco a poco, in tutti i movimenti. E poi c'è l'**artrosi**, della spalla o del piccolo snodo tra clavicola e acromion.

### Quando il dolore arriva da più lontano

Non sempre il problema nasce nella spalla. Una parte del dolore può arrivare dal **collo**. Una scapola che si muove poco, o una schiena rigida all'altezza delle scapole, costringono la spalla a lavorare in posizioni sfavorevoli, e i tendini pagano il conto.

Per questo, quando visito una spalla, guardo anche collo, scapola, coste e postura.

### Ozonoterapia e osteopatia, nella stessa seduta

Con l'**ossigeno-ozonoterapia** agisco sull'infiammazione e sul dolore, con infiltrazioni dentro e attorno all'articolazione, nei tessuti e nei punti dei tendini coinvolti. Con l'**osteopatia** lavoro sulla mobilità della spalla, della scapola, del collo e della schiena, per ridurre i compensi che sovraccaricano i tendini.

Sono due discipline diverse, che si completano: per questo le integro nella stessa seduta. Una valutazione può esserti utile:

• se ti fa male alzare il braccio o portarlo dietro la schiena
• se il dolore ti sveglia la notte
• se la spalla si sta irrigidendo
• se una tendinite o una calcificazione già diagnosticata non migliora
• se insieme alla spalla sono rigidi anche il collo o la parte alta della schiena

Modalità e numero di sedute le decidiamo insieme dopo la visita. Approfondisci: [Ozonoterapia + Osteopatia](/ozonoterapia-osteopatia)

**I segnali da non sottovalutare.** Rivolgiti in tempi rapidi al medico di base o al pronto soccorso se, dopo una caduta o un trauma, non riesci ad alzare il braccio, se la spalla è deformata o molto gonfia, o se c'è febbre con la spalla calda e arrossata. **Se il dolore alla spalla, soprattutto la sinistra, arriva con affanno, oppressione al petto o sudorazione, chiama subito il 118.**

### Nel frattempo, cosa puoi fare

La tentazione è tenere il braccio fermo, ma è meglio **muoverlo con dolcezza**, entro il limite del dolore: aiuta la spalla a non irrigidirsi. Per un periodo conviene **evitare i gesti ripetuti sopra la testa** e i carichi pesanti. Di notte, un **cuscino sotto il braccio** può alleggerire la spalla e farti dormire meglio.

"Male alla spalla" può voler dire cose molto diverse. Capire quale struttura è coinvolta, e perché, è il primo passo per scegliere il percorso giusto.

Ricevo a Marostica, Schio, Malo e Padova. [Prenota una visita](/contatti).`,
  },
  {
    slug: "cervicale-braccio-formicola-cervicobrachialgia",
    titolo: "Cervicale e braccio che formicola: da dove nasce il dolore",
    descrizione:
      "Dolore al collo che scende alla spalla o al braccio: cervicalgia e cervicobrachialgia, quando preoccuparsi e come ozonoterapia e osteopatia si integrano.",
    immagine: "/images/oscervicale.jpg",
    categoria: "Ozonoterapia + Osteopatia",
    data: "2026-12-14",
    bibliografia: [
      "Blanpied PR, et al. Neck Pain: Revision 2017. Clinical Practice Guidelines. Journal of Orthopaedic & Sports Physical Therapy. 2017;47(7):A1-A83.",
      "Cohen SP. Epidemiology, diagnosis, and treatment of neck pain. Mayo Clinic Proceedings. 2015;90(2):284-299.",
    ],
    contenuto: `**Il collo è rigido e dolorante la mattina. Girare la testa per fare retromarcia diventa difficile. A volte il dolore scende verso la spalla, il braccio, fino alle dita, con formicolio.**

È quello che molti chiamano semplicemente "la cervicale". Ma dietro questa parola ci sono situazioni diverse.

### Che cos'è la cervicalgia?

È il dolore nella zona del collo, il tratto cervicale della colonna. Può essere accompagnato da rigidità, difficoltà a ruotare o piegare la testa, tensione fino alle spalle e, a volte, mal di testa.

Quando il dolore scende lungo il braccio si parla di **cervicobrachialgia**: spesso significa che una radice nervosa del collo è irritata, per esempio da una protrusione o da un'ernia del disco, o dall'artrosi delle vertebre.

### Perché viene?

Le cause più frequenti si sommano tra loro:

• posture mantenute a lungo: computer, telefono, guida
• tensioni muscolari legate allo stress
• artrosi delle vertebre cervicali (spondiloartrosi)
• protrusioni o ernie del disco
• traumi, come il colpo di frusta
• problemi di mobilità della parte alta della schiena e delle spalle
• **problemi masticatori e occlusali**, compreso il serramento dei denti (bruxismo)

E anche qui vale lo stesso principio: **il dolore non sempre nasce dove si sente.** Una schiena dorsale rigida, una spalla che lavora male o problemi di masticazione e di occlusione possono sovraccaricare il collo.

### Quando posso aiutarti?

Può essere utile una valutazione in caso di:

• **collo rigido e dolente** che dura da settimane o si ripresenta spesso
• **dolore o formicolio che scende** verso la spalla o il braccio, senza perdita di forza
• **tensione a collo e spalle** legata a postura, computer, guida o stress, a volte con mal di testa
• **protrusione o ernia cervicale già documentata**, con dolore che non migliora
• **dolore dopo un colpo di frusta**, anche per la valutazione medico-legale del danno

### Quando devo preoccuparmi?

Serve invece **in tempi rapidi** il medico di base o, nei casi più gravi, il pronto soccorso o il 118, se:

• il braccio o la mano **perdono forza**
• compaiono **difficoltà a camminare**, a mantenere l'equilibrio o a usare le mani nei gesti fini
• il dolore è comparso dopo un **trauma** importante
• c'è **febbre**, un calo di peso senza motivo o una storia di tumore
• il dolore è fortissimo, notturno e non cambia con le posizioni

### Servono radiografia o risonanza?

Non sempre e non subito. Gli esami servono quando ci sono segnali d'allarme, quando i sintomi al braccio non migliorano o quando il quadro non è chiaro. E vanno letti insieme alla visita: molte persone hanno artrosi o protrusioni cervicali senza alcun dolore.

### Come si inseriscono ozonoterapia e osteopatia?

Nella cervicalgia convivono spesso una **componente infiammatoria** e una **componente meccanica**, fatta di rigidità, tensioni e compensi.

L'**ossigeno-ozonoterapia**, con piccole infiltrazioni nei muscoli paravertebrali del collo, può agire sulla componente infiammatoria e dolorosa.

L'**osteopatia** lavora sulla mobilità del collo e delle spalle, ma anche del tratto dorsale e lombare, del bacino e degli arti inferiori, fino alle caviglie, per ridurre i compensi che mantengono il problema.

Nell'approccio del Dott. Maico Battistello le due discipline sono differenti e sinergiche, e si integrano nella stessa seduta terapeutica. Modalità e numero di sedute si definiscono dopo la valutazione.

Approfondisci: [Ozonoterapia + Osteopatia](/ozonoterapia-osteopatia)

### Che cosa posso fare io?

• **muovere il collo** con dolcezza, senza forzare: l'immobilità prolungata e il collare, se non prescritti, irrigidiscono di più
• **fare pause** dal computer e dal telefono, alzando lo schermo all'altezza degli occhi
• **curare il sonno** e un cuscino che mantenga il collo allineato
• dare spazio alla **gestione dello stress**, per esempio con tecniche di meditazione: lo stress si scarica spesso proprio su collo e spalle

### Il primo passo

"La cervicale" non è una diagnosi, ma un punto di partenza. Capire da dove nasce il dolore è ciò che permette di scegliere il percorso giusto.

Il Dott. Maico Battistello riceve a Marostica, Padova, Schio e Malo. [Prenota una visita](/contatti).`,
  },
  {
    slug: "male-al-ginocchio-artrosi",
    titolo: "Male al ginocchio: è davvero solo artrosi?",
    descrizione:
      "Male al ginocchio e artrosi: perché il dolore non dipende solo dalla cartilagine, quando preoccuparsi e come ozonoterapia e osteopatia si integrano.",
    immagine: "/images/blog-ginocchio-artrosi.jpg",
    categoria: "Ozonoterapia",
    data: "2026-11-30",
    bibliografia: [
      "National Institute for Health and Care Excellence (NICE). Osteoarthritis in over 16s: diagnosis and management. NICE guideline NG226, 2022.",
      "Kolasinski SL, et al. 2019 American College of Rheumatology/Arthritis Foundation Guideline for the Management of Osteoarthritis of the Hand, Hip, and Knee. Arthritis Care & Research. 2020;72(2):149-162.",
      "Sconza C, et al. Oxygen-ozone therapy for the treatment of knee osteoarthritis: a systematic review of randomized controlled trials. Arthroscopy. 2020;36(1):277-286.",
      "Raeissadat SA, et al. Intra-articular ozone or hyaluronic acid injection: which one is superior in patients with knee osteoarthritis? A 6-month randomized clinical trial. Journal of Pain Research. 2018;11:111-117.",
      "Costa T, Rodrigues-Manica S, et al. Ozone Therapy in Knee Osteoarthritis: A Systematic Review. Acta Médica Portuguesa. 2018;31(10):576-580.",
      "Bannuru RR, et al. OARSI guidelines for the non-surgical management of knee, hip, and polyarticular osteoarthritis. Osteoarthritis and Cartilage. 2019;27(11):1578-1589.",
    ],
    contenuto: `**Il ginocchio fa male quando si scendono le scale, quando ci si alza dalla sedia, la mattina appena svegli. E la risposta che molti si sentono dare è sempre la stessa: «è l'età, è artrosi».**

A volte è così. Ma l'artrosi non spiega sempre tutto, e soprattutto non vuol dire che non si possa fare nulla.

Proviamo a rispondere alle domande che i pazienti fanno più spesso.

### Perché mi fa male il ginocchio?

Le cause possibili sono molte, e cambiano con l'età e lo stile di vita:

• **artrosi** (gonartrosi): la cartilagine che riveste l'articolazione si usura nel tempo
• **sovraccarico e tendini**: per esempio il tendine rotuleo o la zampa d'oca, frequenti in chi corre o cammina molto
• **legamenti crociati e collaterali**: una lesione anche di anni prima può rendere oggi l'articolazione instabile
• **menisco**: dopo un trauma con torsione del ginocchio, o per usura
• **dolore della rotula** (femoro-rotuleo), comune anche nei giovani
• **dolore che arriva da altre zone**: la zona lombare, l'anca, il bacino, la caviglia o il piede

Proprio quest'ultimo punto è spesso sottovalutato.

### Il dolore nasce sempre nel ginocchio?

Non sempre. Il ginocchio sta in mezzo tra la colonna e l'anca, da un lato, e il piede dall'altro: se uno di questi lavora male, il ginocchio compensa e si sovraccarica.

Un appoggio del piede alterato, un'anca rigida o un dolore lombare possono cambiare il modo in cui il peso scarica sull'articolazione, passo dopo passo, per migliaia di passi al giorno.

Per questo vale un principio semplice: **il dolore non sempre nasce dove si sente.** Il ginocchio può essere l'ultimo anello di una catena. Ne parliamo anche nell'articolo [Ozonoterapia con approccio osteopatico](/blog/ozonoterapia-approccio-osteopatico).

### Ho l'artrosi in radiografia: il dolore dipende da quella?

Non è detto. È una delle cose che sorprende di più: il grado di artrosi visibile in radiografia non corrisponde sempre all'intensità del dolore. Ci sono persone con un'artrosi importante e poco dolore, e persone con un'artrosi lieve e molto dolore.

Il dolore dipende anche dall'**infiammazione** dell'articolazione, dalla forza dei muscoli della coscia, dal peso corporeo, dal modo di camminare. Sono tutti aspetti su cui si può lavorare.

### Quando posso aiutarti?

Può essere utile una valutazione in caso di:

• **dolore persistente salendo o scendendo le scale**, alzandosi dalla sedia o dopo una camminata
• **rigidità al mattino** o dopo essere stati seduti a lungo
• **artrosi già diagnosticata**, con dolore che limita le attività quotidiane o lo sport
• **anca, bacino o piede che lavorano male**, con il ginocchio che compensa e si sovraccarica
• **peso in eccesso**, quando serve un percorso alimentare per ridurre il carico sul ginocchio

### Quando devo preoccuparmi?

Serve invece **in tempi rapidi** il medico di base o, nei casi più gravi, il pronto soccorso o il 118, se:

• il ginocchio è **gonfio, caldo e arrossato**, soprattutto se c'è febbre
• il dolore è comparso dopo un **trauma** e non si riesce a caricare il peso
• il ginocchio si **blocca** e non si riesce a distenderlo del tutto
• il ginocchio **cede** improvvisamente camminando
• il polpaccio è gonfio e dolente (va esclusa una trombosi)

### Che cosa può fare l'ozonoterapia?

Nell'artrosi del ginocchio l'**ossigeno-ozonoterapia** viene utilizzata con infiltrazioni all'interno dell'articolazione o nei tessuti intorno. Lo scopo è agire sulla componente infiammatoria e dolorosa e favorire il trofismo dei tessuti articolari.

Il suo utilizzo nella gonartrosi è stato studiato in diversi studi clinici e revisioni scientifiche, anche a confronto con altre infiltrazioni come l'acido ialuronico [3][4][5].

### E l'osteopatia?

L'**osteopatia** lavora anche su ciò che sta lontano dal ginocchio: la colonna, l'anca, il bacino, la caviglia, il piede. L'obiettivo è ridurre i compensi che sovraccaricano l'articolazione e recuperare una postura corretta.

Nell'approccio del Dott. Maico Battistello le due discipline sono differenti e sinergiche: non l'una o l'altra, ma due metodiche che si completano nella stessa seduta terapeutica. Numero di sedute e modalità si decidono dopo la valutazione, in base al quadro clinico di ciascuno.

Approfondisci: [Ozonoterapia + Osteopatia](/ozonoterapia-osteopatia)

### Che cosa posso fare io?

Le linee guida internazionali sull'artrosi del ginocchio sono d'accordo su alcuni punti [1][2][6]:

• **muoversi**: il movimento regolare e gli esercizi per rinforzare i muscoli della coscia sono tra le indicazioni più solide
• **ridurre il peso** se in eccesso: anche pochi chili in meno riducono il carico sul ginocchio
• **non fermarsi del tutto**: il riposo prolungato indebolisce i muscoli e irrigidisce l'articolazione

L'obiettivo non è «sopportare», ma restare attivi con meno dolore.

### Il primo passo

Lo stesso dolore al ginocchio può avere cause diverse. Per questo il percorso giusto parte da una valutazione completa: del ginocchio, ma anche di come la persona si muove.

Il Dott. Maico Battistello riceve a Marostica, Padova, Schio e Malo. [Prenota una visita](/contatti).

I numeri tra parentesi quadre rimandano ai riferimenti bibliografici qui sotto.`,
  },
  {
    slug: "medicina-legale-quando-serve-come-funziona",
    titolo: "Medicina legale: quando serve e come funziona",
    descrizione:
      "Dopo un incidente, un infortunio o un trattamento sanitario: che cosa fa il medico legale, come si valuta il danno biologico, i punti di invalidità, le polizze e i tempi da rispettare.",
    immagine: "/images/blog-medicina-legale-guida.jpg",
    categoria: "Medicina Legale",
    data: "2026-11-23",
    titoloBibliografia: "Riferimenti normativi",
    daSapere: [
      "Raccogliere la documentazione fin dal primo giorno: verbale di pronto soccorso, certificati, esami e fatture delle cure.",
      "Chiedere un parere al proprio medico legale prima di firmare la quietanza, o meglio ancora prima della visita con il medico dell'assicurazione.",
      "Rispettare i tempi: la denuncia di un infortunio va fatta di regola entro tre giorni e ogni diritto ha un termine di prescrizione.",
    ],
    bibliografia: [
      "D.Lgs. 209/2005 (Codice delle assicurazioni private), artt. 138 e 139: danno biologico e tabelle.",
      "D.P.R. 13 gennaio 2025, n. 12: tabella unica nazionale per le lesioni da 10 a 100 punti.",
      "Legge 8 marzo 2017, n. 24 (Gelli-Bianco), artt. 7 e 8: responsabilità sanitaria e tentativo obbligatorio di conciliazione.",
      "Codice civile, artt. 1913 (denuncia del sinistro), 2947 (prescrizione del risarcimento) e 2952 (prescrizione dei diritti assicurativi).",
    ],
    contenuto: `**Dopo un incidente, un infortunio o un trattamento sanitario andato male, le domande sono sempre le stesse: cosa mi è rimasto? A cosa ho diritto? Da dove comincio?**

### Che cos'è la medicina legale

La medicina legale mette in relazione la medicina con l'ambito giuridico e assicurativo. Il medico legale valuta in modo scientifico le conseguenze di un evento sulla salute di una persona, e le mette per iscritto in una **relazione tecnica documentata**.

Lavora per privati, professionisti e studi legali. Quando affianca una persona nel confronto con un'assicurazione redige una consulenza medico-legale di parte; nei procedimenti davanti al giudice assume il ruolo di consulente tecnico di parte, o CTP, e si confronta con il consulente nominato dal giudice (CTU).

### Dopo un incidente stradale

Dopo un sinistro stradale la perizia medico-legale serve a ricostruire il nesso causale tra l'incidente e le lesioni, e a valutarne le conseguenze: il periodo di inabilità temporanea, totale e parziale, e gli eventuali postumi permanenti.

Un aspetto spesso sottovalutato è che alcuni disturbi compaiono o si chiariscono solo nelle settimane successive. Per questo la valutazione va fatta quando il quadro si è stabilizzato, ma **la documentazione va raccolta fin dal primo giorno**. Il verbale di pronto soccorso o il certificato del medico curante, redatto in pertinente continuità temporale con l'incidente, è spesso il documento più importante di tutta la pratica.

Per le lesioni lievi la legge richiede che il danno permanente sia riscontrabile con un **accertamento clinico strumentale obiettivo**. Non significa che serva per forza una risonanza: la giurisprudenza ha chiarito che conta un accertamento medico-legale rigoroso, che può basarsi anche sull'esame clinico. Significa però che un disturbo solo riferito, e mai documentato, difficilmente viene riconosciuto.

### Il danno biologico

Il danno biologico è la lesione, temporanea o permanente, dell'integrità psicofisica della persona, suscettibile di accertamento medico-legale, che incide sulle attività quotidiane e sulla vita di relazione, **indipendentemente dalle conseguenze sul reddito**. Non riguarda solo il dolore: comprende limitazioni nei movimenti, fastidi persistenti e ripercussioni sulle normali attività quotidiane. La sofferenza interiore legata alla lesione, il cosiddetto danno morale, viene considerata a parte al momento della liquidazione.

Si distingue in temporaneo, cioè il periodo di malattia e di cure, e permanente, cioè quello che resta dopo la stabilizzazione clinica, quando i postumi non sono più suscettibili di ulteriori miglioramenti.

### Cosa sono i "punti di invalidità"

Il danno permanente si esprime in una percentuale, i cosiddetti punti di invalidità. **Non dipendono solo dalla diagnosi o da una radiografia**. In RC auto e nella responsabilità sanitaria si usano tabelle stabilite per legge: una per le lesioni lievi, da 1 a 9 punti, e dal 2025 una tabella unica nazionale per quelle da 10 a 100 punti.

Il medico legale considera la documentazione sanitaria, le cure ricevute, il decorso della lesione e le limitazioni realmente riscontrabili alla visita. Per questo due persone con la stessa diagnosi possono avere valutazioni diverse.

Attenzione a un equivoco frequente: la stessa lesione può valere percentuali diverse a seconda dell'ambito. Un risarcimento per responsabilità civile, una polizza infortuni e una pratica INAIL usano criteri e tabelle differenti, e **i numeri non sono confrontabili tra loro**.

### Le polizze infortuni e malattia

**Molte persone sono assicurate senza saperlo**: oltre alle polizze stipulate direttamente, esistono coperture legate al contratto di lavoro, al mutuo, al conto in banca, alla carta di credito o a un'associazione sportiva.

Ogni polizza è un contratto con regole proprie: cosa intende per infortunio, tabelle di invalidità, franchigie, esclusioni e tempi per denunciare l'evento. Se il contratto non dice diversamente, **la denuncia va fatta entro tre giorni**; il diritto all'indennizzo, di regola, si prescrive in due anni. La compagnia di solito chiede la documentazione e fissa una visita con un suo medico fiduciario, poi formula una proposta. Se la valutazione non è condivisa dall'assicurato, di norma le polizze prevedono un **collegio medico** che decide sulle divergenze: è un passaggio da preparare bene, con un medico legale di propria fiducia.

Il momento giusto per un parere è **prima di firmare la quietanza, o meglio ancora prima della visita**: una volta firmata a saldo, nella maggior parte dei casi la pratica si chiude.

### Quando un trattamento sanitario solleva dubbi

Un esito inatteso, un aggravamento, un dubbio sul percorso diagnostico o terapeutico: in questi casi una valutazione medico-legale indipendente aiuta a ricostruire i fatti in modo oggettivo, prima di prendere qualsiasi decisione.

Non è un'accusa a nessuno. Un esito sfavorevole **non significa di per sé che ci sia stato un errore**. È un modo per capire, con documenti alla mano, se ci sono elementi che meritano un approfondimento. Il primo passo pratico è richiedere la **copia completa della cartella clinica**.

@evidenza Un esito sfavorevole non significa di per sé che ci sia stato un errore.

Se si decide di procedere, la legge sulla responsabilità sanitaria (Legge 24/2017, detta Gelli-Bianco) prevede, prima di una causa, un **tentativo obbligatorio di conciliazione**, spesso con una consulenza tecnica preventiva in cui la valutazione medico-legale è centrale.

### Perché muoversi presto

In tutti questi casi vale la stessa regola: **prima ci si muove, più la valutazione è completa**. Ci sono anche **termini di prescrizione** da rispettare, diversi da caso a caso: di regola due anni per il risarcimento da incidente stradale e per i diritti nascenti da una polizza; nella responsabilità sanitaria dieci anni verso la struttura e cinque verso il medico che vi opera. Per i tempi del proprio caso è bene sentire anche un avvocato. Conviene conservare referti, esami, certificati e fatture delle cure.

Un consiglio semplice in più: **tenere un diario dei disturbi**, annotando con la data il dolore, le attività che non si riescono a fare, le cure e i disturbi nuovi. A distanza di mesi la memoria è imprecisa; un diario aiuta a ricostruire il decorso.

### Il Dott. Maico Battistello

Il Dott. Maico Battistello è medico chirurgo specialista in medicina legale. È anche osteopata e ozonoterapeuta: tratta ogni giorno pazienti con dolori muscolari e articolari, e porta questa esperienza clinica anche nella valutazione dei postumi.

Riceve su appuntamento a Marostica, Schio, Malo e Padova. A Padova le consulenze medico-legali si svolgono alla Clinica Medicina Amica, in Via Boccaccio 104/C.

**[Prenota una consulenza medico-legale](/contatti)**

---

Le informazioni di questo articolo hanno carattere divulgativo e non sostituiscono la valutazione del singolo caso. Aggiornato a novembre 2026.`,
  },
  {
    slug: "ozonoterapia-approccio-osteopatico",
    titolo: "Ozonoterapia con approccio osteopatico",
    descrizione:
      "Ozonoterapia con approccio osteopatico: perché il dolore è spesso l'ultimo anello di una catena e come ossigeno-ozonoterapia e osteopatia, nella stessa seduta, trattano sia il dolore sia la catena che lo produce.",
    immagine: "/images/blog-ozonoterapia-approccio-osteopatico-copertina.jpg",
    categoria: "Ozonoterapia",
    data: "2026-11-04",
    bibliografia: [
      "Wainner RS, Whitman JM, Cleland JA, Flynn TW. Regional interdependence: a musculoskeletal examination model whose time has come. J Orthop Sports Phys Ther. 2007;37(11):658-660.",
      "Sueki DG, Cleland JA, Wainner RS. A regional interdependence model of musculoskeletal dysfunction: research, mechanisms, and clinical implications. J Man Manip Ther. 2013;21(2):90-102.",
      "Donnelly JM, Fernández-de-las-Peñas C, Finnegan M, Freeman JL. Travell, Simons & Simons' Myofascial Pain and Dysfunction: The Trigger Point Manual. 3rd ed. Wolters Kluwer; 2019.",
      "Magalhaes FN, Dotta L, Sasse A, Teixeira MJ, Fonoff ET. Ozone therapy as a treatment for low back pain secondary to herniated disc: a systematic review and meta-analysis of randomized controlled trials. Pain Physician. 2012;15(2):E115-E129.",
      "Paoloni M, et al. Intramuscular oxygen-ozone therapy in the treatment of acute back pain with lumbar disc herniation: a multicenter, randomized, double-blind, clinical trial of active and simulated lumbar paravertebral injection. Spine. 2009;34(13):1337-1344.",
      "Franke H, Franke JD, Fryer G. Osteopathic manipulative treatment for nonspecific low back pain: a systematic review and meta-analysis. BMC Musculoskelet Disord. 2014;15:286.",
      "Raeissadat SA, Tabibian E, Rayegani SM, Rahimi-Dehgolan S, Babaei-Ghazani A. An investigation into the efficacy of intra-articular ozone (O2-O3) injection in patients with knee osteoarthritis: a systematic review and meta-analysis. J Pain Res. 2018;11:2537-2550.",
      "Raeissadat SA, et al. Comparison of ozone and lidocaine injection efficacy vs dry needling in myofascial pain syndrome patients. J Pain Res. 2018;11:1273-1279.",
      "Sagai M, Bocci V. Mechanisms of action involved in ozone therapy: is healing induced via a mild oxidative stress? Med Gas Res. 2011;1:29.",
    ],
    contenuto: `**Il punto in cui senti dolore non sempre coincide con il punto in cui il problema è nato.**

### Il dolore è spesso l'ultimo anello di una catena

Un ginocchio che fa male, una schiena che si blocca, un collo rigido possono essere l'ultimo anello di una catena di tensioni partita altrove, anche mesi prima.

Per questo nel mio studio unisco due competenze: l'ossigeno-ozonoterapia e l'osteopatia. L'obiettivo è trattare sia il dolore per cui mi chiami, sia il percorso che lo ha prodotto.

### Come nasce una catena disfunzionale

Il corpo funziona come un sistema collegato. Muscoli, legamenti e fasce (le membrane che avvolgono muscoli e organi) trasmettono le tensioni da una regione all'altra [3].

Quando una zona perde la sua normale mobilità, si crea quella che in osteopatia chiamiamo **disfunzione**. Il corpo non resta fermo: si adatta. Modifica la postura, sposta i carichi, chiede ad altre articolazioni di lavorare di più. Questo compenso può scendere dall'alto verso il basso o risalire dal basso verso l'alto.

Per un po' il compenso funziona e non dà sintomi. Poi, a valle, una struttura sovraccaricata cede e compare il dolore. È a quel punto che il paziente chiede aiuto.

L'idea che una regione del corpo influenzi le altre non appartiene solo all'osteopatia. In ambito riabilitativo è descritta come **interdipendenza regionale** [1, 2].

### Due modi di usare l'ozono

L'ossigeno-ozonoterapia infiltrativa è una tecnica medica consolidata per il dolore muscolo-scheletrico. Esistono due modi di impiegarla.

| | Ozonoterapia classica | Con approccio osteopatico |
|---|---|---|
| Dove si infiltra | Nella sede del dolore | Nella sede del dolore e lungo la catena disfunzionale che lo ha prodotto |
| Valutazione | Clinica della zona dolente | Clinica e osteopatica di tutto il corpo |
| Dopo l'ozono | Fine della seduta | Manovre osteopatiche e riequilibrio posturale |

Sono due approcci diversi per ampiezza, non per qualità. Quello che descrivo qui è l'approccio esteso alla catena.

### Il metodo in tre fasi

**1. Diagnosi della catena.** Prima di trattare, valuto il paziente nel suo insieme. Con l'esame clinico e osteopatico individuo i punti di scompenso e ricostruisco la catena che porta fino al dolore.

**2. Ozono a ritroso.** Infiltro con miscela di ossigeno-ozono la sede dolorosa e le aree di tensione muscolare, legamentosa o fasciale che mantengono le disfunzioni lungo la catena. Il trattamento risale dal dolore verso la sua origine.

**3. Manipolazione e riequilibrio.** Subito dopo, con i tessuti meno infiammati, meno contratti e meno dolenti, eseguo le manovre osteopatiche per ripristinare la mobilità dei distretti coinvolti. Chiudo con un riequilibrio posturale complessivo.

L'ordine conta. L'ozono riduce tensione, infiammazione e dolore; la manipolazione lavora su tessuti più disponibili; il riequilibrio aiuta a consolidare il risultato.

### Un esempio: dal collo al ginocchio

Un paziente arriva per un dolore al ginocchio comparso da poche settimane, senza traumi.

La valutazione racconta una storia più lunga. Una disfunzione cervicale ha alterato la postura del tratto dorsale e lombare. Per evitare il dolore il corpo ha adottato un atteggiamento antalgico di compenso, che ha spostato i carichi sugli arti inferiori. Il ginocchio, sovraccaricato, ha reso dolorosa un'artrosi iniziale fino ad allora silente.

Trattare solo il ginocchio può dare sollievo, ma la catena che lo sovraccarica resta attiva. Per questo procedo così:

• infiltrazione intra-articolare di ozono nel ginocchio;
• infiltrazioni paravertebrali e miofasciali nel tratto lombare e dorso-cervicale;
• manovre osteopatiche di sblocco su tutti i distretti coinvolti;
• riequilibrio posturale finale.

Non sono due trattamenti uno dopo l'altro, ma un unico lavoro integrato: l'ozono viene portato anche sui blocchi osteopatici lungo la catena, e quei blocchi vengono manipolati subito dopo. Ecco la sequenza di una seduta.

@foto /images/blog-sequenza-1-ozono-ginocchio.jpg | Ozono nel ginocchio, la sede del dolore
@foto /images/blog-sequenza-2-ozono-schiena.jpg | Ozono sulle tensioni della schiena
@foto /images/blog-sequenza-3-manipolazione-schiena.jpg | Manipolazione osteopatica della schiena
@foto /images/blog-sequenza-4-ozono-cervicale.jpg | Ozono nel tratto cervicale
@foto /images/blog-sequenza-5-manipolazione-cervicale.jpg | Sblocco osteopatico della cervicale

Il numero di sedute dipende dal singolo caso e lo concordiamo dopo la prima valutazione.

### Perché ha senso: biologia e ricerca

**Cosa fa l'ozono.** A basse concentrazioni l'ozono induce nei tessuti un lieve stress ossidativo controllato. L'organismo risponde attivando le proprie difese antiossidanti e riducendo i mediatori dell'infiammazione [9]. Nel muscolo contratto questo si traduce in meno dolore e meno tensione.

**Perché poi la manipolazione.** Un tessuto meno dolente e meno contratto oppone meno resistenza. Le manovre osteopatiche possono così ripristinare la mobilità con più facilità. Ridurre la tensione lungo la catena, spesso, è già sufficiente ad attenuare la disfunzione; la manipolazione e il riequilibrio aiutano a completare il lavoro.

**Cosa dice la ricerca.** Le singole tecniche sono state studiate:

• l'ozono infiltrativo ha mostrato efficacia nel mal di schiena da ernia discale [4, 5], nel dolore miofasciale [8] e nell'artrosi di ginocchio [7];
• il trattamento osteopatico ha mostrato benefici nel mal di schiena aspecifico [6];
• il modello dell'interdipendenza regionale descrive come una regione influenzi le altre [1, 2].

Va detto con chiarezza: la sequenza combinata ozono più osteopatia, applicata a tutta la catena, non è ancora stata studiata in trial dedicati. Si basa sul razionale biologico e sull'esperienza clinica. È un approccio coerente, non una promessa di guarigione.

### A chi può essere utile

L'approccio è pensato per chi ha un dolore muscolo-scheletrico che ritorna, che si sposta o che non risponde ai trattamenti locali: cervicalgia, dorsalgia, lombalgia, dolore all'anca, al ginocchio o alla spalla con una componente posturale.

### Il primo passo è la valutazione

Se convivi con un dolore che torna o che i trattamenti locali non hanno risolto, il primo passo è capire da dove nasce. Nella prima visita ricostruiamo insieme la catena disfunzionale e valutiamo se questo approccio fa per te.

[Prenota una visita di valutazione](/contatti).

I numeri tra parentesi quadre rimandano ai riferimenti bibliografici qui sotto.`,
  },
  {
    slug: "lombosciatalgia-dolore-schiena-gamba",
    titolo: "Lombosciatalgia: sintomi, quanto dura e cosa fare quando il dolore scende lungo la gamba",
    descrizione:
      "Dolore che dalla schiena scende al gluteo e lungo la gamba: sintomi della lombosciatalgia, quanto dura, tempi di recupero, quando preoccuparsi, quando serve la risonanza e come ozonoterapia e osteopatia possono inserirsi nel percorso.",
    immagine: "/images/blog-lombosciatalgia.jpg",
    categoria: "Osteopatia",
    data: "2026-10-28",
    bibliografia: [
      "National Institute for Health and Care Excellence (NICE). Low back pain and sciatica in over 16s: assessment and management. NICE guideline NG59, 2016 (aggiornata 2020).",
      "Koes BW, van Tulder MW, Peul WC. Diagnosis and treatment of sciatica. BMJ. 2007;334(7607):1313-1317.",
      "Ropper AH, Zafonte RD. Sciatica. New England Journal of Medicine. 2015;372(13):1240-1248.",
      "Magalhaes FN, Dotta L, Sasse A, Teixeira MJ, Fonoff ET. Ozone therapy as a treatment for low back pain secondary to herniated disc: a systematic review and meta-analysis of randomized controlled trials. Pain Physician. 2012;15(2):E115-E129.",
      "Steppan J, Meaders T, Muto M, Murphy KJ. A metaanalysis of the effectiveness and safety of ozone treatments for herniated lumbar discs. Journal of Vascular and Interventional Radiology. 2010;21(4):534-548.",
      "Paoloni M, et al. Intramuscular oxygen-ozone therapy in the treatment of acute back pain with lumbar disc herniation: a multicenter, randomized, double-blind, clinical trial of active and simulated lumbar paravertebral injection. Spine. 2009;34(13):1337-1344.",
      "Franke H, Franke JD, Fryer G. Osteopathic manipulative treatment for nonspecific low back pain: a systematic review and meta-analysis. BMC Musculoskeletal Disorders. 2014;15:286.",
    ],
    contenuto: `**Il dolore parte dalla schiena. Poi scende: il gluteo, la coscia, a volte fino al polpaccio o al piede.**

È una delle ragioni più frequenti per cui le persone chiamano lo studio. E quasi sempre arrivano con le stesse domande: è un'ernia? Devo preoccuparmi? Serve una risonanza? Che cosa posso fare?

Proviamo a rispondere, con ordine.

### Che cos'è la lombosciatalgia?

È un dolore che nasce nella zona lombare, la parte bassa della schiena, e si irradia lungo la gamba, seguendo il percorso del nervo sciatico.

La differenza con la semplice lombalgia è proprio questa: nella lombalgia il dolore resta nella schiena; nella lombosciatalgia scende lungo l'arto inferiore. Spesso è accompagnato da formicolio, ridotta sensibilità al tatto, bruciore o una sensazione di "scossa" lungo la gamba.

Il dolore alla gamba, a volte, è più forte di quello alla schiena.

### Quali sono i sintomi?

I sintomi della lombosciatalgia possono variare molto da persona a persona. I più frequenti sono:

• dolore nella parte bassa della schiena che scende al gluteo e lungo la parte posteriore o laterale della coscia
• dolore che arriva al polpaccio, alla caviglia o al piede
• formicolio, intorpidimento o sensazione di "scossa" lungo la gamba
• bruciore o ridotta sensibilità in una zona della gamba o del piede
• dolore che peggiora stando seduti a lungo, tossendo, starnutendo o piegandosi in avanti
• rigidità al risveglio e difficoltà a trovare una posizione comoda

Di solito i sintomi interessano una sola gamba, la sinistra o la destra, a seconda del lato in cui la radice nervosa è irritata. Più raramente coinvolgono entrambe le gambe: in questo caso è bene farsi valutare con attenzione.

### Perché il dolore scende lungo la gamba? È un'ernia?

Il dolore scende lungo la gamba quando una radice nervosa, nel punto in cui esce dalla colonna, viene irritata o compressa da un'ernia o una protrusione del disco intervertebrale, ma non è l'unica causa: possono contribuire anche il restringimento del canale vertebrale, l'artrosi delle vertebre o, a volte, tensioni muscolari importanti nella zona del gluteo.

C'è poi un aspetto che sorprende molti: un'ernia vista in risonanza non spiega sempre, da sola, il dolore. Molte persone hanno protrusioni o piccole ernie senza alcun sintomo.

Per questo vale anche qui un principio semplice: **stesso sintomo non significa stessa causa.** Il dolore va letto nella storia di quella persona, non solo nel referto.

### Quando devo preoccuparmi?

Nella maggior parte dei casi la lombosciatalgia tende a migliorare nell'arco di alcune settimane. Esistono però alcuni segnali che richiedono una visita **urgente**, senza aspettare:

• perdita di forza a una gamba o al piede, che peggiora (per esempio il piede che "cade" camminando)
• formicolio o perdita di sensibilità nella zona genitale o tra le gambe
• difficoltà a urinare, oppure perdita del controllo di urine o feci
• dolore che compare insieme a febbre, dopo una caduta o un trauma importante
• dolore in persone con una storia di tumore, o accompagnato da un calo di peso senza motivo

In questi casi è necessario rivolgersi subito al medico o al pronto soccorso.

### Quanto dura la lombosciatalgia? I tempi di recupero

Non esiste una durata uguale per tutti: i tempi di recupero dipendono dalla causa, dall'intensità dell'irritazione del nervo, dall'età, dal lavoro e dallo stile di vita di ciascuno.

In molti casi la fase acuta migliora nell'arco di alcune settimane, spesso entro quattro-sei. Il dolore alla schiena tende a calmarsi per primo; formicolio e sensibilità alterata lungo la gamba possono invece richiedere più tempo.

Quando il dolore dura oltre i tre mesi si parla di lombosciatalgia cronica. Altre volte il problema sembra risolto ma torna, a distanza di mesi, ogni volta che si riaccende la stessa causa.

Per questo, più che chiedersi solo "quanto dura", conviene chiedersi **perché è comparsa**: intervenire sia sull'infiammazione sia sui fattori che la mantengono aiuta a ridurre i tempi e il rischio che il dolore ritorni.

### Serve la risonanza?

Non sempre, e non subito. Le linee guida internazionali indicano la risonanza magnetica quando sono presenti segnali di allarme, quando i sintomi non migliorano nel tempo o quando si sta valutando un intervento.

Il primo passo è la visita: il medico raccoglie la storia del dolore, verifica forza, sensibilità e riflessi della gamba, e valuta come la persona si muove. È da qui che si decide se e quali esami servono.

E quando gli esami ci sono già, vanno letti insieme a quello che la persona racconta e a quello che emerge dalla visita.

### Ozonoterapia e osteopatia possono aiutare?

Nella lombosciatalgia convivono spesso due aspetti: una componente infiammatoria, che alimenta il dolore, e una componente meccanica, fatta di tensioni, rigidità e compensi nel modo di muoversi.

L'**ossigeno-ozonoterapia**, ad esempio con infiltrazioni paravertebrali, può intervenire sulla componente infiammatoria e dolorosa. Il suo utilizzo nel dolore lombare con ernia del disco è stato studiato in diverse ricerche cliniche e revisioni scientifiche.

L'**osteopatia** lavora sulle tensioni e sui fattori biomeccanici che possono contribuire a mantenere il problema nel tempo, come le rigidità del bacino, delle anche o della colonna.

Nell'approccio del Dott. Maico Battistello le due discipline sono differenti e sinergiche: non l'una o l'altra, ma due metodiche che si completano all'interno della stessa seduta terapeutica. Numero di sedute e modalità vengono definiti dopo la valutazione, in base al quadro clinico di ciascuno.

Approfondisci: [Ozonoterapia + Osteopatia](/ozonoterapia-osteopatia)

### Che cosa posso fare io nel frattempo?

Il riposo assoluto a letto, per giorni, oggi non è più consigliato: le linee guida suggeriscono di restare attivi, per quanto il dolore lo permette.

Camminare un po' alla volta, alternare le posizioni ed evitare di restare seduti troppo a lungo aiuta più dell'immobilità. Anche ascoltare il proprio corpo è importante: il movimento non deve peggiorare in modo netto il dolore alla gamba.

E se il dolore non passa, o continua a tornare, non conviene abituarsi: è il momento di capirne l'origine. Puoi leggere anche il nostro articolo sulla [lombalgia e l'approccio integrato](/blog/lombalgia-approccio-integrato-osteopatia-ozonoterapia).

### Il primo passo

La lombosciatalgia non è uguale per tutti. Lo stesso dolore lungo la gamba può avere origini diverse, e per questo il percorso giusto parte sempre da una valutazione completa della persona.

Il Dott. Maico Battistello riceve a Marostica, Padova, Schio e Malo. [Prenota una visita](/contatti).`,
  },
  {
    slug: "lombalgia-approccio-integrato-osteopatia-ozonoterapia",
    titolo: "Il paziente non è un protocollo",
    descrizione:
      "Lombalgia, cambio di stagione e approccio integrato: perché il mal di schiena non si affronta allo stesso modo in ogni persona.",
    immagine: "/images/Esame fisioterapico della schiena blog.png",
    categoria: "Osteopatia",
    data: "2026-10-05",
    contenuto: `**Lombalgia, cambio di stagione e approccio integrato: perché il mal di schiena non si affronta allo stesso modo in ogni persona**

Arriva l’autunno. E la schiena si fa sentire.

C’è chi lo nota ogni anno: con il cambio di stagione il mal di schiena sembra tornare, oppure un fastidio rimasto silenzioso per mesi ricompare proprio adesso.

Lo stesso può accadere alla cervicale, alle spalle, alle ginocchia o ad altre articolazioni.

È un’osservazione frequente anche nella pratica clinica. Ma attribuire tutto semplicemente al freddo, all’umidità o alla pressione atmosferica sarebbe troppo facile.

La ricerca scientifica, infatti, non dimostra un rapporto diretto e costante tra i comuni cambiamenti meteorologici e l’insorgenza della lombalgia.

Alcuni studi hanno però osservato una stagionalità delle consultazioni per mal di schiena. A cambiare, insieme alle stagioni, possono essere soprattutto i nostri ritmi, il movimento, le attività, il tempo trascorso seduti, i carichi di lavoro e le abitudini quotidiane.

Il cambio di stagione può quindi essere il momento in cui un equilibrio fino ad allora ben compensato comincia nuovamente a manifestare i propri limiti.

Ma la domanda utile non è soltanto:

«Perché proprio adesso?»

La domanda più importante è:

«Che cosa sta succedendo realmente a questa persona?»

Perché dietro una parola apparentemente semplice come lombalgia possono esserci situazioni molto diverse.

### Lombalgia: una parola, molte storie diverse

Con il termine lombalgia si indica il dolore localizzato nella parte inferiore della schiena.

È uno dei disturbi muscoloscheletrici più comuni e rappresenta una delle principali cause di limitazione funzionale nella popolazione adulta.

Eppure, nella grande maggioranza dei casi, non è possibile attribuire con certezza tutto il dolore a una singola struttura anatomica. Per questo si parla molto spesso di lombalgia non specifica.

Questo spiega perché due persone possano dire entrambe:

«Ho mal di schiena»

e avere, in realtà, quadri molto differenti.

Un dolore può essere comparso ieri oppure essere presente da mesi. Può rimanere localizzato oppure irradiarsi verso il gluteo o l’arto inferiore. Può manifestarsi dopo uno sforzo, dopo molte ore trascorse seduti, durante alcuni movimenti oppure senza un evento preciso che la persona riesca a ricordare.

Ma soprattutto, il punto nel quale viene percepito il dolore non coincide necessariamente con l’unico distretto coinvolto nel problema.

**Stesso sintomo non significa stessa causa.**

Per questo ogni trattamento deve essere costruito sulla persona.

### E allora il cambio di stagione che cosa c’entra?

Molte persone associano spontaneamente il peggioramento dei dolori muscoloscheletrici al cambio del tempo.

È una percezione reale per chi la vive, ma il legame scientifico è più complesso di quanto suggerisca il luogo comune:

«Fa freddo, quindi mi fa male la schiena.»

Le revisioni disponibili non mostrano infatti che temperatura, umidità, pioggia o pressione atmosferica siano, da sole, cause affidabili di nuovi episodi di lombalgia.

La stagionalità può però coincidere con cambiamenti molto concreti: si modificano le ore di luce, le attività all’aperto, il livello di movimento, il tempo trascorso seduti, i carichi di lavoro e le routine quotidiane.

Un sistema muscoloscheletrico che nei mesi precedenti riusciva a compensare può quindi manifestare nuovamente rigidità, dolore o limitazioni funzionali.

Anche il dolore, a sua volta, può modificare il modo in cui ci muoviamo.

Quando una persona ha mal di schiena tende spesso, anche inconsapevolmente, a cambiare il modo di camminare, di stare seduta, di ruotare il tronco o di distribuire i carichi.

Possono così comparire compensi e rigidità in distretti differenti.

In altre parole: il periodo dell’anno può coincidere con una riacutizzazione, ma non basta guardare il termometro per spiegare il dolore.

### Prima del trattamento viene la valutazione

Quando una lombalgia compare o ritorna, il primo passaggio non dovrebbe essere scegliere automaticamente una tecnica.

Occorre prima comprendere il problema.

Come è iniziato il dolore?

Da quanto tempo è presente?

Che cosa lo modifica?

È localizzato oppure irradiato?

Ci sono formicolii, alterazioni della sensibilità o perdita di forza?

Quale attività lavorativa e sportiva svolge la persona?

Quali episodi ha avuto in precedenza?

La valutazione serve anche a riconoscere quelle situazioni nelle quali il dolore lombare richiede ulteriori approfondimenti o un percorso differente.

Nel mio approccio c’è però un ulteriore elemento fondamentale:

non considero soltanto la regione nella quale il paziente avverte dolore.

Una lombalgia può associarsi a rigidità o alterazioni funzionali del bacino, del tratto dorsale, della regione cervicale e, in alcuni casi, del cingolo scapolare.

Analogamente, un dolore al ginocchio non viene necessariamente considerato come un problema isolato dal resto dell’arto inferiore, dal bacino o dalla colonna.

Un problema alla spalla può richiedere di valutare anche cervicale, tratto dorsale, scapola e spalla controlaterale.

Questo non significa trattare indiscriminatamente tutto il corpo.

Significa individuare quali distretti siano realmente coinvolti in quella persona.

**Il punto non è applicare un protocollo alla lombalgia.**

**È costruire un percorso per quella persona.**

### Osteopatia e ossigeno-ozonoterapia: due competenze integrate, un unico trattamento

Nel mio approccio alla lombalgia, osteopatia e ossigeno-ozonoterapia non rappresentano due strade separate o due trattamenti da mettere in concorrenza.

**Fanno parte dello stesso trattamento.**

Il valore dell’integrazione non consiste semplicemente nel disporre di due tecniche diverse, ma nel poter valutare lo stesso problema contemporaneamente dal punto di vista doloroso-infiammatorio e da quello funzionale, biomeccanico e posturale.

L’ossigeno-ozonoterapia viene utilizzata, quando indicata, per intervenire prevalentemente sulla componente dolorosa e infiammatoria.

L’osteopatia consente contemporaneamente di valutare e trattare gli aspetti funzionali e biomeccanici associati: mobilità articolare, tensioni muscolari, compensi, adattamenti posturali e relazioni tra distretti differenti.

I due approcci non vengono quindi semplicemente affiancati.

Vengono integrati all’interno dello stesso ragionamento clinico.

Il dolore può infatti essere accompagnato da un’alterazione funzionale già presente prima della comparsa dei sintomi, può essere favorito da essa oppure può generarla successivamente attraverso posture e movimenti antalgici.

In molti pazienti questi aspetti finiscono per sovrapporsi.

### Due strumenti. Un solo ragionamento clinico.

Il trattamento viene quindi costruito valutando contemporaneamente:

- la componente dolorosa e infiammatoria;
- la mobilità dei distretti coinvolti;
- i compensi muscolari;
- gli adattamenti posturali;
- le eventuali relazioni funzionali con altre regioni corporee.

Non tratto soltanto il punto in cui compare il dolore: valuto il problema nel suo insieme e integro, nello stesso trattamento, le possibilità dell’osteopatia e dell’ossigeno-ozonoterapia.

L’obiettivo non è semplicemente ridurre il dolore nel punto in cui viene percepito.

È comprendere perché quel distretto stia soffrendo e quali elementi possano contribuire al mantenimento del problema.

**Non due trattamenti eseguiti uno accanto all’altro, ma due competenze che convergono nello stesso ragionamento clinico e nello stesso progetto terapeutico.**

### Un trattamento locale quando serve. Un approccio globale sempre.

In alcuni pazienti il trattamento sarà prevalentemente concentrato sulla regione lombare.

In altri, la valutazione può evidenziare la necessità di intervenire anche su distretti differenti.

Una lombalgia può, per esempio, inserirsi in un quadro nel quale siano presenti rigidità cervicale, alterazioni del tratto dorsale, tensioni del cingolo scapolare o compensi del bacino.

In questi casi il trattamento viene organizzato in maniera più ampia, integrando le modalità di ossigeno-ozonoterapia ritenute appropriate con il trattamento osteopatico e manipolativo.

Quando indicato, anche l’approccio cranio-sacrale può entrare nel percorso osteopatico complessivo.

La stessa logica viene applicata agli altri distretti.

Un ginocchio doloroso non viene necessariamente considerato come un’articolazione isolata.

Una spalla dolorosa non viene valutata separatamente dalla cervicale, dalla scapola, dal tratto dorsale e dal funzionamento dell’arto superiore nel suo insieme.

Il dolore indica dove il paziente sente il problema.

La valutazione deve stabilire dove sia realmente necessario intervenire.

### Ossigeno-ozonoterapia: non esiste una sola modalità

Parlare genericamente di “ozonoterapia” può far pensare a un’unica procedura.

In realtà esistono differenti modalità di utilizzo dell’ossigeno-ozono e la loro scelta deve essere contestualizzata nel quadro clinico.

Nella lombalgia il trattamento può essere mirato prevalentemente alla regione lombare oppure, quando la valutazione evidenzia altre componenti significative, inserirsi in un trattamento più esteso dell’apparato muscoloscheletrico.

Questo è un punto per me particolarmente importante.

Non utilizzo l’ossigeno-ozonoterapia come una procedura standard da applicare automaticamente nel punto in cui il paziente riferisce dolore.

La inserisco all’interno di una valutazione globale della persona.

È la stessa logica che guida il trattamento osteopatico.

Per questo le due competenze vengono utilizzate insieme e non come due percorsi indipendenti.

Nell’ambito della patologia discale lombare, l’utilizzo dell’ozono è stato studiato in numerosi lavori scientifici, con risultati favorevoli in alcuni quadri e con differenze tra tecniche, indicazioni e qualità degli studi disponibili.

Anche in questo caso, però, prima della tecnica viene la valutazione del paziente.

### «Quante sedute serviranno?»

È una domanda comprensibile.

Ma dare la stessa risposta a tutti significherebbe contraddire proprio il principio su cui si basa il trattamento.

Numero, frequenza e progressione delle sedute dipendono dal quadro iniziale e dalla sua evoluzione.

Il percorso deve poter essere rivalutato, modificato e adattato alla risposta individuale.

Anche l’estensione del trattamento può cambiare nel tempo.

In alcune fasi può essere necessario concentrarsi maggiormente sulla componente dolorosa e infiammatoria.

In altre assume maggiore importanza il lavoro sugli aspetti funzionali e sui compensi.

Spesso le due componenti vengono affrontate contemporaneamente.

### Quando il mal di schiena merita una valutazione

Molti episodi di lombalgia migliorano nel tempo.

Un dolore importante o persistente, un cambiamento significativo rispetto agli episodi abituali, la presenza di sintomi neurologici o altre manifestazioni insolite richiedono però una valutazione clinica.

Lo stesso vale quando gli episodi continuano a ripresentarsi e il mal di schiena comincia a interferire con movimento, attività quotidiane, lavoro o sonno.

In questi casi l’obiettivo non è soltanto spegnere l’episodio del momento, ma comprenderne meglio le caratteristiche e impostare una gestione appropriata.

### Il paziente non è un protocollo.

La lombalgia è una parola.

Dietro quella parola, però, ci sono persone diverse, storie diverse e sistemi muscoloscheletrici che si adattano e compensano in maniera differente.

Per questo il trattamento non dovrebbe partire da una tecnica prestabilita, ma dalla valutazione della persona.

Nel mio approccio, osteopatia e ossigeno-ozonoterapia vengono integrate all’interno dello stesso trattamento, modulandone modalità e progressione sulla base del quadro clinico e della risposta individuale.

**Un trattamento locale quando serve.**

**Un approccio globale sempre.**

Perché l’obiettivo non è trattare semplicemente “una lombalgia”.

È capire quella lombalgia, in quella persona, in quel momento.

**IL MAL DI SCHIENA CONTINUA A TORNARE?**

Una valutazione clinica permette di inquadrare le caratteristiche del dolore, individuare eventuali elementi che richiedano approfondimento e definire un percorso terapeutico integrato e personalizzato.

**Dott. Maico Battistello**

Medico Chirurgo · Osteopata · Ossigeno-Ozonoterapia

Marostica · Malo · Schio · Padova

---

Leggi anche: [Lombosciatalgia: quando il mal di schiena scende lungo la gamba](/blog/lombosciatalgia-dolore-schiena-gamba)`,
  },
  {
    slug: "infiammazione-cronica-basso-grado",
    titolo: "Infiammazione Cronica di Basso Grado: Cos'è e Perché Causa Dolori Articolari Persistenti",
    descrizione:
      "Cos'è l'infiammazione cronica di basso grado, perché mantiene dolori articolari persistenti e come affrontarla con un approccio integrato e personalizzato.",
    immagine: "/images/infiammazione-cronica-maico.png",
    immagineIntera: true,
    categoria: "Ozonoterapia",
    data: "2026-07-19",
    bibliografia: bibliografiaOzono,
    contenuto: `L'infiammazione cronica di basso grado (Systemic Chronic Inflammation - SCI) rappresenta uno dei principali motori biologici dei disturbi del nostro tempo.

A differenza dell'infiammazione acuta – che è una risposta visibile, protettiva e temporanea a un danno (come una distorsione o un'infezione) – il processo cronico si sviluppa in modo subdolo. Rimane al di sotto della soglia del dolore evidente per anni, agendo nell'ombra.

Oggi la letteratura scientifica internazionale riconosce questo stato infiammatorio come uno dei principali fattori coinvolti nello sviluppo e nel mantenimento di numerose patologie multifattoriali:

- **Patologie osteo-articolari:** degradazione accelerata delle cartilagini, artrosi, rigidità e flogosi sinoviale persistente.

- **Patologie neurodegenerative:** innesco di processi neuroinfiammatori associati al declino cognitivo.

- **Disordini immunologici e autoimmuni:** perdita dell'equilibrio e della tolleranza immunitaria, che porta il corpo ad attaccare se stesso.

- **Oncologia:** numerosi studi stanno approfondendo il ruolo dell'infiammazione cronica nella creazione di un microambiente favorevole allo sviluppo e alla progressione di alcune neoplasie.

Per questa ragione, la medicina moderna non può limitarsi alla temporanea soppressione del sintomo locale. È fondamentale intervenire in modo strategico e multidisciplinare sui meccanismi biologici che mantengono attivo il processo infiammatorio.

"Nel mio lavoro, il trattamento non parte mai da una tecnica precostituita, ma dalla comprensione clinica del problema. Solo integrando l'azione locale sulle articolazioni con un riequilibrio generale dell'organismo possiamo spezzare il circolo vizioso del dolore e della degenerazione dei tessuti."

---

### Le Terapie Mediche in Studio

All'interno del percorso clinico, eseguo e prescrivo direttamente trattamenti mirati basati su solide evidenze scientifiche:

- **Ozonoterapia Infiltrativa e Trattamento Osteopatico:** Una sinergia terapeutica locale. L'ozono agisce riducendo la flogosi e migliorando il microcircolo nell'area colpita dal dolore, mentre la manipolazione osteopatica ripristina la corretta biomeccanica articolare, riduce le tensioni muscolari e favorisce il drenaggio linfatico.

- **Grande Autoemoterapia (GAEI):** Rappresenta l'approccio d'elezione a livello sistemico. Attraverso una miscela controllata di ossigeno e ozono, questo trattamento attiva la risposta antiossidante endogena del corpo, esercita una potente azione anti-infiammatoria globale, ottimizza l'ossigenazione dei tessuti e stimola profondamente i naturali processi rigenerativi.

- **Prescrizione Nutraceutica Personalizzata:** L'utilizzo mirato di molecole naturali standardizzate di altissima qualità, essenziali per supportare i processi biologici di risoluzione dell'infiammazione, al di fuori delle mode commerciali.

---

### L'Approccio Multidisciplinare e lo Stile di Vita

Per consolidare i risultati ottenuti in studio, l'approccio clinico si estende alla collaborazione con professionisti esterni specializzati:

- **Nutrizione Clinica Funzionale:** definizione di piani alimentari su misura, prevalentemente vegetali e a basso impatto glicemico, elaborati in collaborazione con professionisti qualificati.

- **Meditazione e Gestione dello Stress:** Un pilastro cruciale per regolare l'asse neuro-endocrino. Ridurre lo stress favorisce una migliore regolazione della risposta infiammatoria sistemica.

- **Attività Fisica Adattata:** Collaborazione diretta con i personal trainer o gli istruttori di fiducia dei pazienti per impostare schemi di lavoro ad hoc, calibrati per evitare sovraccarichi dannosi.

---

### Conclusioni: Oltre il Semplice Sintomo

L'infiammazione cronica di basso grado rappresenta oggi una delle principali sfide della medicina moderna. Comprenderne il ruolo significa andare oltre la semplice gestione del sintomo e ricercare le cause che contribuiscono a mantenere il dolore e limitare il recupero.

Ogni paziente merita un percorso costruito sulle proprie caratteristiche cliniche. Per questo motivo non applico protocolli identici per tutti, ma integro le diverse competenze e gli strumenti terapeutici più appropriati solo dopo un'attenta valutazione medica.

**Il trattamento non inizia con una tecnica. Inizia con la comprensione del problema.**

Se soffri di dolore persistente, rigidità articolare o disturbi che continuano a ripresentarsi nel tempo, il primo passo è individuare la causa che li alimenta.

---

### Prenota una Visita Specialistica

Se desideri valutare il tuo stato infiammatorio e strutturare un percorso terapeutico personalizzato, il Dott. Maico Battistello riceve su appuntamento presso gli studi di:

- **[Marostica](/ozono-osteo-marostica)**

- **[Malo](/ozono-osteo-malo)**

- **[Schio](/ozono-osteo-schio)**

- **[Padova](/ozono-osteo-padova)**`,
  },
  {
    slug: "malanni-stagionali-ozonoterapia-osteopatia-gaet-paet",
    titolo: "Malanni stagionali: Ozonoterapia, Osteopatia, GAET e PAET",
    descrizione:
      "Con l'autunno aumentano stanchezza, dolori articolari e muscolari, cervicalgie e lombalgie: l'approccio integrato tra ossigeno-ozonoterapia, osteopatia, GAET e PAET.",
    immagine: "/images/gaet.jpg",
    categoria: "Ozonoterapia",
    data: "2025-10-11",
    bibliografia: bibliografiaOzono,
    contenuto: `Con l'arrivo dell'autunno aumentano stanchezza, dolori articolari e muscolari, cervicalgie, lombalgie, sinusiti e cali delle difese. L'ossigeno-ozonoterapia, integrata alla manipolazione osteopatica e alle metodiche sistemiche come GAET e PAET, offre un approccio clinico sinergico in grado di ridurre l'infiammazione, migliorare il bilancio redox, sostenere l'immunità e ristabilire la funzione biomeccanica.

---

### I malanni autunnali: cosa succede all'organismo

Il passaggio alla stagione fredda comporta riduzione dell'esposizione solare, maggiore umidità e oscillazioni termiche. Questi fattori si associano a una diminuzione della vitamina D, a un incremento dello stress ossidativo e a un'iper-reattività neurovegetativa. Il risultato clinico è spesso una somma di disturbi: riacutizzazione di artrosi e tendinopatie, dolore miofasciale diffuso, peggioramento di lombalgie e cervicalgie, frequenti infezioni delle vie aeree superiori e senso di fatica prolungata. Molti quadri possono essere riletti come una condizione di infiammazione cronica di basso grado con alterazioni della microcircolazione, della viscosità ematica e del metabolismo mitocondriale.

---

### Ossigeno-ozonoterapia: meccanismi chiave (azione antinfiammatoria e redox)

L'ozono medicale è una miscela di ossigeno e ozono in concentrazione controllata, somministrata in condizioni di sicurezza e con protocolli standardizzati. A basse dosi terapeutiche agisce come un 'eustress' controllato che innesca risposte adattative: up-regolazione degli enzimi antiossidanti (SOD, catalasi, glutatione-perossidasi), riduzione delle specie reattive dell'ossigeno in eccesso, modulazione delle citochine pro-infiammatorie (es. TNF-α, IL-6) e incremento di quelle anti-infiammatorie. A livello microcircolatorio migliora la deformabilità eritrocitaria, l'ossigenazione tissutale e il rilascio di NO endoteliale, con beneficio su dolore ischemico, edema e rigidità. Questi effetti spiegano perché le infiltrazioni locali risultino utili in artrosi, tendinopatie, sindromi miofasciali e dorsalgie ricorrenti.

---

### Integrazione con l'osteopatia: sinergia biomeccanica-neurovegetativa

Le disfunzioni somatiche (rigidità articolari, restrizioni fasciali, ipertono paravertebrale) mantengono il circolo vizioso dolore-spasmo-ischemia. La manipolazione osteopatica mirata ripristina la mobilità segmentaria, migliora il drenaggio venoso e linfatico, riequilibra il tono del sistema nervoso autonomo e riduce gli input nocicettivi periferici. Quando la manipolazione precede o segue l'infiltrazione di ozono, i tessuti risultano più ricettivi: si riduce la pressione intratissutale, aumenta l'irrorazione e l'effetto antalgico tende a stabilizzarsi. Questa logica 'biochimica + biomeccanica' è particolarmente efficace su lombalgie e cervicalgie da overuse, cefalee miotensive, sindromi miofasciali stagionali, dolori artrosi alle ginocchia e alle articolazioni delle anche. L'associazione di trattamenti infiltrativi di ossigeno-ozono con la manipolazione osteopatica trova inoltre indicazione nei processi degenerativi a carico dei tendini della cuffia dei rotatori, nella coxartrosi e nella gonartrosi. In questi quadri, la sinergia tra l'effetto antinfiammatorio e biostimolante dell'ozono e il riequilibrio biomeccanico osteopatico favorisce la riduzione del dolore, il miglioramento dell'articolarità e il rallentamento della progressione degenerativa articolare.

---

### Grande Autoemoterapia (GAET): effetto sistemico su infiammazione, energia e immunità

La GAET prevede il prelievo di una quantità controllata di sangue venoso che viene miscelato con ossigeno-ozono e reinfuso endovena. L'esposizione controllata all'ozono attiva vie di segnalazione Nrf2-Keap1 con aumento della sintesi di glutatione e normalizzazione del bilancio redox; parallelamente si osserva una tendenza alla riduzione delle citochine pro-infiammatorie e un miglioramento dell'efficienza mitocondriale (maggior disponibilità di ATP e migliore ossigenazione tissutale). Sul piano clinico, ciò si traduce in calo della fatica, maggiore resilienza agli stress stagionali e riduzione delle riacutizzazioni dolorose diffuse.

Numerose evidenze suggeriscono inoltre che la GAET possa contribuire al riequilibrio immunitario nei soggetti affetti da patologie autoimmunitarie. Il suo effetto di modulazione del sistema redox e dell'espressione citochinica aiuta a contenere i processi infiammatori autoindotti e a migliorare la risposta sistemica, offrendo un supporto complementare in quadri come artrite reumatoide, stanchezza cronica e fibromialgia.

Indicazioni tipiche in stagione: astenia prolungata post-infettiva, riacutizzazioni di dolore cronico disfunzionale, recupero lento dopo periodi di stress o infezioni respiratorie ricorrenti, supporto nei pazienti con comorbidità che necessitano di un 'reset' del sistema ossido-riduttivo.

---

### Piccola Autoemoterapia (PAET): modulazione immunitaria 'dolce'

La PAET utilizza piccole quantità di sangue ozonizzato re-iniettate per via intramuscolare. L'obiettivo è uno stimolo immunitario graduale e una regolazione del microambiente citochinico e redox. In ottica stagionale può aiutare i soggetti con infezioni ricorrenti delle vie aeree superiori, convalescenze prolungate e profili di iper-reattività infiammatoria. La PAET è spesso combinata con cicli brevi di GAET per massimizzare l'effetto sistemico mantenendo un'ottima tollerabilità.

---

### Protocollo integrato: infiltrazioni mirate + osteopatia + GAET/PAET

Un percorso integrato tipico in autunno può prevedere: Valutazione clinico-funzionale completa; sedute di osteopatia per liberare i distretti più rigidi (cervico-dorso-lombare, cingoli); infiltrazioni di ossigeno-ozonoterapia su punti trigger, articolazioni o piani paravertebrali; GAET per il riequilibrio sistemico del bilancio redox e dell'assetto citochinico; PAET per rinforzare lo stimolo immunitario. Il numero e la frequenza delle sedute dipendono da età, comorbidità, intensità del dolore e obiettivi funzionali (ritorno al lavoro/sport).

---

### Personalizzazione clinica: sportivi, anziani, pazienti cronici

Sportivi: focus su recupero muscolare e prevenzione delle recidive; infiltrazioni a basso volume su strutture sovraccariche, osteopatia per normalizzare catene miofasciali, migliorando l'elasticità e la funzionalità articolare.

Anziani: priorità a microcircolazione, mobilità articolare e riduzione dell'uso di analgesici; sedute più ravvicinate ma di intensità prudente; PAET come stimolo immunitario tollerabile.

Pazienti cronici: obiettivo riduzione del 'rumore infiammatorio' sistemico; GAET ciclica, infiltrazioni conservative e manipolazione dolce, monitorando marker clinici (dolore, funzione, sonno, tolleranza allo sforzo).

---

### Sicurezza e controindicazioni

Somministrata da personale medico formato, l'ossigeno-ozonoterapia presenta un profilo di sicurezza favorevole. Le reazioni locali (fastidio, tensione, modesto ematoma) sono generalmente transitorie. GAET/PAET richiedono protocolli e materiali certificati e il rispetto di controindicazioni relative (deficit G6PD, ipertiroidismo non controllato, gravidanza, episodi convulsivi non stabilizzati, intolleranze specifiche). La valutazione anamnestica e la scelta del dosaggio sono centrali per mantenere un'elevato rapporto beneficio/rischio.

---

### Conclusioni: perché puntare su un approccio integrato in autunno

Nei mesi autunnali il carico infiammatorio e lo stress ossidativo tendono a crescere, con ricadute su dolore, mobilità e immunità. L'integrazione di ossigeno-ozonoterapia infiltrativa con osteopatia, associata a GAET e PAET quando indicato, permette di agire su più livelli: biochimico, microcircolatorio e biomeccanico. Il risultato è una maggiore resilienza stagionale, una riduzione dei sintomi e un recupero funzionale più stabile. La personalizzazione del protocollo, basata su quadro clinico e obiettivi del paziente, è la chiave per ottenere benefici duraturi con un'elevata tollerabilità.`,
  },
]

export function trovaArticolo(slug: string): Articolo | undefined {
  return articoli.find((a) => a.slug === slug)
}

export function formattaData(data: string): string {
  return new Date(data).toLocaleDateString("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

/* Tempo di lettura stimato (circa 200 parole al minuto) */
export function tempoLettura(articolo: Articolo): number {
  const testo = articolo.contenuto
    .replace(/@foto[^\n]*/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
  const parole = testo.split(/\s+/).filter((p) => /[A-Za-zÀ-ÿ0-9]/.test(p)).length
  return Math.max(1, Math.round(parole / 200))
}

/* Trasforma un titolo di sezione in un'ancora per l'indice */
export function ancora(titolo: string): string {
  return titolo
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

/* Titoli di sezione ("### ...") dell'articolo, per l'indice */
export function sezioni(articolo: Articolo): { titolo: string; id: string }[] {
  return articolo.contenuto
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter((b) => b.startsWith("### "))
    .map((b) => b.slice(4).trim())
    .map((titolo) => ({ titolo, id: ancora(titolo) }))
}
