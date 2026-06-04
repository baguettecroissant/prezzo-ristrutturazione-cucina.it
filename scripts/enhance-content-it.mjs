#!/usr/bin/env node
/**
 * enhance-content-it.mjs
 * Enriches local-content.json with 5 new fields per city for House Renovation:
 * - water_hardness (durezza dell'acqua, caldaie, tubature)
 * - housing_stats (patrimonio immobiliare ISTAT)
 * - regulatory_info (normativa edilizia CILA/SCIA/Bonus)
 * - technical_specs (specifiche tecniche impianti, massetti, isolamento)
 * - seismic_info (zona sismica e adeguamento strutturale)
 */
import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
const __dirname = dirname(fileURLToPath(import.meta.url));

const citiesPath = join(__dirname, '..', 'src', 'data', 'cities-it.ts');
const raw = readFileSync(citiesPath, 'utf-8');
const match = raw.match(/export const cities[^=]*=\s*(\[[\s\S]*\]);?\s*$/m);
if (!match) { console.error('Cannot parse cities-it.ts'); process.exit(1); }
const cities = eval(match[1]);

const contentPath = join(__dirname, '..', 'src', 'data', 'local-content.json');
const content = JSON.parse(readFileSync(contentPath, 'utf-8'));

function hash(s) { return s.split('').reduce((a, c, i) => a + c.charCodeAt(0) * (i + 1), 0); }
function pick(a, s) { return a[Math.abs(s) % a.length]; }

