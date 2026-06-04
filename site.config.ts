/**
 * ⭐ SITE CONFIGURATION — prezzo-ristrutturazione-cucina.it
 * Niche : Ristrutturazione cucina — Prezzi, Idee & Preventivi Locali 2026
 */
export const siteConfig = {
  // === IDENTITÀ ===
  domain: "prezzo-ristrutturazione-cucina.it",
  name: "Prezzo Ristrutturazione Cucina",
  tagline: "Ristrutturazione cucina — Prezzi, Idee & Preventivi Locali 2026",
  description: "Quanto costa ristrutturare la cucina nel 2026? Scopri il listino prezzi al mq, i costi per mobili, piani di lavoro, impianti, le detrazioni fiscali e richiedi fino a 4 preventivi gratuiti.",

  // === NICHE ===
  niche: {
    slug: "ristrutturazione-cucina",
    name: "Ristrutturazione Cucina",
    nameShort: "Ristrutturazione Cucina",
    emoji: "🍳",
    icon: "kitchen",
    seoTitleTemplate: "Prezzo ristrutturazione cucina a {city} | Preventivi gratis 2026",
    metaDescTemplate: "Quanto costa ristrutturare la cucina a {city}? Da {PREZZO_MIN}€ a {PREZZO_MAX}€. Richiedi fino a 4 preventivi gratuiti da professionisti vicino a te.",
    heroTitle: "Prezzo Ristrutturazione Cucina: Guida, Idee & Preventivi Locali 2026",
    heroSubtitle: "Confronta fino a 4 preventivi gratuiti da ditte e artigiani specializzati nella tua zona. Servizio 100% gratuito e senza impegno.",
  },

  // === PRIX ===
  pricing: [
    { service: "Restyling leggero (ante, piano lavoro, tinteggiatura)", price: "2.000 – 5.000€", details: "Verniciatura o sostituzione ante, piano lavoro in laminato, sostituzione lavello e miscelatore, pittura pareti" },
    { service: "Ristrutturazione parziale (mobili, elettrodomestici, piccoli impianti)", price: "5.000 – 12.000€", details: "Fornitura e montaggio mobili componibili + set elettrodomestici, piccoli adeguamenti allacci gas/acqua" },
    { service: "Ristrutturazione completa (chiavi in mano con impianti da zero)", price: "10.000 – 20.000€", details: "Demolizione totale, rifacimento impianti (idrico, gas, elettrico), massetto, rivestimenti (paraschizzi), posa finiture, montaggio mobili ed elettrodomestici" },
    { service: "Cucina su misura premium (materiali di pregio, design custom)", price: "18.000 – 35.000€+", details: "Design personalizzato da architetto, materiali di alta gamma (marmo, dekton, quarzo, legno massello), elettrodomestici smart ad incasso" }
  ],
  pricingNote: "Prezzi medi indicativi in Italia per il 2026, IVA esclusa. I costi possono variare in base alla città, alla metratura del locale, alla qualità dei materiali e degli elettrodomestici scelti.",

  // === AIDES ===
  aids: [
    { name: "Bonus Mobili ed Elettrodomestici", amount: "Detrazione IRPEF 50%", condition: "Detrazione fino a 5.000€ per acquisto arredi e grandi elettrodomestici classe energetica elevata, legata a interventi di ristrutturazione" },
    { name: "Bonus Casa 50% (Ristrutturazione)", amount: "Detrazione IRPEF 50%", condition: "Applicabile sulle opere edili (demolizioni, rifacimento massetti) e impiantistiche (gas, idraulica, elettricità), detraibile in 10 anni" },
    { name: "IVA Agevolata 10%", amount: "Aliquota IVA ridotta", condition: "Applicabile su prestazioni di servizi, manodopera e materiali forniti dall'impresa tramite contratto di appalto" },
  ],

  // === MONÉTISATION (EDILNET) ===
  edilnet: {
    partnerId: "tpq5I",
    campaignId: "L5y29",
    affiliateLink: "http://affiliationsoftware.co/edilnet/script/redirect.php?a=tpq5I&b=L5y29",
    banners: {
      leaderboard: "L5y29",      // 729x90
      mobile: "L5y29",           // 320x100
      rectangleLarge: "L5y29",   // 336x280
      halfPage: "L5y29",         // 300x600
      mediumRectangle: "L5y29"   // 300x250
    }
  },

  // === COULEURS ===
  colors: {
    primary: "92400E",      // Marrone caldo — legno/cucina/calore
    primaryDark: "1C1917",  // Marrone scuro / quasi nero
    accent: "0284C7",       // Blu cielo (contrasto col marrone)
    dark: "1C1917",
  },

  // === PROCESSUS ===
  process: [
    { title: "Descrivi il tuo progetto", desc: "Indica la metratura della cucina, il tipo di intervento (restyling o ristrutturazione completa) e il tuo CAP.", icon: "📋", duration: "2 min" },
    { title: "Ricevi fino a 4 preventivi", desc: "I migliori artigiani e imprese specializzate della tua provincia ti contatteranno per formulare le loro offerte.", icon: "📨", duration: "24-48 ore" },
    { title: "Confronta e scegli", desc: "Valuta le offerte ricevute: materiali per mobili, piano cottura, costi di manodopera ed elettrodomestici. Scegli il preventivo migliore.", icon: "⚖️" },
    { title: "Inizio lavori in sicurezza", desc: "La ditta realizzerà le opere edili e impiantistiche a regola d'arte, fornendo le certificazioni di conformità per gas ed elettricità.", icon: "🍳", duration: "Variabile" },
  ],

  // === FAQ ===
  faq: [
    {
      q: "Quanto costa ristrutturare la cucina nel 2026?",
      a: "Il costo per ristrutturare la cucina nel 2026 varia in base all'entità dell'intervento. Un semplice restyling estetico (tinteggiatura, cambio lavello e ante) oscilla tra 2.000€ e 5.000€. Una ristrutturazione parziale con sostituzione dei mobili componibili costa circa 5.000€ – 12.000€. Per una ristrutturazione completa (con rifacimento di tutti gli impianti di gas, acqua ed elettricità, finiture e mobili) si spendono in media tra i 10.000€ e i 20.000€, mentre le cucine su misura premium possono superare i 35.000€."
    },
    {
      q: "Quali detrazioni fiscali sono attive per la ristrutturazione della cucina?",
      a: "È possibile usufruire del Bonus Casa al 50% per le opere di manutenzione straordinaria (rifacimento impianti idrico, gas o elettrico, demolizione tramezzi) fino a un limite di spesa di 96.000€ in 10 anni. Per l'arredo e gli elettrodomestici da incasso è attivo il Bonus Mobili al 50% con tetto massimo di spesa di 5.000€ per il 2026. Inoltre, si applica l'IVA agevolata al 10% sulle prestazioni di servizi legati al contratto d'appalto."
    },
    {
      q: "Serve presentare una pratica edilizia per rifare la cucina?",
      a: "Se si tratta di lavori puramente estetici (cambio pavimenti, sostituzione mobili, tinteggiatura) le opere rientrano nell'edilizia libera. Se invece si rifanno completamente gli impianti tecnologici (elettrico, gas o idraulico) o si abbattono tramezzi per creare una cucina open-space, è obbligatorio presentare al Comune la CILA (Comunicazione Inizio Lavori Asseverata) firmata da un tecnico abilitato."
    },
    {
      q: "Quanto tempo ci vuole per ristrutturare una cucina?",
      a: "Le tempistiche variano in base alla complessità. Per un semplice restyling estetico bastano dai 3 ai 5 giorni lavorativi. Per una ristrutturazione completa (demolizioni, rifacimento impianti, massetto, posa rivestimenti, montaggio arredi) il cantiere richiede solitamente tra le 2 e le 3 settimane di lavoro effettivo."
    },
    {
      q: "Quali sono le norme per l'impianto a gas della cucina?",
      a: "L'impianto a gas della cucina in Italia deve essere realizzato secondo la norma UNI 7129. È obbligatoria l'installazione di una cappa aspirante collegata a canna fumaria con scarico all'esterno (o cappa filtrante abbinata a ventilazione forzata), di un foro di ventilazione nel locale per il ricircolo dell'aria e l'utilizzo di tubazioni certificate (acciaio o rame) con rubinetto di sicurezza accessibile. A fine lavori, l'installatore deve rilasciare la Dichiarazione di Conformità (DiCo)."
    },
    {
      q: "È meglio il piano cottura a gas o a induzione?",
      a: "L'induzione offre maggiore sicurezza, facilità di pulizia ed efficienza energetica, ma richiede spesso di aumentare la potenza del contatore elettrico a 4.5 kW o 6 kW (la cucina a induzione assorbe molto sotto carico). Il piano cottura a gas ha costi di installazione iniziali inferiori se l'impianto è esistente, ma richiede fori di aerazione obbligatori nella parete, che possono causare spifferi freddi in inverno."
    }
  ],

  // === TRUST ===
  trustBadges: ["Artigiani Selezionati", "Preventivi Gratuiti", "Senza Impegno", "Bonus Mobili 50%"],

  // === CONTENT BLOCKS ===
  introText: `La cucina è storicamente e culturalmente il cuore pulsante di ogni casa italiana. Ristrutturarla non significa solo aggiornare l'estetica dei mobili, ma anche proiettare lo spazio quotidiano verso standard moderni di efficienza energetica, sicurezza degli impianti ed ergonomia. Dalle soluzioni salvaspazio per piccoli appartamenti ai grandi layout con isola o penisola, un progetto ben pianificato consente di ottimizzare ogni centimetro quadrato.
 
Il rifacimento degli impianti di gas, acqua ed elettricità rappresenta il vero fulcro di una ristrutturazione a lungo termine. Sostituire le vecchie tubature e adeguare le prese elettriche per i moderni elettrodomestici ad alto assorbimento (come i piani a induzione o i forni pirolitici) garantisce serenità e sicurezza per decenni. Sfruttando le detrazioni fiscali attive nel 2026, come il Bonus Mobili e il Bonus Ristrutturazioni, avviare i lavori quest'anno rappresenta una scelta estremamente conveniente.`,

  whyChooseUs: [
    "Ricevi fino a 4 preventivi gratuiti da ditte e artigiani qualificati nella tua zona",
    "Servizio 100% gratuito e senza alcun obbligo o vincolo di scelta",
    "Confronta offerte dettagliate per arredi, piani cottura e manodopera",
    "Professionisti certificati con abilitazione DM 37/2008 per gas ed elettricità",
    "Supporto completo per le pratiche CILA e le detrazioni fiscali del 50%",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
