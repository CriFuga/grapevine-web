/*
 * Grapevine devlog: the single source of the News page (and of the latest-news
 * box on the home page). news.js reads it directly: no build, no fetch.
 *
 * To publish an entry, copy the top object of GRAPEVINE_NEWS, put it first and edit it.
 *
 * Fields of an entry:
 *   build -> version code of the Android app: the number of commits on main
 *            (`git -C ~/src/grapevine rev-list --count main`)
 *   date  -> ISO date, "YYYY-MM-DD" (shown in the page's language: "18 dicembre 2026", "18 December 2026")
 *   title -> headline, written for people who use the app
 *   items -> what changed, one sentence or two each
 *   tags  -> short labels (optional)
 *   en    -> the same title, items and tags in English, for en/news.html and the
 *            English home (an entry without it shows its Italian texts there)
 *
 * The milestones below were grouped from the real history of the repository,
 * from the first commit (1 October 2026) to build 352 (18 December 2026).
 */
window.GRAPEVINE_RELEASE = {
  version: "0.1.0",   // versionName of the Android app
  stage: "Beta chiusa aperta su Google Play",
  en: { stage: "Closed beta open on Google Play" }
};

window.GRAPEVINE_NEWS = [
  {
    build: 407,
    date: "2026-12-23",
    title: "Correzioni di sicurezza",
    items: [
      "Uscendo da un gruppo, i suoi messaggi, foto e vocali si cancellano subito da questo telefono. Se rientri, la storia torna dagli altri membri.",
      "Dopo una revisione della sicurezza: i telefoni fuori dai tuoi gruppi non possono più tenere occupati i collegamenti, e chi non condivide gruppi con te può chiederti una chat al massimo tre volte in dieci minuti.",
      "Anche l'invito a chi conosci già aspetta che confermiate le quattro emoji del codice di sicurezza.",
      "Impostazioni e benvenuto dicono meglio cosa vedono i telefoni vicini: da visibile ti riconoscono da un giorno all'altro; da non visibile non sanno chi sei, ma uno scanner Bluetooth può notare un telefono con Grapevine.",
      "Nessuna funzione nuova: punto d'incontro e Trova sono arrivati con la 395. Conviene che tutto il gruppo aggiorni alla 407."
    ],
    tags: ["Sicurezza", "Privacy"],
    en: {
      title: "Security fixes",
      items: [
        "When you leave a group, its messages, photos and voice notes are erased from this phone at once. If you come back, the history returns from the other members.",
        "After a security review: phones outside your groups can no longer keep the links busy, and someone who shares no group with you can ask you for a chat at most three times in ten minutes.",
        "An invite to someone you already know also waits until you both confirm the four emoji of the verification code.",
        "Settings and the welcome say more clearly what phones nearby see: when visible, they recognise you from one day to the next; when not visible, they are not told who you are, but a Bluetooth scanner can notice a phone with Grapevine.",
        "No new features: meeting points and Find came with 395. It is best if the whole group updates to 407."
      ],
      tags: ["Security", "Privacy"]
    }
  },
  {
    build: 395,
    date: "2026-12-22",
    title: "Punto d'incontro e Trova",
    items: [
      "Prima di tutto: la build 395 e la 352 non si vedono e non si collegano. Il modo in cui due telefoni si riconoscono è stato rifatto, più sicuro. Aggiornate tutti: con l'aggiornamento gruppi e chat ripartono da zero (il tuo nome resta), quindi rifate il gruppo e mandate di nuovo gli inviti.",
      "Punto d'incontro: dal menu di una chat fissi un luogo e un'ora, per esempio “Uscita B” alle 18:30. Resta in cima alla chat su ogni telefono e ognuno risponde “Arrivo”, “Sono qui” o “Non ce la faccio”.",
      "Dieci minuti prima arriva un promemoria. Da un quarto d'ora prima, con la chat aperta, la scheda fa l'appello da sola e mostra chi è già a portata. Nessuna posizione viaggia: il luogo è quello che scrivi.",
      "Trova: dalla riga di un compagno (membri del gruppo, “Chi c'è?”, Vicini) o dalle informazioni di una chat diretta, segui dal vivo il segnale del suo telefono su colonne di LED, con “Ti avvicini”, “Ti allontani” o “Stabile”. Niente metri e niente direzione: dice solo se ti avvicini. Funziona solo con chi è nei tuoi gruppi o nelle tue chat.",
      "In Vicini ogni persona a portata ha le sue tacche del segnale: prima i compagni, poi chi è fuori dai tuoi gruppi, i più vicini in cima.",
      "Foto e vocali viaggiano più veloci tra due telefoni collegati.",
      "Quattro aspetti in Impostazioni → Tema: Sistema, Scuro, Antracite e Chiaro. Il tabellone resta, anche di giorno. E icone nuove in tutta l'app.",
      "Tenendo premuta l'icona di Grapevine compare “Elimina tutto”, che porta subito all'ultima domanda."
    ],
    tags: ["Gruppi", "Interfaccia", "Protocollo"],
    en: {
      title: "Meeting points and Find",
      items: [
        "First of all: builds 395 and 352 do not see or link to each other. The way two phones recognise each other has been redone, and made safer. Everyone needs to update: with the update, groups and chats start over (your name stays), so create the group again and send the invites again.",
        "Meeting point: from a chat's menu you set a place and a time, say “Exit B” at 18:30. It stays at the top of the chat on every phone and everyone answers “On my way”, “I'm here” or “Can't make it”.",
        "A reminder comes ten minutes before. From a quarter of an hour before, with the chat open, the card calls the roll by itself and shows who is already in range. No location travels: the place is what you write.",
        "Find: from a companion's row (group members, “Who's here?”, Nearby) or from a direct chat's info, follow their phone's signal live on columns of LEDs, with “Getting closer”, “Getting further” or “Steady”. No metres and no direction: it only says whether you are getting closer. It works only with people in your groups or chats.",
        "In Nearby every person in range has their own signal bars: companions first, then those not in your groups, the nearest at the top.",
        "Photos and voice notes travel faster between two linked phones.",
        "Four looks in Settings → Theme: System, Dark, Anthracite and Light. The board stays, even by day. And new icons across the app.",
        "Hold Grapevine's icon and “Delete everything” appears, taking you straight to the last question."
      ],
      tags: ["Groups", "Interface", "Protocol"]
    }
  },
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
    tags: ["Interfaccia", "Notifiche"],
    en: {
      title: "Confirmations on the board and chats in bubbles",
      items: [
        "Before you leave a group, delete a chat, delete a message for everyone or use “Delete everything”, Grapevine asks for confirmation on a board panel: a red light says who loses what, “THIS PHONE”, “BOTH PHONES” or “EVERY PHONE”.",
        "For a moment the red button does not respond: a double tap deletes nothing by mistake.",
        "On Android 11 and later a chat can open as a bubble from its notification: you reply without leaving the app you are using.",
        "Every phone appears only with its chosen name. Two people with the same name can be told apart by their tile, and for invites there is the verification code.",
        "Removed “Share Grapevine”, which passed the app's file from one phone to another: Grapevine will be installed from Google Play."
      ],
      tags: ["Interface", "Notifications"]
    }
  },
  {
    build: 345,
    date: "2026-12-18",
    title: "Revisione di sicurezza",
    items: [
      "La cronologia delle chat ora è cifrata anche sul telefono.",
      "Quando inviti un telefono vicino senza QR, l'invito parte solo dopo che hai confermato che le quattro emoji coincidono.",
      "Le foto si scattano dentro Grapevine: nessun'altra app fotocamera ne tiene una copia. Le foto ricevute vengono controllate prima di essere aperte.",
      "Per accettare una chat o entrare in un gruppo da una notifica serve sbloccare il telefono.",
      "I telefoni sconosciuti non possono più tempestarti di richieste di chat o di inviti, e un appello troppo vecchio non riceve risposta.",
      "Nella versione per il pubblico i dettagli tecnici di Grapevine restano fuori dal registro di sistema del telefono."
    ],
    tags: ["Sicurezza", "Privacy"],
    en: {
      title: "Security review",
      items: [
        "Chat history is now encrypted on the phone too.",
        "When you invite a nearby phone without a QR, the invite leaves only after you have confirmed that the four emoji match.",
        "Photos are taken inside Grapevine: no other camera app keeps a copy. Received photos are checked before they are opened.",
        "To accept a chat or join a group from a notification, you need to unlock the phone.",
        "Unknown phones can no longer flood you with chat requests or invites, and a roll call that is too old gets no answer.",
        "In the public version, Grapevine's technical details stay out of the phone's system log."
      ],
      tags: ["Security", "Privacy"]
    }
  },
  {
    build: 334,
    date: "2026-10-12",
    title: "Grapevine per iPhone, in officina",
    items: [
      "È nata l'app per iPhone: entra negli stessi gruppi dei telefoni Android e ci parla alla pari.",
      "Vocali, foto che si dissolvono, emoji animate, inviti senza QR e notifiche: le schermate sono costruite con gli stessi pezzi del tabellone.",
      "Non è ancora disponibile: arriverà dopo la versione per Android."
    ],
    tags: ["iPhone"],
    en: {
      title: "Grapevine for iPhone, in the workshop",
      items: [
        "The iPhone app is born: it joins the same groups as Android phones and talks to them as an equal.",
        "Voice notes, photos that dissolve, animated emoji, invites without QR and notifications: the screens are built from the same pieces of the board.",
        "It is not available yet: it will come after the Android version."
      ],
      tags: ["iPhone"]
    }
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
    tags: ["Gruppi", "Inviti"],
    en: {
      title: "Invites without QR",
      items: [
        "Whoever is already in the group can invite nearby phones directly, from the invite card or from Nearby, without showing the code.",
        "Four emoji appear on both screens, on flaps that turn like a departures board: if they match, you are in.",
        "The invite travels sealed for that phone alone. Before accepting, whoever receives it sees the group's name and how many people are in it.",
        "The notifications for requests and for people coming into range follow your choice of alerts."
      ],
      tags: ["Groups", "Invites"]
    }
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
    tags: ["Prestazioni", "Stabilità"],
    en: {
      title: "Lighter, more stable",
      items: [
        "A review of all the code: dozens of fixes, screens that reload only when something changes, tidier notifications.",
        "Photos and voice notes travel at a controlled pace, each person in their own lane, without clogging the links; meanwhile the search for nearby phones gets gentler.",
        "The diagnostics log in Settings says more: version, phone model and how the app closed last time.",
        "The build number now counts the project's steps, so it always goes up."
      ],
      tags: ["Performance", "Stability"]
    }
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
    tags: ["Foto"],
    en: {
      title: "Photos you see once",
      items: [
        "You can send photos, from the camera or from the gallery.",
        "Each photo opens only once: when you close it, it dissolves into dust and leaves no trace.",
        "Before opening it you see a blurred preview. The sender sees it sharp until the whole group has opened it, then it goes from their phone too."
      ],
      tags: ["Photos"]
    }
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
    tags: ["Gruppi"],
    en: {
      title: "Who's here?",
      items: [
        "The group's roll call: you tap “Who's here?” and the call passes from one phone to the next; every phone in the group that hears it answers by itself.",
        "You see who is here in range, who answers through the others and who does not answer, with the time of the last contact.",
        "The roll call also starts from the group's radar button."
      ],
      tags: ["Groups"]
    }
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
    tags: ["Chat", "Notifiche"],
    en: {
      title: "Search, and know who's arriving",
      items: [
        "You can search the messages of a chat: upper case and accents don't matter, and the words found light up in amber.",
        "A notification tells you when someone with Grapevine comes into range.",
        "Long conversations can be scrolled back beyond the last 300 messages.",
        "The emoji of the verification code have their names in the phone's language."
      ],
      tags: ["Chat", "Notifications"]
    }
  },
  {
    build: 139,
    date: "2026-10-04",
    title: "Vocali e conferme di lettura",
    items: [
      "Tieni premuto il microfono per un vocale fino a 30 secondi e lascia per inviarlo; scorri verso l'alto per registrare senza tenere il dito.",
      "Conferme di lettura cifrate, con un interruttore nelle Impostazioni per spegnerle.",
      "Grapevine si riaccende da solo dopo il riavvio del telefono o un aggiornamento dell'app.",
      "Quattro dimensioni per tutta l'interfaccia, da Piccola a XL, e il gesto indietro dal bordo sinistro anche sui telefoni con i tasti.",
      "Le tessere delle persone si illuminano come piccoli pannelli LED."
    ],
    tags: ["Vocali", "Privacy"],
    en: {
      title: "Voice notes and read receipts",
      items: [
        "Hold the microphone for a voice note of up to 30 seconds and let go to send it; slide up to record without keeping your finger down.",
        "Encrypted read receipts, with a switch in Settings to turn them off.",
        "Grapevine turns itself back on after the phone restarts or the app updates.",
        "Four sizes for the whole interface, from Small to XL, and the back gesture from the left edge even on phones with buttons.",
        "People's tiles light up like small LED panels."
      ],
      tags: ["Voice notes", "Privacy"]
    }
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
    tags: ["Chat", "Impostazioni"],
    en: {
      title: "Replies, reactions and Italian",
      items: [
        "Reply to a message by quoting it, or react with an emoji.",
        "Delete a message for everyone, leave a group letting the others know, delete a direct chat on both phones.",
        "“Delete everything” in Settings erases it all, after telling the phones in range.",
        "Grapevine speaks Italian, with a choice of language in Settings.",
        "Everyone has their own emoji on their tile, the QR can be scanned even without Google services, and Grapevine turns on from Quick Settings.",
        "“Do not disturb” for the trip, a choice of how notifications sound, and notifications hidden while the phone is locked."
      ],
      tags: ["Chat", "Settings"]
    }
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
    tags: ["Interfaccia"],
    en: {
      title: "The board",
      items: [
        "The real interface arrives, looking like a departures board at night: black, a grid of dots, amber LED titles.",
        "Boarding passes for the profile, invites and chat requests; the verification code arrives on turning flaps.",
        "Big animated emoji and a three-step welcome, with name and tile.",
        "A long press on a message copies it and shows who received it; chats can be muted; from the notification you can reply or mark as read.",
        "The radio has three modes, Saver, Balanced and Fast, to choose between speed and battery."
      ],
      tags: ["Interface"]
    }
  },
  {
    build: 12,
    date: "2026-10-01",
    title: "I telefoni si parlano",
    items: [
      "Il primo giorno: i telefoni si trovano via Bluetooth LE e si scambiano messaggi, senza internet.",
      "Gruppi cifrati end-to-end, con l'invito in un codice QR.",
      "I messaggi restano sul telefono e una ricevuta conferma la consegna; chi era lontano riceve quelli persi appena torna a portata.",
      "I membri del gruppo si passano messaggi e ricevute: il passaparola che porta un messaggio fino all'altro capo del gruppo.",
      "Grapevine resta acceso a schermo spento, e chi è vicino può scriversi anche in una chat diretta."
    ],
    tags: ["Protocollo"],
    en: {
      title: "The phones talk to each other",
      items: [
        "Day one: phones find each other over Bluetooth LE and exchange messages, without internet.",
        "End-to-end encrypted groups, with the invite in a QR code.",
        "Messages stay on the phone and a receipt confirms delivery; whoever was far away receives the ones they missed as soon as they are back in range.",
        "Group members pass messages and receipts to each other: the word of mouth that carries a message to the far end of the group.",
        "Grapevine stays on with the screen off, and people nearby can also write to each other in a direct chat."
      ],
      tags: ["Protocol"]
    }
  }
];