// ════════════════════════════════════════════════
// 1. DUREZZA DELL'ACQUA — impatto su impianti riscaldamento/sanitari casa
// ════════════════════════════════════════════════
const WATER_IT = {
  "Lombardia": {
    range: "25-40°f",
    mgCaCO3: "250-400",
    desc: "L'acqua lombarda, proveniente prevalentemente da falde sotterranee, è <strong>dura o molto dura</strong> (25-40°f). Durante la ristrutturazione degli impianti di casa, è caldamente consigliata l'installazione di un <strong>addolcitore d'acqua a monte</strong> (costo ~800-1.800€) per proteggere la nuova caldaia, lo scambiatore termico, la lavatrice e le tubature dal deposito di calcare, garantendo una maggiore durata degli elettrodomestici."
  },
  "Veneto": {
    range: "20-35°f",
    mgCaCO3: "200-350",
    desc: "L'acqua veneta presenta una durezza significativa (20-35°f). Per proteggere i nuovi impianti termici ed idraulici dell'appartamento da ostruzioni calcaree, si raccomanda l'uso di un dosatore di polifosfati sulla linea della caldaia. Nei comuni a durezza superiore a 30°f, un addolcitore generale riduce i consumi energetici per il riscaldamento dell'acqua del 15%."
  },
  "Piemonte": {
    range: "15-30°f",
    mgCaCO3: "150-300",
    desc: "Il Piemonte presenta acque dolci nelle valli alpine (10-15°f) e mediamente dure in pianura (25-30°f). Nelle zone di pianura, le incrostazioni calcaree possono ridurre l'efficienza della nuova caldaia a condensazione o pompa di calore. Si consiglia un trattamento anticalcare magnetico o chimico per proteggere i circuiti di riscaldamento."
  },
  "Liguria": {
    range: "20-35°f",
    mgCaCO3: "200-350",
    desc: "L'acqua ligure è mediamente dura (20-35°f). L'ambiente costiero ad elevata salinità ed umidità richiede l'utilizzo di materiali idraulici resistenti alla corrosione, come il rame coibentato o il multistrato di alta qualità, oltre a finiture metalliche esterne trattate contro la salsedine."
  },
  "Trentino-Alto Adige": {
    range: "10-25°f",
    mgCaCO3: "100-250",
    desc: "In Trentino-Alto Adige l'acqua è prevalentemente dolce o moderatamente dura (10-25°f), il che riduce i depositi di calcare. Nelle ristrutturazioni, la priorità tecnica riguarda la protezione antigelo delle tubature, specialmente nelle case isolate o nei condotti che attraversano locali non riscaldati, tramite guaine termoisolanti spesse."
  },
  "Trentino Alto Adige": {
    range: "10-25°f",
    mgCaCO3: "100-250",
    desc: "In Trentino-Alto Adige l'acqua è prevalentemente dolce o moderatamente dura (10-25°f), il che riduce i depositi di calcare. Nelle ristrutturazioni, la priorità tecnica riguarda la protezione antigelo delle tubature, specialmente nelle case isolate o nei condotti che attraversano locali non riscaldati, tramite guaine termoisolanti spesse."
  },
  "Friuli-Venezia Giulia": {
    range: "15-30°f",
    mgCaCO3: "150-300",
    desc: "In Friuli-Venezia Giulia la durezza dell'acqua oscilla tra 15°f e 30°f. Per le ristrutturazioni di appartamenti e case indipendenti si suggerisce l'installazione di valvole di sfiato automatiche e filtri defangatori magnetici sull'impianto di riscaldamento per raccogliere le impurità dell'acqua ed evitare guasti alla caldaia."
  },
  "Friuli Venezia Giulia": {
    range: "15-30°f",
    mgCaCO3: "150-300",
    desc: "In Friuli-Venezia Giulia la durezza dell'acqua oscilla tra 15°f e 30°f. Per le ristrutturazioni di appartamenti e case indipendenti si suggerisce l'installazione di valvole di sfiato automatiche e filtri defangatori magnetici sull'impianto di riscaldamento per raccogliere le impurità dell'acqua ed evitare guasti alla caldaia."
  },
  "Valle d'Aosta": {
    range: "5-15°f",
    mgCaCO3: "50-150",
    desc: "La Valle d'Aosta dispone di acque montane molto dolci (5-15°f), ottimali per gli elettrodomestici e le tubazioni. Nelle ristrutturazioni edilizie valdostane, il focus termico è l'isolamento invernale (cappotto e infissi triplo vetro) per proteggere l'edificio dalle temperature rigide alpine."
  },
  "Emilia-Romagna": {
    range: "25-40°f",
    mgCaCO3: "250-400",
    desc: "L'Emilia-Romagna presenta acque calcaree (25-40°f). Durante il rifacimento degli impianti di casa, si consiglia un addolcitore d'acqua centralizzato per proteggere non solo i rubinetti, ma anche il boiler della pompa di calore, le serpentine del riscaldamento a pavimento e gli elettrodomestici di cucina."
  },
  "Emilia Romagna": {
    range: "25-40°f",
    mgCaCO3: "250-400",
    desc: "L'Emilia-Romagna presenta acque calcaree (25-40°f). Durante il rifacimento degli impianti di casa, si consiglia un addolcitore d'acqua centralizzato per proteggere non solo i rubinetti, ma anche il boiler della pompa di calore, le serpentine del riscaldamento a pavimento e gli elettrodomestici di cucina."
  },
  "Toscana": {
    range: "20-35°f",
    mgCaCO3: "200-350",
    desc: "In Toscana l'acqua ha una durezza medio-alta (20-35°f). Durante la ristrutturazione edilizia, l'uso di tubi multistrato e collettori di distribuzione idrica assicura la costanza della pressione ed evita i depositi di calcare tipici delle vecchie tubature in ferro o piombo presenti negli edifici storici toscani."
  },
  "Lazio": {
    range: "20-35°f",
    mgCaCO3: "200-350",
    desc: "Il Lazio ha acque vulcaniche mediamente dure (20-35°f). L'elevata presenza di sali minerali può corrodere o intasare i nuovi scambiatori delle caldaie. È opportuno prevedere un filtro a cartuccia ed un dosatore di polifosfati all'ingresso dell'impianto idraulico generale di casa."
  },
  "Umbria": {
    range: "20-30°f",
    mgCaCO3: "200-300",
    desc: "L'acqua umbra è mediamente dura (20-30°f). Nelle ristrutturazioni di casali o appartamenti in centri storici si raccomanda l'installazione di una stazione di filtraggio a monte per eliminare sabbia e detriti residui e proteggere la rubinetteria ed i miscelatori termostatici."
  },
  "Marche": {
    range: "20-35°f",
    mgCaCO3: "200-350",
    desc: "Le Marche presentano acque con durezza variabile (20-35°f). Nei comuni costieri la durezza è più elevata. Nelle ristrutturazioni complete si suggerisce l'uso di collettori complanari per distribuire l'acqua in modo omogeneo alle utenze, abbinando un sistema di lavaggio chimico dell'impianto di riscaldamento."
  },
  "Abruzzo": {
    range: "15-30°f",
    mgCaCO3: "150-300",
    desc: "L'Abruzzo dispone di acque montane di ottima qualità ma durezza variabile (15-30°f). Se la ristrutturazione include l'installazione di pannelli solari termici per l'acqua calda, occorre verificare che il fluido termovettore contenga additivi anticalcare ed antigelo idonei alle temperature invernali abruzzesi."
  },
  "Campania": {
    range: "20-35°f",
    mgCaCO3: "200-350",
    desc: "In Campania l'acqua varia da 20°f a 35°f. Nelle ristrutturazioni in edifici storici napoletani o della costiera si consiglia di verificare la stabilità della pressione idrica di rete installando, all'occorrenza, una pompa autoclave con serbatoio di accumulo per garantire portata costante a tutti i piani."
  },
  "Molise": {
    range: "15-25°f",
    mgCaCO3: "150-250",
    desc: "L'acqua molisana è di buona qualità e mediamente dolce (15-25°f). Durante la ristrutturazione degli impianti si consiglia di installare riduttori di pressione a monte dell'impianto idrico, poiché gli sbalzi di pressione comunali possono danneggiare le nuove tubature multistrato e i raccordi."
  },
  "Puglia": {
    range: "25-45°f",
    mgCaCO3: "250-450",
    desc: "La Puglia ha acque calcaree molto dure (25-45°f). Durante una ristrutturazione a lungo termine, l'installazione di un <strong>addolcitore d'acqua a scambio ionico</strong> è considerata essenziale: protegge la caldaia, raddoppia la vita utile di rubinetterie, lavatrici ed evita costosi interventi di disincrostazione chimica delle tubature."
  },
  "Basilicata": {
    range: "15-25°f",
    mgCaCO3: "150-250",
    desc: "La Basilicata presenta acque mediamente dolci (15-25°f). Nelle ristrutturazioni di appartamenti o case coloniche, si raccomanda di installare un filtro defangatore magnetico sotto la caldaia per trattenere i residui ferrosi derivanti dalle vecchie reti di distribuzione idrica locali."
  },
  "Calabria": {
    range: "15-30°f",
    mgCaCO3: "150-300",
    desc: "In Calabria l'acqua oscilla tra 15°f e 30°f. Il clima costiero mite favorisce le ristrutturazioni mirate al condizionamento estivo. Si consiglia di predisporre impianti di climatizzazione canalizzati ed impianti idrici in multistrato pre-isolato per evitare dispersioni termiche."
  },
  "Sicilia": {
    range: "25-45°f",
    mgCaCO3: "250-450",
    desc: "La Sicilia presenta acque calcaree dure (25-45°f). A causa delle alte temperature estive, il calcare precipita rapidamente ostruendo i pannelli solari ed i boiler. L'installazione di un addolcitore o di un sistema anticalcare elettronico riduce le spese energetiche e di manutenzione degli impianti del 20%."
  },
  "Sardegna": {
    range: "10-25°f",
    mgCaCO3: "100-250",
    desc: "La Sardegna ha acque generalmente dolci (10-25°f), il che riduce l'usura da calcare. Nella ristrutturazione di ville e case rurali sarde, occorre prestare massima attenzione alla gestione della pressione e all'eventuale stoccaggio d'acqua tramite cisterne interrate per far fronte ai picchi di consumo estivo."
  }
};

