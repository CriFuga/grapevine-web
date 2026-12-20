/*
 * Grapevine devlog: the single source of the News page (and of the latest-news
 * box on the home page). news.js reads it directly: no build, no fetch.
 *
 * To publish an entry, copy the top object of GRAPEVINE_NEWS, put it first and edit it.
 *
 * Fields of an entry:
 *   build -> version code of the Android app: the number of commits on main
 *            (`git -C ~/src/grapevine rev-list --count main`)
 *   date  -> ISO date, "YYYY-MM-DD" (shown in Italian, e.g. "18 dicembre 2026")
 *   title -> headline, written for people who use the app
 *   items -> what changed, one sentence or two each
 *   tags  -> short labels (optional)
 *
 * The milestones below were grouped from the real history of the repository,
 * from the first commit (1 October 2026) to build 352 (18 December 2026).
 */
window.GRAPEVINE_RELEASE = {
  version: "0.1.0",   // versionName of the Android app
  stage: "Beta chiusa in preparazione"
};

window.GRAPEVINE_NEWS = [
  {
    build: 352,
    date: "2026-12-18",
    title: "Conferme sul tabellone e chat in bolla",
    items: [
      "Prima di uscire da un gruppo, eliminare una chat, eliminare un messaggio per tutti o usare “Elimina tutto”, Grapevine chiede conferma su un pannello del tabellone: una luce rossa dice chi perde cosa, “QUESTO TELEFONO”, “ENTRAMBI I TELEFONI” o “OGNI TELEFONO”.",
      "Per un attimo il pulsante rosso non risponde: un doppio tocco non elimina niente per sbaglio.",
      "Su Android 11 e successivi una chat può aprirsi come bolla dalla sua notifica: si risponde senza lasciare l'app che si sta usando.",
      "Ogni telefono compare solo con il nome scelto. Due persone con lo stesso nome si riconoscono dalla tessera, e per gli inviti c'è il codice di sicurezza.",
      "Tolto “Condividi Grapevine”, che passava il file dell'app da un telefono all'altro: Grapevine si installerà da Google Play."
    ],
    tags: ["Interfaccia", "Notifiche"]
  },
  {
    build: 345,
    date: "2026-12-18",
    title: "Revisione di sicurezza",
    items: [
      "La cronologia delle chat ora sta in un database cifrato (SQLCipher), con la chiave protetta dall'archivio sicuro del telefono.",
      "Quando inviti un telefono vicino senza QR, la chiave del gruppo parte solo dopo che hai confermato che le quattro emoji coincidono.",
      "Le foto si scattano dentro Grapevine: nessun'altra app fotocamera ne tiene una copia. Le foto ricevute vengono controllate prima di essere aperte.",
      "Per accettare una chat o entrare in un gruppo da una notifica serve sbloccare il telefono.",
      "Al massimo cinque telefoni sconosciuti al minuto possono chiedere una chat o mandare un invito, e un appello troppo vecchio non riceve risposta.",
      "Nella versione per il pubblico i dettagli tecnici di Grapevine restano fuori dal registro di sistema del telefono."
    ],
    tags: ["Sicurezza", "Privacy"]
  },
  {
    build: 334,
    date: "2026-10-12",
    title: "Grapevine per iPhone, in officina",
    items: [
      "È nata l'app per iPhone: SwiftUI sopra la stessa logica della versione Android, con lo stesso protocollo e la stessa cifratura.",
      "Vocali, foto che si dissolvono, emoji animate, inviti senza QR e notifiche: le schermate sono costruite con gli stessi pezzi del tabellone.",
      "Non è ancora disponibile: arriverà dopo la versione per Android."
    ],
    tags: ["iPhone"]
  },
  {
    build: 306,
    date: "2026-10-11",
    title: "Inviti senza QR",
    items: [
      "Chi è già nel gruppo può invitare i telefoni vicini direttamente, dalla scheda dell'invito o da Vicini, senza mostrare il codice.",
      "Sui due schermi compaiono quattro emoji su palette che girano come un tabellone delle partenze: se coincidono, si entra.",
      "L'invito viaggia sigillato per quel telefono soltanto. Prima di accettare, chi lo riceve vede il nome del gruppo e quante persone ne fanno parte.",
      "Le notifiche delle richieste e di chi arriva a portata seguono la scelta degli avvisi."
    ],
    tags: ["Gruppi", "Inviti"]
  },
  {
    build: 236,
    date: "2026-10-09",
    title: "Più leggera, più stabile",
    items: [
      "Una revisione di tutto il codice: decine di correzioni, schermate che si ricaricano solo quando cambia qualcosa, notifiche più ordinate.",
      "Foto e vocali viaggiano a ritmo controllato, ogni persona sulla sua corsia, senza intasare i collegamenti; intanto la ricerca dei telefoni vicini si fa più delicata.",
      "Il registro di diagnostica nelle Impostazioni dice di più: versione, modello del telefono e come si è chiusa l'app l'ultima volta.",
      "Il numero di build ora conta i passi del progetto, così sale sempre."
    ],
    tags: ["Prestazioni", "Stabilità"]
  },
  {
    build: 195,
    date: "2026-10-09",
    title: "Foto che si vedono una volta",
    items: [
      "Si possono mandare foto, dalla fotocamera o dalla galleria.",
      "Ogni foto si apre una volta sola: quando la chiudi si dissolve in polvere e non lascia traccia.",
      "Prima di aprirla si vede un'anteprima sfocata. Chi l'ha mandata la vede nitida finché tutto il gruppo l'ha aperta, poi sparisce anche dal suo telefono."
    ],
    tags: ["Foto"]
  },
  {
    build: 156,
    date: "2026-10-06",
    title: "Chi c'è?",
    items: [
      "L'appello del gruppo: tocchi “Chi c'è?” e la chiamata passa da un telefono all'altro; ogni telefono del gruppo che la sente risponde da solo.",
      "Si vede chi è presente a portata, chi risponde attraverso gli altri e chi non risponde, con l'ora dell'ultimo contatto.",
      "L'appello parte anche dal pulsante radar del gruppo."
    ],
    tags: ["Gruppi"]
  },
  {
    build: 151,
    date: "2026-10-05",
    title: "Cerca, e sappi chi arriva",
    items: [
      "Si cerca nei messaggi di una chat: maiuscole e accenti non contano, e le parole trovate si accendono in ambra.",
      "Una notifica avvisa quando qualcuno con Grapevine entra a portata.",
      "Le conversazioni lunghe si sfogliano all'indietro oltre gli ultimi 300 messaggi.",
      "Le emoji del codice di sicurezza hanno il nome nella lingua del telefono."
    ],
    tags: ["Chat", "Notifiche"]
  },
  {
    build: 139,
    date: "2026-10-04",
    title: "Vocali e conferme di lettura",
    items: [
      "Tieni premuto il microfono per un vocale fino a 30 secondi e lascia per inviarlo; scorri verso l'alto per registrare senza tenere il dito.",
      "Conferme di lettura cifrate e firmate, con un interruttore nelle Impostazioni per spegnerle.",
      "Grapevine si riaccende da solo dopo il riavvio del telefono o un aggiornamento dell'app.",
      "Quattro dimensioni per tutta l'interfaccia, da Piccola a XL, e il gesto indietro dal bordo sinistro anche sui telefoni con i tasti.",
      "Le tessere delle persone si illuminano come piccoli pannelli LED."
    ],
    tags: ["Vocali", "Privacy"]
  },
  {
    build: 117,
    date: "2026-10-02",
    title: "Risposte, reazioni e italiano",
    items: [
      "Rispondi a un messaggio citandolo, o reagisci con un'emoji.",
      "Elimina un messaggio per tutti, esci da un gruppo avvisando gli altri, elimina una chat diretta su entrambi i telefoni.",
      "“Elimina tutto” nelle Impostazioni cancella ogni cosa, dopo aver avvisato i telefoni a portata.",
      "Grapevine parla italiano, con la scelta della lingua nelle Impostazioni.",
      "Ognuno ha la sua emoji sulla tessera, il QR si inquadra anche senza i servizi Google e Grapevine si accende dalle Impostazioni rapide.",
      "“Non disturbare” per il viaggio, la scelta di come suonano le notifiche e le notifiche nascoste a telefono bloccato."
    ],
    tags: ["Chat", "Impostazioni"]
  },
  {
    build: 76,
    date: "2026-10-01",
    title: "Il tabellone",
    items: [
      "Arriva l'interfaccia vera, con l'aspetto di un tabellone delle partenze di notte: nero, una griglia di punti, titoli a LED ambra.",
      "Carte d'imbarco per il profilo, gli inviti e le richieste di chat; il codice di sicurezza arriva su palette che girano.",
      "Emoji grandi animate e un benvenuto in tre passi, con nome e tessera.",
      "Una pressione lunga su un messaggio lo copia e mostra chi l'ha ricevuto; le chat si possono silenziare; dalla notifica si risponde o si segna come letto.",
      "La radio ha tre modalità, Eco, Bilanciata e Veloce, per scegliere tra rapidità e batteria."
    ],
    tags: ["Interfaccia"]
  },
  {
    build: 12,
    date: "2026-10-01",
    title: "I telefoni si parlano",
    items: [
      "Il primo giorno: i telefoni si trovano via Bluetooth LE e si scambiano messaggi, senza internet.",
      "Gruppi cifrati end-to-end, con l'invito in un codice QR; ogni messaggio è firmato da chi lo scrive.",
      "I messaggi restano sul telefono e una ricevuta conferma la consegna; chi era lontano riceve quelli persi appena torna a portata.",
      "I membri del gruppo si passano messaggi e ricevute: il passaparola che porta un messaggio fino all'altro capo del gruppo.",
      "Grapevine resta acceso a schermo spento, e chi è vicino può scriversi anche in una chat diretta."
    ],
    tags: ["Protocollo"]
  }
];