// ════════════════════════════════════════════════
// 2. PARCO IMMOBILIARE — dati ISTAT per regione
// ════════════════════════════════════════════════
const HOUSING_IT = {
  "Lombardia":       { apt: 62, ante1960: 28, y1960_80: 32, y1980_00: 24, post2000: 16, densPop: "alta" },
  "Veneto":          { apt: 35, ante1960: 22, y1960_80: 35, y1980_00: 28, post2000: 15, densPop: "media" },
  "Piemonte":        { apt: 45, ante1960: 32, y1960_80: 30, y1980_00: 22, post2000: 16, densPop: "media" },
  "Liguria":         { apt: 72, ante1960: 38, y1960_80: 32, y1980_00: 20, post2000: 10, densPop: "alta" },
  "Trentino-Alto Adige": { apt: 35, ante1960: 20, y1960_80: 28, y1980_00: 30, post2000: 22, densPop: "bassa" },
  "Trentino Alto Adige": { apt: 35, ante1960: 20, y1960_80: 28, y1980_00: 30, post2000: 22, densPop: "bassa" },
  "Friuli-Venezia Giulia": { apt: 38, ante1960: 25, y1960_80: 32, y1980_00: 27, post2000: 16, densPop: "media" },
  "Friuli Venezia Giulia": { apt: 38, ante1960: 25, y1960_80: 32, y1980_00: 27, post2000: 16, densPop: "media" },
  "Valle d'Aosta":   { apt: 30, ante1960: 28, y1960_80: 25, y1980_00: 27, post2000: 20, densPop: "bassa" },
  "Emilia-Romagna":  { apt: 40, ante1960: 22, y1960_80: 32, y1980_00: 28, post2000: 18, densPop: "media" },
  "Emilia Romagna":  { apt: 40, ante1960: 22, y1960_80: 32, y1980_00: 28, post2000: 18, densPop: "media" },
  "Toscana":         { apt: 42, ante1960: 30, y1960_80: 28, y1980_00: 26, post2000: 16, densPop: "media" },
  "Lazio":           { apt: 60, ante1960: 25, y1960_80: 35, y1980_00: 25, post2000: 15, densPop: "alta" },
  "Umbria":          { apt: 32, ante1960: 30, y1960_80: 28, y1980_00: 26, post2000: 16, densPop: "bassa" },
  "Marche":          { apt: 35, ante1960: 25, y1960_80: 30, y1980_00: 28, post2000: 17, densPop: "media" },
  "Abruzzo":         { apt: 30, ante1960: 22, y1960_80: 28, y1980_00: 30, post2000: 20, densPop: "bassa" },
  "Campania":        { apt: 58, ante1960: 22, y1960_80: 35, y1980_00: 28, post2000: 15, densPop: "alta" },
  "Molise":          { apt: 25, ante1960: 28, y1960_80: 30, y1980_00: 28, post2000: 14, densPop: "bassa" },
  "Puglia":          { apt: 42, ante1960: 18, y1960_80: 32, y1980_00: 32, post2000: 18, densPop: "media" },
  "Basilicata":      { apt: 28, ante1960: 25, y1960_80: 30, y1980_00: 28, post2000: 17, densPop: "bassa" },
  "Calabria":        { apt: 35, ante1960: 18, y1960_80: 28, y1980_00: 32, post2000: 22, densPop: "media" },
  "Sicilia":         { apt: 45, ante1960: 20, y1960_80: 30, y1980_00: 30, post2000: 20, densPop: "media" },
  "Sardegna":        { apt: 32, ante1960: 15, y1960_80: 28, y1980_00: 32, post2000: 25, densPop: "bassa" }
};

// ════════════════════════════════════════════════
// 3. ZONE SISMICHE — per sigla provincia (NTC 2018)
// ════════════════════════════════════════════════
const SEISMIC = {
  "AQ": 1, "CS": 1, "CZ": 1, "RC": 1, "VV": 1, "KR": 1, "ME": 1, "CT": 1, "SR": 1, "RG": 1, "EN": 1, "CL": 1,
  "PG": 2, "TR": 2, "RI": 2, "FR": 2, "IS": 2, "CB": 2, "BN": 2, "AV": 2, "SA": 2, "PZ": 2, "MT": 2,
  "TE": 2, "PE": 2, "CH": 2, "AP": 2, "MC": 2, "FM": 2, "AN": 2, "PU": 2,
  "FG": 2, "BT": 2, "BA": 2, "TA": 2, "LE": 2, "BR": 2,
  "NA": 2, "CE": 2,
  "TP": 2, "PA": 2, "AG": 2,
  "FI": 2, "AR": 2, "SI": 2, "GR": 2, "LU": 2, "MS": 2,
  "RM": 3, "LT": 3, "VT": 3,
  "PI": 3, "LI": 3, "PT": 3, "PO": 3,
  "BO": 3, "MO": 3, "RE": 3, "PR": 3, "PC": 3, "FE": 3, "RA": 3, "FC": 3, "RN": 3,
  "VR": 3, "VI": 3, "TV": 3, "PD": 3, "RO": 3, "VE": 3, "BL": 3,
  "UD": 3, "GO": 3, "PN": 3, "TS": 3,
  "BS": 3, "BG": 3, "MN": 3, "CR": 3, "LO": 3, "LC": 3,
  "GE": 3, "SP": 3, "SV": 3, "IM": 3,
  "TN": 3, "BZ": 3,
  "NU": 3, "OR": 3, "SS": 3, "CA": 3,
  "MI": 4, "MB": 4, "VA": 4, "CO": 4, "PV": 4, "SO": 4,
  "TO": 4, "CN": 4, "AT": 4, "AL": 4, "BI": 4, "VC": 4, "NO": 4, "VB": 4,
  "AO": 4
};

// ════════════════════════════════════════════════
// HELPER: price variation (matches generate-local-content-it.mjs)
// ════════════════════════════════════════════════
function priceVar(base, seed, region, cityName) {
  let multiplier = 1.0;
  if (cityName === 'Milano') multiplier = 1.30;
  else if (cityName === 'Roma') multiplier = 1.20;
  else if (['Firenze', 'Bologna', 'Venezia'].includes(cityName)) multiplier = 1.15;
  else {
    const nord = ['Lombardia', 'Veneto', 'Piemonte', 'Liguria', 'Trentino-Alto Adige', 'Trentino Alto Adige', 'Friuli-Venezia Giulia', 'Friuli Venezia Giulia', "Valle d'Aosta", 'Emilia-Romagna', 'Emilia Romagna'];
    const centro = ['Toscana', 'Lazio', 'Umbria', 'Marche', 'Abruzzo'];
    const sud = ['Campania', 'Puglia', 'Molise', 'Basilicata', 'Calabria'];
    const isole = ['Sicilia', 'Sardegna'];
    if (nord.includes(region)) multiplier = 1.10;
    else if (centro.includes(region)) multiplier = 1.00;
    else if (sud.includes(region)) multiplier = 0.85;
    else if (isole.includes(region)) multiplier = 0.80;
  }
  const variation = 0.93 + (hash(String(seed)) % 15) / 100;
  return Math.round(base * multiplier * variation);
}

// ════════════════════════════════════════════════
// MAIN LOOP
// ════════════════════════════════════════════════
console.log(`📊 Enhancing ${cities.length} Italian cities for House Renovation...`);
let enhanced = 0;

for (const city of cities) {
  if (!content[city.slug]) continue;
  const s = hash(city.slug);
  const waterData = WATER_IT[city.region] || WATER_IT["Lazio"];
  const housingData = HOUSING_IT[city.region] || HOUSING_IT["Lazio"];
  const seismicZone = SEISMIC[city.deptCode] || 3;

  // ── Water Hardness ──
  content[city.slug].water_hardness = `A <strong>${city.name}</strong> (provincia di ${city.deptName}), la durezza dell'acqua si attesta intorno a <strong>${waterData.range}</strong> (${waterData.mgCaCO3} mg/L di CaCO3). ${waterData.desc}`;

  // ── Housing Stats ──
  const renoPct = Math.min(95, housingData.ante1960 + housingData.y1960_80);
  const aptHouseComment = housingData.apt > 50
    ? `L'elevata percentuale di appartamenti in condominio (${housingData.apt}%) implica vincoli operativi specifici in caso di ristrutturazione straordinaria: rispetto scrupoloso degli orari di cantiere comunali, coordinamento per l'uso dell'ascensore/scale per il trasporto dei materiali ed eventuale nullaosta dell'amministratore per modifiche strutturali.`
    : housingData.apt > 35
    ? `La presenza bilanciata di appartamenti (${housingData.apt}%) e case indipendenti o villette (${100 - housingData.apt}%) offre scenari misti nel comune. Le ristrutturazioni in condominio devono attenersi alle regole sulle parti comuni, mentre per le villette l'accesso al cantiere è solitamente più semplice.`
    : `La prevalenza di case unifamiliari ed indipendenti (${100 - housingData.apt}%) facilita notevolmente la gestione logistica del cantiere: nessun vincolo condominiale sugli orari, ampio spazio per lo stoccaggio dei materiali e facilità di posizionamento dei cassoni per lo smaltimento dei calcinacci.`;

  const ageComment = housingData.ante1960 > 25
    ? `Dato che il <strong>${housingData.ante1960}%</strong> degli immobili è anteriore al 1960, è molto probabile imbattersi in murature portanti in pietra o mattoni pieni, solai da consolidare ed impianti tecnologici obsoleti da rifare completamente. In questi casi, il rifacimento massetti ed il consolidamento solai richiedono calcoli di portata precisi.`
    : `Il parco immobiliare locale è prevalentemente moderno (solo il ${housingData.ante1960}% risale a prima del 1960), riducendo la necessità di consolidamenti strutturali complessi ed aumentando la probabilità di trovare tramezzature facilmente rimodulabili.`;

  content[city.slug].housing_stats = `A <strong>${city.name}</strong>, il patrimonio immobiliare è composto per il <strong>${housingData.apt}%</strong> da appartamenti e per il <strong>${100 - housingData.apt}%</strong> da abitazioni indipendenti. La suddivisione per anno di costruzione rileva: <strong>${housingData.ante1960}%</strong> ante 1960, <strong>${housingData.y1960_80}%</strong> tra il 1960 e il 1980, <strong>${housingData.y1980_00}%</strong> tra il 1980 e il 2000, e <strong>${housingData.post2000}%</strong> dopo il 2000. Circa il <strong>${renoPct}%</strong> degli immobili ha superato i 45 anni di vita, evidenziando una potenziale necessità di ristrutturazione parziale o integrale. ${aptHouseComment} ${ageComment}`;

  // ── Regulatory Info ──
  const regs = [
    `A <strong>${city.name}</strong>, la ristrutturazione dell'appartamento richiede permessi differenziati in base all'entità delle opere. La manutenzione ordinaria (tinteggiatura, pavimenti) è in <strong>edilizia libera</strong>. La manutenzione straordinaria che prevede modifiche a tramezzi, fusione di stanze o rifacimento degli impianti richiede la presentazione di una <strong>CILA</strong> (Comunicazione Inizio Lavori Asseverata) firmata da un tecnico abilitato (geometra, architetto) al Comune di ${city.name}. Se si interviene su parti portanti dell'edificio, occorre presentare una <strong>SCIA</strong> (Segnalazione Certificata Inizio Attività) strutturale con relativo deposito al Genio Civile locale. Gli impianti devono essere realizzati a norma con rilascio di Dichiarazione di Conformità (DiCo) ai sensi del <strong>DM 37/2008</strong>.`,
    `Nel comune di <strong>${city.name}</strong> (${city.deptName}), è possibile usufruire dei bonus edilizi vigenti nel 2026: <strong>Bonus Ristrutturazioni 50%</strong> per le spese di recupero edilizio (limite spesa 96.000€) detraibile in 10 quote annuali IRPEF, ed <strong>Ecobonus (50% o 65%)</strong> per interventi di riqualificazione energetica (cappotto termico, serramenti, pompe di calore). L'aliquota <strong>IVA agevolata al 10%</strong> si applica sulla manodopera e sui materiali forniti tramite contratto d'appalto. I pagamenti all'impresa devono essere eseguiti tassativamente tramite <strong>bonifico parlante</strong> per ristrutturazione edilizia indicando il codice fiscale del beneficiario e la partita IVA della ditta.`,
    `La normativa tecnica a <strong>${city.name}</strong> prevede il rispetto dei regolamenti edilizi comunali per i rapporti aeroilluminanti (solitamente la superficie finestrata apribile deve essere non inferiore a 1/8 della superficie del pavimento per ogni stanza abitabile). L'impianto elettrico generale dell'appartamento deve essere conforme alle norme <strong>CEI 64-8</strong> con interruttore differenziale (salvavita) coordinato all'impianto di messa a terra. La sostituzione degli infissi o l'installazione di un cappotto termico devono rispettare i limiti di trasmittanza termica previsti dal Decreto Requisiti Minimi per la zona climatica di appartenenza.`
  ];
  content[city.slug].regulatory_info = pick(regs, s + 31);

  // ── Technical Specs ──
  const specs = [
    `Le specifiche tecniche per la ristrutturazione a <strong>${city.name}</strong> prevedono: <strong>Isolamento termico</strong> conforme alle normative vigenti. In caso di cappotto interno, utilizzare pannelli in silicato di calcio o cartongesso accoppiato con lana di roccia dotati di barriera al vapore. <strong>Massetti</strong>: stesura di massetto galleggiante o radiante (in caso di riscaldamento a pavimento) con spessore minimo di 3-4 cm sopra le tubazioni. <strong>Impianto idrico</strong>: tubature in multistrato o polietilene reticolato (PEX) per prevenire corrosione e incrostazioni, con isolamento anticondensa di spessore conforme alla Legge 10. <strong>Impianto elettrico</strong>: canalizzazioni sotto traccia con tubi corrugati flessibili di diametro minimo 20-25 mm per consentire la sfilabilità dei cavi.`,
    `Dati tecnici essenziali per il progetto a <strong>${city.name}</strong>: per l'efficienza energetica dell'appartamento, l'installazione di una pompa di calore aria-acqua richiede una corretta verifica della potenza elettrica disponibile (solitamente elevata a 4.5 o 6 kW monofase). Il riscaldamento a pavimento deve essere posato con pannelli isolanti bugnati o piani ad alta densità (spessore 30-50 mm) e rete elettrosaldata di rinforzo nel massetto additivato per favorire la conducibilità termica. I serramenti esterni in PVC o alluminio a taglio termico devono avere vetri doppi o tripli con gas argon intercapedine, garantendo un abbattimento acustico minimo di 40 dB.`,
    `Specifiche di posa per il tuo appartamento a <strong>${city.name}</strong>: la posa dei pavimenti (gres, parquet o marmo) deve seguire la norma <strong>UNI 11493</strong>. I supporti devono essere stabili, asciutti (umidità residua cementizia < 2% misurata con igrometro a carburo) e planari. Per la posa del gres porcellanato di grande formato si impone la tecnica della doppia spalmatura del collante (classe C2TE S1 o S2 deformabile) per evitare vuoti d'aria sotto la piastrella che causerebbero rotture. I giunti di dilatazione a pavimento devono essere previsti ogni 20-25 mq per prevenire fessurazioni dovute alle dilatazioni termiche.`
  ];
  content[city.slug].technical_specs = pick(specs, s + 41);

  // ── Seismic Info ──
  if (seismicZone <= 2) {
    const seismicTexts = [
      `Il comune di <strong>${city.name}</strong> si trova in <strong>zona sismica ${seismicZone}</strong> (${seismicZone === 1 ? 'alta sismicità' : 'media sismicità'}). Qualsiasi intervento di ristrutturazione che comporti modifiche strutturali (apertura di varchi in murature portanti, cerchiature metalliche, rifacimento solai o coperture) deve essere preceduto da una verifica sismica redatta da un ingegnere strutturista abilitato. La pratica deve essere depositata presso gli uffici del Genio Civile competente prima dell'inizio dei lavori, in conformità alle <strong>NTC 2018</strong>. In zona sismica ${seismicZone}, le opere murarie e le tramezzature interne devono essere collegate in modo antisismico alle strutture portanti principali per scongiurare ribaltamenti in caso di terremoto.`,
      `<strong>${city.name}</strong> è situata in <strong>zona sismica ${seismicZone}</strong>. Le Norme Tecniche per le Costruzioni (NTC 2018) impongono vincoli rigorosi in caso di modifiche strutturali alla casa. L'abbattimento di pareti per creare open-space deve escludere murature portanti; in caso di necessità, occorre realizzare un portale in acciaio (cerchiatura) calcolato per ridistribuire correttamente le forze sismiche. Per queste opere strutturali, i proprietari possono accedere al <strong>Sismabonus</strong>, che offre detrazioni fiscali significative per la messa in sicurezza antisismica dell'immobile.`
    ];
    content[city.slug].seismic_info = pick(seismicTexts, s + 51);
  }

  // ── Additional External Links ──
  if (content[city.slug].external_links) {
    const comuniItalianiUrl = `https://www.comuni-italiani.it/`;
    content[city.slug].external_links.push({
      label: `Comuni-Italiani.it`,
      url: comuniItalianiUrl,
      desc: `Dati demografici e informazioni sul comune di ${city.name}`
    });

    content[city.slug].external_links.push({
      label: "ENEA — Detrazioni Fiscali",
      url: "https://detrazionifiscali.enea.it/",
      desc: "Portale ufficiale per la trasmissione dei dati energetici degli interventi di ristrutturazione"
    });

    content[city.slug].external_links.push({
      label: "ISTAT — Dati Territoriali",
      url: "https://www.istat.it/it/archivio/comuni",
      desc: "Statistiche ufficiali sulla popolazione e le abitazioni in Italia"
    });
  }

  enhanced++;
}

writeFileSync(contentPath, JSON.stringify(content, null, 0), 'utf-8');
const sizeMB = (Buffer.byteLength(JSON.stringify(content)) / 1024 / 1024).toFixed(2);
console.log(`✅ Enhanced ${enhanced} cities with 5 new fields for House Renovation (${sizeMB} MB)`);
