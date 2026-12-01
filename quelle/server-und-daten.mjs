// SOZIALVERSICHERUNG-CHALLENGE – gebündelte Ein-Datei-Version (automatisch erzeugt mit build-bundle.mjs). Start: node server.js
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// dist/embedded.mjs
globalThis.__SVC_FILES = /*__BROWSER_DATEIEN__*/;

// server/server.js
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

// server/game.js
import { randomBytes, randomInt } from "node:crypto";

// public/js/data/questions.js
var questions_exports = {};
__export(questions_exports, {
  LEVEL_LABEL: () => LEVEL_LABEL,
  QUESTIONS: () => QUESTIONS,
  QUESTION_BY_ID: () => QUESTION_BY_ID,
  TYPE_LABEL: () => TYPE_LABEL
});
var TF = ["Wahr", "Falsch"];
var QUESTIONS = [
  // ───────────── A. Unfallversicherung ─────────────
  {
    id: "uv01",
    topic: "uv",
    type: "mc",
    level: 1,
    q: "Wer zahlt die Beiträge zur gesetzlichen Unfallversicherung für Arbeitnehmer?",
    options: [
      "Allein der Arbeitgeber",
      "Arbeitnehmer und Arbeitgeber je zur Hälfte",
      "Allein der Arbeitnehmer",
      "Der Staat vollständig aus Steuermitteln"
    ],
    answer: 0,
    explanation: "Die Beiträge zur gesetzlichen Unfallversicherung trägt allein der Arbeitgeber. Ihre Höhe richtet sich vor allem nach der Lohnsumme und der Gefahrklasse des Betriebs. Auf der Gehaltsabrechnung taucht deshalb kein Arbeitnehmeranteil zur Unfallversicherung auf."
  },
  {
    id: "uv02",
    topic: "uv",
    type: "mc",
    level: 1,
    q: "Welche Einrichtung ist Träger der Unfallversicherung für die Beschäftigten eines Industriebetriebs?",
    options: [
      "Die Krankenkasse des Beschäftigten",
      "Die zuständige Berufsgenossenschaft",
      "Die Bundesagentur für Arbeit",
      "Die Deutsche Rentenversicherung"
    ],
    answer: 1,
    explanation: "Für Unternehmen der gewerblichen Wirtschaft sind die Berufsgenossenschaften zuständig. Sie sind nach Branchen gegliedert, z. B. die BG Holz und Metall. Für den öffentlichen Dienst sind die Unfallkassen zuständig."
  },
  {
    id: "uv03",
    topic: "uv",
    type: "case",
    level: 2,
    q: "Lisa fährt morgens auf dem direkten Weg von ihrer Wohnung zum Ausbildungsbetrieb. Unterwegs stürzt sie mit dem Fahrrad und verletzt sich. Wie ist der Unfall einzuordnen?",
    options: [
      "Als Freizeitunfall – zuständig ist die Krankenversicherung",
      "Als Privatunfall, weil er außerhalb des Betriebsgeländes passiert ist",
      "Als Wegeunfall – zuständig ist die gesetzliche Unfallversicherung",
      "Als Arbeitsunfall nur dann, wenn Lisa mit dem Auto gefahren wäre"
    ],
    answer: 2,
    explanation: "Der unmittelbare Weg zwischen Wohnung und Arbeits- oder Ausbildungsstätte ist gesetzlich unfallversichert. Es spielt keine Rolle, welches Verkehrsmittel benutzt wird. Lisas Unfall ist daher ein Wegeunfall, für den die Berufsgenossenschaft zuständig ist."
  },
  {
    id: "uv04",
    topic: "uv",
    type: "case",
    level: 2,
    q: "Tom fährt nach der Arbeit nicht direkt nach Hause, sondern zuerst ins Fitnessstudio. Beim Training verletzt er sich an der Schulter. Wer ist für die Behandlung zuständig?",
    options: [
      "Die gesetzliche Unfallversicherung, weil Tom auf dem Heimweg war",
      "Die Arbeitslosenversicherung",
      "Die Pflegeversicherung",
      "Die Krankenversicherung, weil es sich um einen Freizeitunfall handelt"
    ],
    answer: 3,
    explanation: "Das Training im Fitnessstudio ist eine private Tätigkeit. Während dieser Zeit ist der versicherte Heimweg unterbrochen. Der Unfall ist ein Freizeitunfall, die Behandlung übernimmt die Krankenversicherung."
  },
  {
    id: "uv05",
    topic: "uv",
    type: "mc",
    level: 3,
    q: "Welcher Umweg auf dem Weg zur Arbeit ist in der Regel ebenfalls durch die gesetzliche Unfallversicherung geschützt?",
    options: [
      "Ein Umweg, um das eigene Kind wegen der Berufstätigkeit in die Kita zu bringen",
      "Ein Umweg zum Supermarkt, um für das Wochenende einzukaufen",
      "Ein Umweg zum Friseur",
      "Ein Umweg, um mit Freunden einen Kaffee zu trinken"
    ],
    answer: 0,
    explanation: "Nach § 8 SGB VII sind Umwege versichert, um Kinder wegen der beruflichen Tätigkeit in fremde Obhut zu geben (z. B. Kita), sowie Umwege bei Fahrgemeinschaften. Private Erledigungen wie Einkaufen oder Friseurbesuche sind nicht versichert."
  },
  {
    id: "uv06",
    topic: "uv",
    type: "tf",
    level: 1,
    q: "Wahr oder falsch? „Auszubildende sind ab dem ersten Tag ihrer Ausbildung gesetzlich unfallversichert.“",
    options: TF,
    answer: 0,
    explanation: "Wahr. Der Unfallversicherungsschutz besteht kraft Gesetzes ab Beginn der Beschäftigung bzw. Ausbildung. Es gibt keine Wartezeit, und Auszubildende müssen nichts selbst beantragen."
  },
  {
    id: "uv07",
    topic: "uv",
    type: "mc",
    level: 2,
    q: "Was ist eine Berufskrankheit im Sinne der gesetzlichen Unfallversicherung?",
    options: [
      "Jede Krankheit, die während der Arbeitszeit auftritt",
      "Eine Krankheit, die durch die berufliche Tätigkeit verursacht wurde und in der Berufskrankheiten-Verordnung aufgeführt ist",
      "Eine Erkältung, mit der man sich bei Kollegen angesteckt hat",
      "Jede Krankheit, wegen der man länger als sechs Wochen arbeitsunfähig ist"
    ],
    answer: 1,
    explanation: "Berufskrankheiten sind Krankheiten, die durch die versicherte Tätigkeit verursacht werden und in der Berufskrankheiten-Verordnung (BKV) stehen, z. B. Lärmschwerhörigkeit oder bestimmte Hauterkrankungen. Eine gewöhnliche Erkältung ist keine Berufskrankheit."
  },
  {
    id: "uv08",
    topic: "uv",
    type: "mc",
    level: 2,
    q: "Welche Aufgabe gehört zur Prävention der Berufsgenossenschaften?",
    options: [
      "Die Auszahlung von Arbeitslosengeld",
      "Die Festlegung des Rentenniveaus",
      "Der Erlass von Unfallverhütungsvorschriften sowie die Beratung und Überwachung der Betriebe",
      "Die Ausgabe der elektronischen Gesundheitskarte"
    ],
    answer: 2,
    explanation: "Prävention ist die wichtigste Aufgabe der Unfallversicherung. Die Berufsgenossenschaften erlassen Unfallverhütungsvorschriften, beraten und schulen Betriebe und überwachen den Arbeitsschutz vor Ort."
  },
  {
    id: "uv09",
    topic: "uv",
    type: "mc",
    level: 2,
    q: "Welche Leistung erhält eine Versicherte nach einem Arbeitsunfall NICHT von der gesetzlichen Unfallversicherung?",
    options: [
      "Heilbehandlung durch einen Durchgangsarzt",
      "Verletztengeld nach dem Ende der Entgeltfortzahlung",
      "Eine Umschulung, wenn sie ihren Beruf nicht mehr ausüben kann",
      "Schmerzensgeld"
    ],
    answer: 3,
    explanation: "Die gesetzliche Unfallversicherung zahlt kein Schmerzensgeld. Sie übernimmt Heilbehandlung, Verletztengeld, Leistungen zur Teilhabe am Arbeitsleben (z. B. Umschulung) und gegebenenfalls eine Verletztenrente."
  },
  {
    id: "uv10",
    topic: "uv",
    type: "mc",
    level: 3,
    q: "Unter welcher Voraussetzung zahlt die gesetzliche Unfallversicherung eine Verletztenrente?",
    options: [
      "Wenn die Erwerbsfähigkeit über die 26. Woche nach dem Versicherungsfall hinaus um mindestens 20 % gemindert ist",
      "Sobald der Versicherte nach dem Unfall einen Tag arbeitsunfähig ist",
      "Nur wenn der Arbeitgeber den Unfall verschuldet hat",
      "Erst wenn der Versicherte die Regelaltersgrenze erreicht hat"
    ],
    answer: 0,
    explanation: "Eine Verletztenrente gibt es, wenn die Minderung der Erwerbsfähigkeit (MdE) über die 26. Woche nach dem Versicherungsfall hinaus mindestens 20 % beträgt. Auf ein Verschulden des Arbeitgebers kommt es nicht an."
  },
  {
    id: "uv11",
    topic: "uv",
    type: "case",
    level: 2,
    q: "Ein Auszubildender verletzt sich im Betrieb an der Hand und ist voraussichtlich eine Woche arbeitsunfähig. Was muss der Ausbildungsbetrieb tun?",
    options: [
      "Er muss nichts tun, weil der Azubi selbst zuständig ist",
      "Er muss eine Unfallanzeige an die Berufsgenossenschaft erstatten",
      "Er muss den Unfall nur der Bundesagentur für Arbeit melden",
      "Er muss den Unfall nur der Rentenversicherung melden"
    ],
    answer: 1,
    explanation: "Führt ein Arbeitsunfall zu einer Arbeitsunfähigkeit von mehr als drei Tagen, muss der Arbeitgeber innerhalb von drei Tagen nach Kenntnis eine Unfallanzeige an den Unfallversicherungsträger (hier die Berufsgenossenschaft) erstatten."
  },
  {
    id: "uv12",
    topic: "uv",
    type: "case",
    level: 1,
    q: "Eine Auszubildende bricht sich am Wochenende beim Fußballspielen im Verein das Bein. Wer übernimmt die Behandlungskosten?",
    options: [
      "Die gesetzliche Unfallversicherung",
      "Der Ausbildungsbetrieb",
      "Die gesetzliche Krankenversicherung",
      "Die Rentenversicherung"
    ],
    answer: 2,
    explanation: "Das Fußballspielen im Verein ist eine private Freizeittätigkeit. Für Freizeitunfälle ist die Krankenversicherung zuständig. Die Unfallversicherung greift nur bei Arbeits- und Wegeunfällen sowie Berufskrankheiten."
  },
  {
    id: "uv13",
    topic: "uv",
    type: "match",
    level: 1,
    q: "Zuordnung: Welche Kombination aus Versicherungszweig und Träger ist richtig?",
    options: [
      "Arbeitslosenversicherung – Krankenkasse",
      "Rentenversicherung – Bundesagentur für Arbeit",
      "Pflegeversicherung – Berufsgenossenschaft",
      "Unfallversicherung – Berufsgenossenschaft"
    ],
    answer: 3,
    explanation: "Träger der Unfallversicherung sind die Berufsgenossenschaften und Unfallkassen. Die Arbeitslosenversicherung gehört zur Bundesagentur für Arbeit, die Rentenversicherung zur Deutschen Rentenversicherung und die Pflegeversicherung zu den Pflegekassen bei den Krankenkassen."
  },
  // ───────────── B. Rentenversicherung ─────────────
  {
    id: "rv01",
    topic: "rv",
    type: "mc",
    level: 1,
    q: "Wie hoch ist der Beitragssatz zur gesetzlichen Rentenversicherung im Jahr 2026?",
    options: ["18,6 %", "14,6 %", "3,6 %", "2,6 %"],
    answer: 0,
    explanation: "Der Beitragssatz zur Rentenversicherung beträgt 2026 18,6 %. Arbeitnehmer und Arbeitgeber zahlen jeweils 9,3 %. 14,6 % ist der allgemeine Beitragssatz der Krankenversicherung, 3,6 % der der Pflegeversicherung und 2,6 % der der Arbeitslosenversicherung."
  },
  {
    id: "rv02",
    topic: "rv",
    type: "mc",
    level: 2,
    q: "Was bedeutet das Umlageverfahren in der gesetzlichen Rentenversicherung?",
    options: [
      "Jeder Versicherte spart auf einem eigenen Konto am Kapitalmarkt für seine Rente.",
      "Die Beiträge der heute Beschäftigten werden direkt für die Renten der heutigen Rentner verwendet.",
      "Der Arbeitgeber zahlt die Rente seiner ehemaligen Beschäftigten allein.",
      "Die Renten werden vollständig aus Steuermitteln bezahlt."
    ],
    answer: 1,
    explanation: "Im Umlageverfahren werden die laufenden Einnahmen direkt für die laufenden Renten ausgegeben („Generationenvertrag“). Ein persönliches Sparkonto gibt es nicht. Ergänzend zahlt der Bund Zuschüsse aus Steuermitteln."
  },
  {
    id: "rv03",
    topic: "rv",
    type: "mc",
    level: 1,
    q: "Mit welchem Alter erreichen Versicherte, die 1964 oder später geboren sind, die Regelaltersgrenze?",
    options: ["Mit 63 Jahren", "Mit 65 Jahren", "Mit 67 Jahren", "Mit 70 Jahren"],
    answer: 2,
    explanation: "Die Regelaltersgrenze wird schrittweise von 65 auf 67 Jahre angehoben. Für alle, die 1964 oder später geboren sind, liegt sie bei 67 Jahren. Eine frühere Altersrente ist unter bestimmten Voraussetzungen möglich, meist aber mit Abschlägen."
  },
  {
    id: "rv04",
    topic: "rv",
    type: "mc",
    level: 2,
    q: "Welche Mindestversicherungszeit (allgemeine Wartezeit) ist für die Regelaltersrente erforderlich?",
    options: ["1 Jahr", "15 Jahre", "45 Jahre", "5 Jahre"],
    answer: 3,
    explanation: "Für die Regelaltersrente muss die allgemeine Wartezeit von fünf Jahren erfüllt sein. Dazu zählen z. B. Beitragszeiten aus Beschäftigung und Kindererziehungszeiten. 45 Jahre sind für die Altersrente für besonders langjährig Versicherte nötig."
  },
  {
    id: "rv05",
    topic: "rv",
    type: "mc",
    level: 3,
    q: "Wann liegt nach dem Gesetz eine volle Erwerbsminderung vor?",
    options: [
      "Wenn jemand wegen Krankheit oder Behinderung auf nicht absehbare Zeit weniger als drei Stunden täglich auf dem allgemeinen Arbeitsmarkt arbeiten kann",
      "Wenn jemand nur noch in seinem bisherigen Beruf nicht mehr arbeiten kann",
      "Wenn jemand länger als ein Jahr arbeitslos ist",
      "Wenn jemand älter als 60 Jahre ist und häufig krank wird"
    ],
    answer: 0,
    explanation: "Voll erwerbsgemindert ist, wer auf nicht absehbare Zeit weniger als drei Stunden täglich auf dem allgemeinen Arbeitsmarkt arbeiten kann. Bei drei bis unter sechs Stunden liegt eine teilweise Erwerbsminderung vor. Zusätzlich müssen versicherungsrechtliche Voraussetzungen erfüllt sein."
  },
  {
    id: "rv06",
    topic: "rv",
    type: "mc",
    level: 1,
    q: "Welche Rente gehört zu den Hinterbliebenenrenten?",
    options: [
      "Die Altersrente für langjährig Versicherte",
      "Die Waisenrente",
      "Die Erwerbsminderungsrente",
      "Die Verletztenrente"
    ],
    answer: 1,
    explanation: "Hinterbliebenenrenten werden nach dem Tod eines Versicherten gezahlt. Dazu gehören Witwen- und Witwerrente, Waisenrente und Erziehungsrente. Die Verletztenrente ist eine Leistung der Unfallversicherung."
  },
  {
    id: "rv07",
    topic: "rv",
    type: "tf",
    level: 2,
    q: "Wahr oder falsch? „In der gesetzlichen Rentenversicherung bekommt jeder Rentner genau die Beiträge zurück, die er selbst eingezahlt hat.“",
    options: TF,
    answer: 1,
    explanation: "Falsch. Im Umlageverfahren werden die Beiträge sofort für die laufenden Renten ausgegeben. Durch die eigenen Beiträge erwirbt man Entgeltpunkte und damit einen Anspruch auf eine spätere Rente – aber keine Rückzahlung der eigenen Beiträge."
  },
  {
    id: "rv08",
    topic: "rv",
    type: "case",
    level: 2,
    q: "Ein Auszubildender verdient 1.000 € brutto im Monat. Wie hoch ist sein Arbeitnehmeranteil zur Rentenversicherung im Jahr 2026?",
    options: ["186,00 €", "73,00 €", "93,00 €", "46,50 €"],
    answer: 2,
    explanation: "Der Beitragssatz beträgt 18,6 %, davon trägt der Arbeitnehmer die Hälfte: 9,3 % von 1.000 € = 93,00 €. Der Ausbildungsbetrieb zahlt zusätzlich ebenfalls 93,00 €. Zusammen sind es 186,00 €."
  },
  {
    id: "rv09",
    topic: "rv",
    type: "mc",
    level: 3,
    q: "Wovon hängt die Höhe der eigenen Altersrente im Wesentlichen ab?",
    options: [
      "Vom Vermögen, das man bei Rentenbeginn besitzt",
      "Von der Zahl der Arbeitgeber, bei denen man beschäftigt war",
      "Von der Steuerklasse im letzten Berufsjahr",
      "Von der Höhe des versicherten Verdienstes und der Zahl der Versicherungsjahre"
    ],
    answer: 3,
    explanation: "Die Rente wird aus Entgeltpunkten berechnet. Wer ein Jahr lang das Durchschnittsentgelt verdient, erhält einen Entgeltpunkt. Je höher der Verdienst und je länger man versichert ist, desto mehr Entgeltpunkte und desto höher die Rente. Hinzu kommen der aktuelle Rentenwert und gegebenenfalls Abschläge."
  },
  {
    id: "rv10",
    topic: "rv",
    type: "mc",
    level: 2,
    q: "Warum belastet der demografische Wandel die gesetzliche Rentenversicherung besonders stark?",
    options: [
      "Weil immer weniger Beitragszahler immer mehr Rentnern gegenüberstehen",
      "Weil die Arbeitgeber keine Rentenbeiträge mehr zahlen",
      "Weil die Renten seit Jahren nicht mehr erhöht werden",
      "Weil Rentner ihre Rente selbst finanzieren müssen"
    ],
    answer: 0,
    explanation: "Im Umlageverfahren finanzieren die Beschäftigten die laufenden Renten. Durch niedrige Geburtenraten und eine steigende Lebenserwartung kommen immer weniger Beitragszahler auf einen Rentner. Das setzt Beitragssatz und Rentenniveau unter Druck."
  },
  {
    id: "rv11",
    topic: "rv",
    type: "tf",
    level: 2,
    q: "Wahr oder falsch? „Die Deutsche Rentenversicherung zahlt auch Leistungen zur medizinischen Rehabilitation, damit Versicherte erwerbsfähig bleiben.“",
    options: TF,
    answer: 0,
    explanation: "Wahr. Nach dem Grundsatz „Reha vor Rente“ finanziert die Rentenversicherung z. B. medizinische Reha-Maßnahmen und berufliche Rehabilitation. So soll eine Erwerbsminderungsrente möglichst vermieden werden."
  },
  {
    id: "rv12",
    topic: "rv",
    type: "mc",
    level: 3,
    q: "Was regelt die „Haltelinie“ beim Rentenniveau, die mit dem Rentenpaket 2025 verlängert wurde?",
    options: [
      "Der Beitragssatz darf nie über 18,6 % steigen.",
      "Das Rentenniveau soll bis 2031 nicht unter 48 % sinken.",
      "Die Regelaltersgrenze bleibt dauerhaft bei 65 Jahren.",
      "Die Renten steigen jedes Jahr um genau 48 €."
    ],
    answer: 1,
    explanation: "Das Rentenniveau beschreibt – vereinfacht – das Verhältnis einer Standardrente (45 Jahre Durchschnittsverdienst) zum Durchschnittsverdienst, jeweils nach Abzug der Sozialbeiträge und vor Steuern. Mit dem Rentenpaket 2025 wurde festgelegt, dass es bis 2031 nicht unter 48 % sinken soll."
  },
  {
    id: "rv13",
    topic: "rv",
    type: "match",
    level: 2,
    q: "Zuordnung: Welche Kombination aus Rentenart und Anlass ist richtig?",
    options: [
      "Waisenrente – der Versicherte erreicht die Regelaltersgrenze",
      "Altersrente – ein Kind verliert einen Elternteil",
      "Erwerbsminderungsrente – eine Versicherte kann wegen Krankheit nur noch weniger als drei Stunden täglich arbeiten",
      "Witwenrente – ein Unfall auf dem Arbeitsweg"
    ],
    answer: 2,
    explanation: "Die Erwerbsminderungsrente wird gezahlt, wenn jemand aus gesundheitlichen Gründen nur noch eingeschränkt arbeiten kann. Waisenrente gibt es nach dem Tod eines Elternteils, Altersrente bei Erreichen der Altersgrenze und Witwenrente nach dem Tod des Ehepartners."
  },
  // ───────────── C. Krankenversicherung ─────────────
  {
    id: "kv01",
    topic: "kv",
    type: "mc",
    level: 1,
    q: "Wie hoch ist der allgemeine Beitragssatz der gesetzlichen Krankenversicherung (ohne Zusatzbeitrag)?",
    options: ["18,6 %", "2,9 %", "7,3 %", "14,6 %"],
    answer: 3,
    explanation: "Der allgemeine Beitragssatz beträgt 14,6 %. Arbeitnehmer und Arbeitgeber zahlen jeweils 7,3 %. Hinzu kommt der kassenindividuelle Zusatzbeitrag (Durchschnitt 2026: 2,9 %), der ebenfalls je zur Hälfte geteilt wird."
  },
  {
    id: "kv02",
    topic: "kv",
    type: "mc",
    level: 2,
    q: "Was besagt das Solidaritätsprinzip in der gesetzlichen Krankenversicherung?",
    options: [
      "Der Beitrag richtet sich nach dem Einkommen, die Leistungen nach dem medizinischen Bedarf.",
      "Der Beitrag richtet sich nach dem Gesundheitszustand.",
      "Jeder erhält nur so viele Leistungen, wie er selbst eingezahlt hat.",
      "Ältere Versicherte zahlen grundsätzlich höhere Beiträge als jüngere."
    ],
    answer: 0,
    explanation: "Im Solidaritätsprinzip zahlt jeder einen Beitrag nach seinem Einkommen. Behandelt wird jeder nach seinem medizinischen Bedarf. Gesunde tragen Kranke, Gutverdienende tragen Geringverdienende mit."
  },
  {
    id: "kv03",
    topic: "kv",
    type: "mc",
    level: 2,
    q: "Was versteht man unter dem Sachleistungsprinzip?",
    options: [
      "Der Patient bezahlt die Arztrechnung und lässt sie sich später erstatten.",
      "Versicherte erhalten die Behandlung gegen Vorlage der Gesundheitskarte, ohne selbst in Vorleistung zu gehen. Arzt oder Krankenhaus rechnen mit der Krankenkasse ab.",
      "Die Krankenkasse überweist jedem Versicherten jährlich eine Pauschale.",
      "Die Krankenkasse übernimmt nur Sachspenden, aber keine Behandlungen."
    ],
    answer: 1,
    explanation: "Beim Sachleistungsprinzip erhalten gesetzlich Versicherte die Leistung direkt. Abgerechnet wird zwischen Leistungserbringer und Krankenkasse. Das Zahlen und spätere Erstatten beschreibt dagegen das Kostenerstattungsprinzip der privaten Krankenversicherung."
  },
  {
    id: "kv04",
    topic: "kv",
    type: "case",
    level: 2,
    q: "Max ist seit einem Jahr in der Ausbildung. Er ist drei Wochen lang krank und arbeitsunfähig. Wer zahlt in dieser Zeit seine Ausbildungsvergütung?",
    options: [
      "Die Krankenkasse zahlt ab dem ersten Tag Krankengeld.",
      "Die Bundesagentur für Arbeit",
      "Der Ausbildungsbetrieb im Rahmen der Entgeltfortzahlung",
      "Niemand – Max erhält in dieser Zeit kein Geld."
    ],
    answer: 2,
    explanation: "Bei Arbeitsunfähigkeit zahlt der Arbeitgeber bzw. Ausbildungsbetrieb das Entgelt bis zu sechs Wochen weiter (Entgeltfortzahlung). Erst danach zahlt die Krankenkasse Krankengeld."
  },
  {
    id: "kv05",
    topic: "kv",
    type: "mc",
    level: 2,
    q: "Ab wann zahlt die Krankenkasse Arbeitnehmern bei derselben Krankheit in der Regel Krankengeld?",
    options: [
      "Ab dem ersten Tag der Arbeitsunfähigkeit",
      "Ab der dritten Woche der Arbeitsunfähigkeit",
      "Nur bei einem Krankenhausaufenthalt",
      "Ab der 7. Woche, nach dem Ende der Entgeltfortzahlung"
    ],
    answer: 3,
    explanation: "In den ersten sechs Wochen zahlt der Arbeitgeber das Entgelt weiter. Danach gibt es Krankengeld von der Krankenkasse: 70 % des Bruttoentgelts, höchstens 90 % des Nettoentgelts."
  },
  {
    id: "kv06",
    topic: "kv",
    type: "mc",
    level: 2,
    q: "Wer kann in der gesetzlichen Krankenversicherung beitragsfrei familienversichert sein?",
    options: [
      "Kinder und Ehepartner eines Mitglieds, wenn sie kein oder nur ein geringes eigenes Einkommen haben",
      "Alle Personen, die im selben Haushalt wohnen",
      "Die Eltern eines Mitglieds",
      "Auszubildende, die eine Ausbildungsvergütung erhalten"
    ],
    answer: 0,
    explanation: "Familienversichert sein können Ehe- bzw. eingetragene Lebenspartner und Kinder eines Mitglieds, wenn ihr eigenes Einkommen bestimmte Grenzen nicht überschreitet. Auszubildende mit Ausbildungsvergütung sind selbst pflichtversichert."
  },
  {
    id: "kv07",
    topic: "kv",
    type: "mc",
    level: 3,
    q: "Wonach richtet sich der Beitrag in der privaten Krankenversicherung (PKV) hauptsächlich?",
    options: [
      "Nach der Höhe des Einkommens",
      "Nach Eintrittsalter, Gesundheitszustand und gewähltem Leistungsumfang",
      "Nach der Zahl der Kinder, die beitragsfrei mitversichert sind",
      "Nach dem gesetzlichen Beitragssatz von 14,6 %"
    ],
    answer: 1,
    explanation: "In der PKV gilt das Äquivalenzprinzip: Der Beitrag richtet sich nach dem persönlichen Risiko (Eintrittsalter, Vorerkrankungen) und dem gewählten Tarif. Eine beitragsfreie Familienversicherung gibt es nicht – jede Person braucht einen eigenen Vertrag."
  },
  {
    id: "kv08",
    topic: "kv",
    type: "mc",
    level: 3,
    q: "Welche Arbeitnehmer können 2026 grundsätzlich von der gesetzlichen in die private Krankenversicherung wechseln?",
    options: [
      "Alle Auszubildenden",
      "Alle Arbeitnehmer über 30 Jahre",
      "Arbeitnehmer, deren regelmäßiges Jahresarbeitsentgelt über der Versicherungspflichtgrenze von 77.400 € liegt",
      "Alle Arbeitnehmer, deren Krankenkasse den Zusatzbeitrag erhöht"
    ],
    answer: 2,
    explanation: "Arbeitnehmer sind versicherungsfrei, wenn ihr regelmäßiges Jahresarbeitsentgelt die Versicherungspflichtgrenze (2026: 77.400 €) überschreitet. Dann können sie in die PKV wechseln. Bei einer Erhöhung des Zusatzbeitrags kann man dagegen nur die gesetzliche Krankenkasse wechseln."
  },
  {
    id: "kv09",
    topic: "kv",
    type: "mc",
    level: 1,
    q: "Welche Leistung gehört NICHT zu den Leistungen der gesetzlichen Krankenversicherung?",
    options: [
      "Krankenhausbehandlung",
      "Vorsorge- und Früherkennungsuntersuchungen",
      "Verschreibungspflichtige Arzneimittel",
      "Pflegegeld für die häusliche Pflege durch Angehörige"
    ],
    answer: 3,
    explanation: "Pflegegeld ist eine Leistung der Pflegeversicherung. Krankenhausbehandlung, Vorsorgeuntersuchungen und verschreibungspflichtige Arzneimittel gehören zu den Leistungen der Krankenversicherung."
  },
  {
    id: "kv10",
    topic: "kv",
    type: "tf",
    level: 2,
    q: "Wahr oder falsch? „Der Zusatzbeitrag zur Krankenversicherung wird – wie der allgemeine Beitrag – je zur Hälfte von Arbeitnehmer und Arbeitgeber getragen.“",
    options: TF,
    answer: 0,
    explanation: "Wahr. Seit 2019 wird auch der Zusatzbeitrag wieder paritätisch, also je zur Hälfte, von Arbeitnehmer und Arbeitgeber finanziert."
  },
  {
    id: "kv11",
    topic: "kv",
    type: "mc",
    level: 2,
    q: "Was ist der Gesundheitsfonds?",
    options: [
      "Ein privates Sparkonto für Arztrechnungen",
      "Die zentrale Sammelstelle, in die die Beiträge und ein Bundeszuschuss fließen und aus der die Krankenkassen Zuweisungen erhalten",
      "Ein Fonds der Pharmaindustrie zur Forschung",
      "Die Rücklage der privaten Krankenversicherungen"
    ],
    answer: 1,
    explanation: "Alle Beiträge zur gesetzlichen Krankenversicherung fließen in den Gesundheitsfonds. Zusammen mit einem Bundeszuschuss aus Steuermitteln werden daraus Zuweisungen an die Krankenkassen gezahlt – abhängig u. a. von Alter und Krankheitsrisiko der Versicherten."
  },
  {
    id: "kv12",
    topic: "kv",
    type: "case",
    level: 3,
    q: "Anna (20) ist gesetzlich versichert. Sie bekommt ein verschreibungspflichtiges Medikament, das 40 € kostet. Wie hoch ist ihre gesetzliche Zuzahlung in der Regel?",
    options: ["4 €", "10 €", "5 €", "0 €"],
    answer: 2,
    explanation: "Die Zuzahlung beträgt 10 % des Preises, mindestens 5 € und höchstens 10 €. 10 % von 40 € wären 4 €. Weil das unter dem Mindestbetrag liegt, zahlt Anna 5 €. Ausnahmen gelten z. B. für Versicherte unter 18 Jahren oder bei einer Befreiung."
  },
  {
    id: "kv13",
    topic: "kv",
    type: "match",
    level: 2,
    q: "Zuordnung: Welche Kombination ist richtig?",
    options: [
      "GKV – Beitrag nach Gesundheitszustand; PKV – Beitrag nach Einkommen",
      "GKV – Kostenerstattungsprinzip; PKV – Sachleistungsprinzip",
      "GKV – keine Familienversicherung; PKV – beitragsfreie Familienversicherung",
      "GKV – Sachleistungsprinzip; PKV – Kostenerstattungsprinzip"
    ],
    answer: 3,
    explanation: "In der GKV gilt das Sachleistungsprinzip, der Beitrag richtet sich nach dem Einkommen, und es gibt die beitragsfreie Familienversicherung. In der PKV gilt das Kostenerstattungsprinzip, der Beitrag richtet sich nach dem Risiko, und jede Person braucht einen eigenen Vertrag."
  },
  // ───────────── D. Pflegeversicherung ─────────────
  {
    id: "pv01",
    topic: "pv",
    type: "mc",
    level: 1,
    q: "Seit wann gibt es die soziale Pflegeversicherung als eigenen Zweig der Sozialversicherung?",
    options: ["Seit 1995", "Seit 1883", "Seit 1927", "Seit 2017"],
    answer: 0,
    explanation: "Die Pflegeversicherung wurde 1995 eingeführt und ist damit der jüngste Zweig der Sozialversicherung. 1883 entstand die Krankenversicherung, 1927 die Arbeitslosenversicherung. 2017 wurden die fünf Pflegegrade eingeführt."
  },
  {
    id: "pv02",
    topic: "pv",
    type: "mc",
    level: 2,
    q: "Wer ist Träger der sozialen Pflegeversicherung?",
    options: [
      "Die Berufsgenossenschaften",
      "Die Bundesagentur für Arbeit",
      "Die Pflegekassen, die bei den Krankenkassen angesiedelt sind",
      "Die Sozialämter der Städte"
    ],
    answer: 2,
    explanation: "Träger sind die Pflegekassen. Jede gesetzliche Krankenkasse hat eine eigene Pflegekasse. Deshalb gilt: „Die Pflegeversicherung folgt der Krankenversicherung.“"
  },
  {
    id: "pv03",
    topic: "pv",
    type: "mc",
    level: 1,
    q: "Wie viele Pflegegrade gibt es in der Pflegeversicherung?",
    options: ["3", "4", "6", "5"],
    answer: 3,
    explanation: "Seit 2017 gibt es fünf Pflegegrade. Sie haben die früheren drei Pflegestufen ersetzt. Pflegegrad 1 steht für eine geringe, Pflegegrad 5 für die schwerste Beeinträchtigung der Selbstständigkeit."
  },
  {
    id: "pv04",
    topic: "pv",
    type: "mc",
    level: 2,
    q: "Wer begutachtet bei gesetzlich Versicherten, ob und in welchem Grad jemand pflegebedürftig ist?",
    options: [
      "Der Medizinische Dienst (MD) im Auftrag der Pflegekasse",
      "Der Hausarzt allein",
      "Der Arbeitgeber des Pflegebedürftigen",
      "Die Agentur für Arbeit"
    ],
    answer: 0,
    explanation: "Der Antrag wird bei der Pflegekasse gestellt. Der Medizinische Dienst begutachtet die Selbstständigkeit in sechs Lebensbereichen. Auf dieser Grundlage entscheidet die Pflegekasse über den Pflegegrad."
  },
  {
    id: "pv05",
    topic: "pv",
    type: "mc",
    level: 2,
    q: "Welche Aussage zum Unterschied zwischen Krankheit und Pflegebedürftigkeit ist richtig?",
    options: [
      "Pflegebedürftig ist jeder, der länger als sechs Wochen krank ist.",
      "Die Krankenversicherung behandelt Krankheiten mit dem Ziel der Heilung oder Linderung. Die Pflegeversicherung hilft, wenn jemand dauerhaft – voraussichtlich mindestens sechs Monate – im Alltag auf Hilfe angewiesen ist.",
      "Die Pflegeversicherung bezahlt die Arztbesuche älterer Menschen.",
      "Krankheit und Pflegebedürftigkeit sind rechtlich dasselbe."
    ],
    answer: 1,
    explanation: "Krankheit wird von der Krankenversicherung behandelt. Pflegebedürftigkeit bedeutet eine dauerhafte, gesundheitlich bedingte Einschränkung der Selbstständigkeit (voraussichtlich mindestens sechs Monate). Dafür ist die Pflegeversicherung zuständig."
  },
  {
    id: "pv06",
    topic: "pv",
    type: "case",
    level: 2,
    q: "Herr Krüger hat Pflegegrad 3 und wird zu Hause ausschließlich von seiner Tochter gepflegt. Welche Leistung der Pflegeversicherung passt am besten?",
    options: ["Krankengeld", "Verletztengeld", "Pflegegeld", "Pflegesachleistung durch einen ambulanten Pflegedienst"],
    answer: 2,
    explanation: "Pflegegeld erhalten Pflegebedürftige ab Pflegegrad 2, wenn sie ihre Pflege selbst sicherstellen, z. B. durch Angehörige. Sie können es an die pflegende Person weitergeben. Pflegesachleistungen gibt es für den Einsatz eines Pflegedienstes."
  },
  {
    id: "pv07",
    topic: "pv",
    type: "mc",
    level: 2,
    q: "Was sind Pflegesachleistungen?",
    options: [
      "Geld, das pflegende Angehörige direkt vom Arbeitgeber erhalten",
      "Ein Zuschuss zur Miete von Pflegebedürftigen",
      "Der Kauf eines Rollstuhls durch den Arbeitgeber",
      "Hilfe durch einen zugelassenen ambulanten Pflegedienst, der direkt mit der Pflegekasse abrechnet"
    ],
    answer: 3,
    explanation: "Pflegesachleistungen sind Einsätze eines professionellen ambulanten Pflegedienstes, z. B. bei der Körperpflege. Der Pflegedienst rechnet bis zum jeweiligen Höchstbetrag direkt mit der Pflegekasse ab."
  },
  {
    id: "pv08",
    topic: "pv",
    type: "mc",
    level: 1,
    q: "Wie hoch ist der allgemeine Beitragssatz zur sozialen Pflegeversicherung im Jahr 2026 insgesamt?",
    options: ["3,6 %", "2,6 %", "14,6 %", "9,3 %"],
    answer: 0,
    explanation: "Der allgemeine Beitragssatz beträgt 3,6 %. Arbeitgeber und Arbeitnehmer zahlen außerhalb Sachsens jeweils 1,8 %. Kinderlose ab 23 Jahren zahlen zusätzlich 0,6 %."
  },
  {
    id: "pv09",
    topic: "pv",
    type: "case",
    level: 3,
    q: "Jonas ist 24 Jahre alt, kinderlos und arbeitet als Industriekaufmann in Hessen. Wie hoch ist 2026 sein eigener Beitragsanteil zur Pflegeversicherung?",
    options: ["1,8 %", "2,4 %", "2,1 %", "4,2 %"],
    answer: 1,
    explanation: "Der Arbeitnehmeranteil beträgt 1,8 %. Weil Jonas älter als 23 und kinderlos ist, zahlt er zusätzlich den Kinderlosenzuschlag von 0,6 %, den er allein trägt: 1,8 % + 0,6 % = 2,4 %. Der Arbeitgeber zahlt 1,8 %. Insgesamt sind es 4,2 %."
  },
  {
    id: "pv10",
    topic: "pv",
    type: "mc",
    level: 2,
    q: "Was bedeutet der Grundsatz „ambulant vor stationär“ in der Pflegeversicherung?",
    options: [
      "Pflegebedürftige sollen möglichst lange in ihrer häuslichen Umgebung versorgt werden.",
      "Jeder Pflegebedürftige muss zuerst in ein Pflegeheim ziehen.",
      "Ambulante Pflegedienste dürfen nur nachts eingesetzt werden.",
      "Eine Krankenhausbehandlung hat immer Vorrang vor einem Arztbesuch."
    ],
    answer: 0,
    explanation: "Die Pflegeversicherung soll vorrangig die häusliche Pflege unterstützen. Pflegebedürftige sollen so lange wie möglich in ihrer gewohnten Umgebung bleiben können. Erst wenn das nicht mehr reicht, kommt eine stationäre Pflege infrage."
  },
  {
    id: "pv11",
    topic: "pv",
    type: "tf",
    level: 2,
    q: "Wahr oder falsch? „Bei einer Unterbringung im Pflegeheim übernimmt die Pflegeversicherung sämtliche Kosten, sodass keine Eigenanteile entstehen.“",
    options: TF,
    answer: 1,
    explanation: "Falsch. Die Pflegeversicherung ist eine Teilleistungsversicherung. Im Heim zahlen Bewohner einen Eigenanteil an den Pflegekosten sowie die Kosten für Unterkunft, Verpflegung und Investitionen selbst."
  },
  {
    id: "pv12",
    topic: "pv",
    type: "mc",
    level: 3,
    q: "Warum steigen die Ausgaben der Pflegeversicherung langfristig?",
    options: [
      "Weil die Pflegeversicherung auch alle Arztbesuche bezahlt",
      "Weil die Arbeitgeber keine Beiträge mehr zahlen",
      "Weil die Zahl älterer Menschen und damit der Pflegebedürftigen wächst und zugleich die Personalkosten in der Pflege steigen",
      "Weil die Pflegegrade abgeschafft wurden"
    ],
    answer: 2,
    explanation: "Durch den demografischen Wandel gibt es immer mehr hochbetagte und damit pflegebedürftige Menschen. Gleichzeitig steigen die Löhne der Pflegekräfte, was notwendig ist, aber die Kosten erhöht."
  },
  {
    id: "pv13",
    topic: "pv",
    type: "match",
    level: 2,
    q: "Zuordnung: Welche Beschreibung der Pflegegrade ist richtig?",
    options: [
      "Pflegegrad 1 – schwerste Beeinträchtigung; Pflegegrad 5 – geringe Beeinträchtigung",
      "Pflegegrad 1 – kein Pflegebedarf; Pflegegrad 5 – vorübergehende Krankheit",
      "Pflegegrad 1 – geringe Beeinträchtigung; Pflegegrad 5 – schwerste Beeinträchtigung mit besonderen Anforderungen an die Versorgung",
      "Pflegegrad 1 – Pflege im Heim; Pflegegrad 5 – Pflege nur zu Hause"
    ],
    answer: 2,
    explanation: "Die Pflegegrade steigen mit der Schwere der Beeinträchtigung: Pflegegrad 1 bedeutet eine geringe, Pflegegrad 5 die schwerste Beeinträchtigung der Selbstständigkeit mit besonderen Anforderungen an die pflegerische Versorgung."
  },
  // ───────────── E. Arbeitslosenversicherung ─────────────
  {
    id: "alv01",
    topic: "alv",
    type: "mc",
    level: 1,
    q: "Wer ist Träger der gesetzlichen Arbeitslosenversicherung?",
    options: ["Die Bundesagentur für Arbeit", "Die Deutsche Rentenversicherung", "Die Berufsgenossenschaften", "Die Krankenkassen"],
    answer: 0,
    explanation: "Träger der Arbeitslosenversicherung ist die Bundesagentur für Arbeit mit Sitz in Nürnberg. Vor Ort sind die Agenturen für Arbeit Ansprechpartner."
  },
  {
    id: "alv02",
    topic: "alv",
    type: "mc",
    level: 1,
    q: "Wie hoch ist der Beitragssatz zur Arbeitslosenversicherung im Jahr 2026 insgesamt?",
    options: ["3,6 %", "2,6 %", "14,6 %", "6,5 %"],
    answer: 1,
    explanation: "Der Beitragssatz beträgt 2,6 %. Arbeitnehmer und Arbeitgeber zahlen jeweils 1,3 %."
  },
  {
    id: "alv03",
    topic: "alv",
    type: "mc",
    level: 2,
    q: "Welche Voraussetzung gehört NICHT zu den Voraussetzungen für Arbeitslosengeld I?",
    options: [
      "Persönliche Arbeitslosmeldung bei der Agentur für Arbeit",
      "Erfüllte Anwartschaftszeit",
      "Nachweis, dass kein nennenswertes Vermögen vorhanden ist",
      "Verfügbarkeit für die Arbeitsvermittlung"
    ],
    answer: 2,
    explanation: "Beim Arbeitslosengeld I wird das Vermögen nicht geprüft, denn es ist eine Versicherungsleistung, für die man Beiträge gezahlt hat. Eine Prüfung von Einkommen und Vermögen gibt es bei der Grundsicherung für Arbeitsuchende."
  },
  {
    id: "alv04",
    topic: "alv",
    type: "mc",
    level: 2,
    q: "Wie lange muss man in der Regel in den letzten 30 Monaten versicherungspflichtig beschäftigt gewesen sein, um Anspruch auf Arbeitslosengeld I zu haben?",
    options: ["Mindestens 6 Monate", "Mindestens 24 Monate", "Mindestens 5 Jahre", "Mindestens 12 Monate"],
    answer: 3,
    explanation: "Die Anwartschaftszeit ist in der Regel erfüllt, wenn man innerhalb der letzten 30 Monate mindestens 12 Monate versicherungspflichtig war. Für Menschen mit überwiegend kurzen befristeten Beschäftigungen gibt es eine Sonderregel mit kürzerer Anwartschaftszeit."
  },
  {
    id: "alv05",
    topic: "alv",
    type: "mc",
    level: 2,
    q: "Wie hoch ist das Arbeitslosengeld I für einen Arbeitslosen ohne Kinder?",
    options: [
      "60 % des pauschalierten Nettoentgelts",
      "67 % des pauschalierten Nettoentgelts",
      "70 % des Bruttoentgelts",
      "100 % des letzten Nettogehalts"
    ],
    answer: 0,
    explanation: "Das Arbeitslosengeld beträgt 60 % des Leistungsentgelts, also eines pauschalierten Nettoentgelts. Mit mindestens einem Kind sind es 67 %. 70 % des Bruttoentgelts ist die Berechnungsgrundlage beim Krankengeld."
  },
  {
    id: "alv06",
    topic: "alv",
    type: "case",
    level: 3,
    q: "Sarah erhält am 2. März die Kündigung zum 31. März. Bis wann muss sie sich spätestens bei der Agentur für Arbeit arbeitsuchend melden?",
    options: [
      "Erst am ersten Tag der Arbeitslosigkeit",
      "Innerhalb von drei Tagen, nachdem sie von der Kündigung erfahren hat",
      "Innerhalb von drei Monaten nach dem Ende des Arbeitsverhältnisses",
      "Gar nicht, das erledigt der Arbeitgeber"
    ],
    answer: 1,
    explanation: "Man muss sich spätestens drei Monate vor dem Ende des Arbeitsverhältnisses arbeitsuchend melden. Liegen zwischen Kenntnis und Ende weniger als drei Monate, muss die Meldung innerhalb von drei Tagen erfolgen. Wer zu spät kommt, riskiert eine Sperrzeit von einer Woche."
  },
  {
    id: "alv07",
    topic: "alv",
    type: "mc",
    level: 1,
    q: "Mit welchem Instrument fördert die Agentur für Arbeit die berufliche Weiterbildung?",
    options: ["Mit Pflegegeld", "Mit einer Verletztenrente", "Mit einer Waisenrente", "Mit einem Bildungsgutschein"],
    answer: 3,
    explanation: "Mit einem Bildungsgutschein übernimmt die Agentur für Arbeit die Kosten einer zugelassenen Weiterbildung, wenn diese z. B. nötig ist, um Arbeitslosigkeit zu beenden oder zu vermeiden."
  },
  {
    id: "alv08",
    topic: "alv",
    type: "mc",
    level: 3,
    q: "Welche Aussage zum Unterschied zwischen Arbeitslosengeld I und der Grundsicherung für Arbeitsuchende ist richtig?",
    options: [
      "Beide Leistungen sind gleich hoch und werden unbegrenzt gezahlt.",
      "Die Grundsicherung wird aus den Beiträgen zur Arbeitslosenversicherung finanziert und richtet sich nach dem früheren Einkommen.",
      "Arbeitslosengeld I ist eine beitragsfinanzierte Versicherungsleistung, deren Höhe sich nach dem früheren Verdienst richtet. Die Grundsicherung ist steuerfinanziert und wird nur bei Hilfebedürftigkeit gezahlt.",
      "Arbeitslosengeld I wird vom Jobcenter nur gezahlt, wenn kein Vermögen vorhanden ist."
    ],
    answer: 2,
    explanation: "Arbeitslosengeld I zahlt die Agentur für Arbeit: beitragsfinanziert, einkommensabhängig, zeitlich begrenzt. Die Grundsicherung für Arbeitsuchende (SGB II; die Geldleistung heißt seit Juli 2026 Grundsicherungsgeld, früher Bürgergeld) zahlt das Jobcenter aus Steuermitteln – nur, wenn jemand seinen Lebensunterhalt nicht aus eigenem Einkommen und Vermögen decken kann."
  },
  {
    id: "alv09",
    topic: "alv",
    type: "case",
    level: 3,
    q: "Ein Arbeitnehmer kündigt selbst, ohne eine neue Stelle und ohne einen wichtigen Grund zu haben. Welche Folge hat das in der Regel für sein Arbeitslosengeld I?",
    options: [
      "Er bekommt für zwölf Wochen kein Arbeitslosengeld (Sperrzeit).",
      "Er bekommt das doppelte Arbeitslosengeld.",
      "Es hat keine Folgen.",
      "Er verliert dauerhaft jeden Anspruch auf Arbeitslosengeld."
    ],
    answer: 0,
    explanation: "Wer sein Arbeitsverhältnis ohne wichtigen Grund selbst löst, erhält in der Regel eine Sperrzeit von zwölf Wochen. In dieser Zeit ruht der Anspruch, und die Gesamtdauer des Arbeitslosengeldes verkürzt sich. Liegt ein wichtiger Grund vor, entfällt die Sperrzeit."
  },
  {
    id: "alv10",
    topic: "alv",
    type: "mc",
    level: 2,
    q: "Wann kann ein Betrieb Kurzarbeitergeld erhalten?",
    options: [
      "Wenn ein Arbeitnehmer dauerhaft in Teilzeit arbeiten möchte",
      "Wenn Auszubildende Berufsschulunterricht haben",
      "Wenn ein Beschäftigter in Rente geht",
      "Wenn wegen eines vorübergehenden erheblichen Arbeitsausfalls die Arbeitszeit verringert werden muss"
    ],
    answer: 3,
    explanation: "Kurzarbeitergeld soll Entlassungen vermeiden. Bei einem vorübergehenden, erheblichen Arbeitsausfall (z. B. Auftragseinbruch) ersetzt die Agentur für Arbeit einen Teil des Verdienstausfalls der Beschäftigten."
  },
  {
    id: "alv11",
    topic: "alv",
    type: "tf",
    level: 1,
    q: "Wahr oder falsch? „Die Agentur für Arbeit bietet auch Berufsberatung für Schülerinnen und Schüler und vermittelt Ausbildungsplätze.“",
    options: TF,
    answer: 0,
    explanation: "Wahr. Zu den Aufgaben der Bundesagentur für Arbeit gehören neben der Arbeitsvermittlung auch die Berufsberatung und die Ausbildungsvermittlung."
  },
  {
    id: "alv12",
    topic: "alv",
    type: "mc",
    level: 3,
    q: "Bis zu welchem monatlichen Bruttoentgelt werden 2026 Beiträge zur Arbeitslosenversicherung erhoben (Beitragsbemessungsgrenze)?",
    options: ["5.812,50 €", "603 €", "8.450 €", "77.400 €"],
    answer: 2,
    explanation: "Für die Arbeitslosenversicherung gilt dieselbe Beitragsbemessungsgrenze wie für die Rentenversicherung: 2026 sind das 8.450 € im Monat. 5.812,50 € ist die Grenze in der Kranken- und Pflegeversicherung, 603 € die Minijob-Grenze und 77.400 € die jährliche Versicherungspflichtgrenze der Krankenversicherung."
  },
  {
    id: "alv13",
    topic: "alv",
    type: "match",
    level: 2,
    q: "Zuordnung: Welche Kombination aus Leistung und zuständiger Stelle ist richtig?",
    options: [
      "Arbeitslosengeld I – Krankenkasse",
      "Kurzarbeitergeld – Rentenversicherung",
      "Bildungsgutschein – Berufsgenossenschaft",
      "Grundsicherung für Arbeitsuchende – Jobcenter"
    ],
    answer: 3,
    explanation: "Die Grundsicherung für Arbeitsuchende zahlt das Jobcenter. Arbeitslosengeld I, Kurzarbeitergeld und Bildungsgutscheine sind Leistungen der Agentur für Arbeit."
  },
  // ───────────── F. Probleme der Sozialversicherung ─────────────
  {
    id: "pr01",
    topic: "pr",
    type: "mc",
    level: 1,
    q: "Was versteht man unter dem demografischen Wandel?",
    options: [
      "Den Wechsel von der Industrie- zur Dienstleistungsgesellschaft",
      "Die Veränderung der Bevölkerungsstruktur, vor allem die Alterung durch niedrige Geburtenzahlen und eine höhere Lebenserwartung",
      "Die Digitalisierung der Arbeitswelt",
      "Den regelmäßigen Wechsel der Bundesregierung"
    ],
    answer: 1,
    explanation: "Der demografische Wandel beschreibt die Veränderung von Größe und Altersaufbau der Bevölkerung. In Deutschland bedeutet er vor allem: weniger Geburten, höhere Lebenserwartung und dadurch einen steigenden Anteil älterer Menschen."
  },
  {
    id: "pr02",
    topic: "pr",
    type: "mc",
    level: 2,
    q: "Wie hat sich das Verhältnis von Beitragszahlern zu Altersrentnern in der gesetzlichen Rentenversicherung entwickelt?",
    options: [
      "Anfang der 1960er-Jahre kamen rund sechs Beitragszahler auf einen Altersrentner, heute sind es nur noch rund zwei.",
      "Das Verhältnis ist seit 1960 unverändert.",
      "Heute kommen mehr Beitragszahler auf einen Rentner als 1960.",
      "Heute kommen rund sechs Beitragszahler auf einen Altersrentner, Anfang der 1960er-Jahre waren es nur rund zwei."
    ],
    answer: 0,
    explanation: "Anfang der 1960er-Jahre finanzierten etwa sechs Beitragszahler einen Altersrentner. Heute sind es nur noch rund zwei, und Prognosen erwarten einen weiteren Rückgang. Für das Umlageverfahren ist das eine große Herausforderung."
  },
  {
    id: "pr03",
    topic: "pr",
    type: "mc",
    level: 1,
    q: "Welche Auswirkung hat die steigende Lebenserwartung auf die Rentenversicherung?",
    options: [
      "Renten werden im Durchschnitt kürzer bezogen.",
      "Sie hat keine Auswirkung.",
      "Die Beiträge sinken automatisch.",
      "Renten werden im Durchschnitt länger bezogen, dadurch steigen die Ausgaben."
    ],
    answer: 3,
    explanation: "Wer länger lebt, bezieht länger Rente. Bei gleichem Renteneintrittsalter steigen dadurch die Gesamtausgaben der Rentenversicherung."
  },
  {
    id: "pr04",
    topic: "pr",
    type: "mc",
    level: 3,
    q: "Welche Aussage beschreibt Vor- und Nachteil einer Anhebung des Renteneintrittsalters zutreffend?",
    options: [
      "Vorteil: Jüngere zahlen keine Steuern mehr. Nachteil: Es gibt keinen.",
      "Vorteil: Die Renten steigen sofort stark an. Nachteil: Die Beiträge steigen ebenfalls stark.",
      "Vorteil: Es wird länger eingezahlt und kürzer Rente bezogen. Nachteil: Für Menschen in körperlich belastenden Berufen ist ein späterer Renteneintritt oft schwer erreichbar.",
      "Vorteil: Alle Menschen können früher in Rente gehen. Nachteil: Die Lebenserwartung sinkt."
    ],
    answer: 2,
    explanation: "Ein späterer Renteneintritt entlastet die Rentenkasse doppelt: Beiträge werden länger gezahlt, Renten kürzer bezogen. Kritisch ist, dass nicht alle bis zu einem höheren Alter arbeiten können. Wer früher aufhören muss, hat dann oft Abschläge."
  },
  {
    id: "pr05",
    topic: "pr",
    type: "mc",
    level: 2,
    q: "Welche Maßnahme erhöht die Einnahmen der Rentenversicherung, ohne dass der Beitragssatz angehoben werden muss?",
    options: [
      "Mehr Menschen in sozialversicherungspflichtige Beschäftigung bringen, z. B. durch Fachkräftezuwanderung oder höhere Erwerbstätigkeit von Frauen und Älteren",
      "Das Rentenniveau senken",
      "Einen früheren Renteneintritt für alle ermöglichen",
      "Den Bundeszuschuss streichen"
    ],
    answer: 0,
    explanation: "Mehr sozialversicherungspflichtig Beschäftigte bedeuten mehr Beitragseinnahmen bei gleichem Beitragssatz. Ein niedrigeres Rentenniveau senkt die Ausgaben, erhöht aber nicht die Einnahmen. Ein früherer Renteneintritt und das Streichen des Bundeszuschusses würden die Finanzlage verschlechtern."
  },
  {
    id: "pr06",
    topic: "pr",
    type: "mc",
    level: 2,
    q: "Welche Gründe tragen zu den steigenden Ausgaben der gesetzlichen Krankenversicherung bei?",
    options: [
      "Die sinkende Zahl von Arztbesuchen",
      "Medizinischer Fortschritt mit teureren Therapien und eine älter werdende Bevölkerung mit mehr Behandlungsbedarf",
      "Die Senkung des allgemeinen Beitragssatzes",
      "Die Zahlung von Renten durch die Krankenkassen"
    ],
    answer: 1,
    explanation: "Neue Medikamente und Behandlungsmethoden verbessern die Versorgung, sind aber oft teuer. Ältere Menschen benötigen zudem häufiger medizinische Leistungen. Deshalb sind die Zusatzbeiträge in den letzten Jahren gestiegen."
  },
  {
    id: "pr07",
    topic: "pr",
    type: "mc",
    level: 2,
    q: "Welche Maßnahme ist ein sinnvoller Ansatz gegen den Fachkräftemangel in der Pflege?",
    options: [
      "Die Abschaffung der Pflegegrade",
      "Die Verlängerung der Pflegeausbildung auf zehn Jahre",
      "Bessere Bezahlung und Arbeitsbedingungen, mehr Ausbildungsplätze und die Anwerbung ausländischer Pflegekräfte",
      "Die Schließung von Pflegeheimen"
    ],
    answer: 2,
    explanation: "Um mehr Menschen für die Pflege zu gewinnen und zu halten, braucht es attraktive Arbeitsbedingungen, eine gute Bezahlung, ausreichend Ausbildungsplätze und die Anerkennung und Anwerbung ausländischer Fachkräfte."
  },
  {
    id: "pr08",
    topic: "pr",
    type: "mc",
    level: 2,
    q: "Was bedeutet Generationengerechtigkeit in Bezug auf die Sozialversicherung?",
    options: [
      "Jede Generation zahlt nur für ihre eigenen Leistungen.",
      "Ältere Menschen erhalten keine Leistungen mehr.",
      "Junge Menschen zahlen keine Beiträge.",
      "Lasten und Leistungen sollen fair zwischen den Generationen verteilt sein, sodass keine Generation übermäßig belastet wird."
    ],
    answer: 3,
    explanation: "Generationengerechtigkeit heißt: Weder die junge Generation (durch sehr hohe Beiträge) noch die ältere Generation (durch stark sinkende Leistungen) soll einseitig belastet werden."
  },
  {
    id: "pr09",
    topic: "pr",
    type: "tf",
    level: 2,
    q: "Wahr oder falsch? „Steigt der Beitragssatz zur Rentenversicherung, werden sowohl Arbeitnehmer als auch Arbeitgeber stärker belastet.“",
    options: TF,
    answer: 0,
    explanation: "Wahr. Der Rentenbeitrag wird je zur Hälfte gezahlt. Beschäftigte haben weniger netto, und für Arbeitgeber steigen die Lohnnebenkosten."
  },
  {
    id: "pr10",
    topic: "pr",
    type: "mc",
    level: 3,
    q: "Welche Aussage beschreibt Vor- und Nachteil einer kapitalgedeckten Altersvorsorge als Ergänzung zur gesetzlichen Rente zutreffend?",
    options: [
      "Vorteil: Sie ist völlig ohne Risiko. Nachteil: Sie gilt nur für Beamte.",
      "Vorteil: Sie ist weniger abhängig von der Zahl der Beitragszahler. Nachteil: Sie unterliegt Schwankungen am Kapitalmarkt und braucht eine lange Aufbauzeit.",
      "Vorteil: Sie senkt sofort den Beitragssatz auf null. Nachteil: Sie ist verboten.",
      "Vorteil: Sie ersetzt die Krankenversicherung. Nachteil: Sie erhöht die Lebenserwartung."
    ],
    answer: 1,
    explanation: "Bei der Kapitaldeckung wird Geld angespart und angelegt. Das macht unabhängiger von der Bevölkerungsentwicklung. Kapitalmarktrisiken, Kosten und die lange Zeit bis zu spürbaren Erträgen sind die Nachteile."
  },
  {
    id: "pr11",
    topic: "pr",
    type: "mc",
    level: 3,
    q: "Welche Aussage beschreibt den Vorschlag einer „Bürgerversicherung“ zutreffend?",
    options: [
      "Alle Bürgerinnen und Bürger, auch Beamte und Selbstständige, sollen in ein gemeinsames gesetzliches System einzahlen.",
      "Nur Bürgermeister sollen gesetzlich versichert sein.",
      "Alle sollen ausschließlich privat versichert sein.",
      "Die Sozialversicherung soll vollständig abgeschafft werden."
    ],
    answer: 0,
    explanation: "Eine Bürgerversicherung würde die Einnahmebasis verbreitern, weil mehr Menschen einzahlen. Kritiker wenden ein, dass die neuen Mitglieder auch Ansprüche erwerben und der Umbau rechtlich und politisch schwierig ist."
  },
  {
    id: "pr12",
    topic: "pr",
    type: "case",
    level: 3,
    q: "Die Zahl der Rentner steigt stärker als die Zahl der Beitragszahler. Welche Kombination enthält ausschließlich Maßnahmen, die die Finanzlage der Rentenversicherung verbessern würden?",
    options: [
      "Früherer Renteneintritt, höherer Beitragssatz, höheres Rentenniveau",
      "Niedrigerer Beitragssatz, höhere Renten, späterer Renteneintritt",
      "Weniger Beschäftigte, höherer Bundeszuschuss, höheres Rentenniveau",
      "Höherer Beitragssatz, höherer Bundeszuschuss, späterer Renteneintritt"
    ],
    answer: 3,
    explanation: "Ein höherer Beitragssatz und ein höherer Bundeszuschuss erhöhen die Einnahmen, ein späterer Renteneintritt senkt die Ausgaben und erhöht die Einnahmen. In allen anderen Antworten ist mindestens eine Maßnahme enthalten, die die Finanzlage verschlechtert."
  },
  {
    id: "pr13",
    topic: "pr",
    type: "match",
    level: 2,
    q: "Zuordnung: Welche Kombination aus Problem und passendem Lösungsansatz ist richtig?",
    options: [
      "Steigende Lebenserwartung – Senkung des Renteneintrittsalters",
      "Fachkräftemangel in der Pflege – bessere Arbeitsbedingungen und Anwerbung von Fachkräften",
      "Weniger Beitragszahler – Verkürzung der Lebensarbeitszeit",
      "Steigende Gesundheitskosten – Verdopplung der Zahl der Krankenhausbetten"
    ],
    answer: 1,
    explanation: "Bessere Arbeitsbedingungen und die Anwerbung von Fachkräften wirken direkt gegen den Personalmangel in der Pflege. Die anderen Maßnahmen würden das jeweilige Problem eher verschärfen."
  },
  {
    id: "pr14",
    topic: "pr",
    type: "mc",
    level: 1,
    q: "Was versteht man unter dem Generationenvertrag?",
    options: [
      "Einen schriftlichen Vertrag, den jeder Beschäftigte zu Beginn der Ausbildung mit der Rentenversicherung unterschreibt",
      "Den Grundgedanken, dass die erwerbstätige Generation die Renten der älteren Generation finanziert und später selbst von der nächsten Generation versorgt wird",
      "Eine Vereinbarung, nach der Eltern Geld für die Rente ihrer Kinder ansparen",
      "Ein Gesetz, nach dem jede Generation ausschließlich für ihre eigene Rente spart"
    ],
    answer: 1,
    explanation: "Der Generationenvertrag ist kein unterschriebener Vertrag, sondern das Prinzip hinter dem Umlageverfahren: Die heute Beschäftigten zahlen die heutigen Renten und erwerben dadurch eigene Ansprüche, die später von der nächsten Generation finanziert werden."
  },
  {
    id: "pr15",
    topic: "pr",
    type: "case",
    level: 2,
    q: "Lea (19) ist Auszubildende und fragt: „Warum zahle ich eigentlich heute schon Rentenbeiträge für die Rente meiner Oma?“ Welche Antwort ist richtig?",
    options: [
      "Weil Lea gesetzlich verpflichtet ist, ihre Großeltern privat zu unterstützen.",
      "Weil Leas Beiträge auf ein persönliches Sparkonto ihrer Oma eingezahlt werden.",
      "Weil die gesetzliche Rente im Umlageverfahren finanziert wird: Die heutigen Beiträge bezahlen die heutigen Renten, und Lea erwirbt dadurch selbst Ansprüche für später.",
      "Weil die gesetzliche Rentenversicherung ausschließlich aus Steuern finanziert wird."
    ],
    answer: 2,
    explanation: "Leas Beiträge fließen nicht an ihre eigene Oma, sondern in die Rentenversicherung, die damit alle laufenden Renten bezahlt (Generationenvertrag). Für ihre Beiträge sammelt Lea Entgeltpunkte und erwirbt so ihren eigenen späteren Rentenanspruch."
  },
  {
    id: "pr16",
    topic: "pr",
    type: "case",
    level: 3,
    q: "Eine Abteilungsleiterin verdient 2026 monatlich 10.000 € brutto. Von welchem Betrag wird ihr Beitrag zur Rentenversicherung berechnet?",
    options: [
      "Nur von 8.450 €, weil der Teil über der Beitragsbemessungsgrenze beitragsfrei ist",
      "Von den vollen 10.000 €",
      "Von gar nichts, weil sie über der Beitragsbemessungsgrenze liegt und deshalb keine Beiträge zahlt",
      "Nur von 5.812,50 €"
    ],
    answer: 0,
    explanation: "In der Rentenversicherung gilt 2026 eine Beitragsbemessungsgrenze von 8.450 € im Monat. Beiträge werden nur bis zu dieser Grenze berechnet: 9,3 % von 8.450 € = 785,85 € Arbeitnehmeranteil. Die 5.812,50 € sind die Grenze der Kranken- und Pflegeversicherung."
  },
  {
    id: "pr17",
    topic: "pr",
    type: "mc",
    level: 3,
    q: "Welche Aussage zum Lösungsansatz „Beitragsbemessungsgrenze in der Rentenversicherung deutlich anheben“ ist zutreffend?",
    options: [
      "Er entlastet vor allem Geringverdiener, weil deren Beiträge dadurch sinken.",
      "Er senkt automatisch den Beitragssatz für alle Versicherten auf null.",
      "Er hat keinerlei Auswirkungen auf die Einnahmen der Rentenversicherung.",
      "Er bringt mehr Beitragseinnahmen von Gutverdienenden, führt aber auch zu höheren Rentenansprüchen dieser Versicherten, die später bezahlt werden müssen."
    ],
    answer: 3,
    explanation: "Wird die Grenze angehoben, zahlen Gutverdienende auf einen größeren Teil ihres Einkommens Beiträge – die Einnahmen steigen. Weil höhere Beiträge in der Rentenversicherung auch zu mehr Entgeltpunkten führen, steigen langfristig aber auch die Ausgaben. Für Geringverdiener ändert sich direkt nichts."
  }
];
var TYPE_LABEL = { mc: "Multiple Choice", tf: "Wahr oder falsch", case: "Fallbeispiel", match: "Zuordnung" };
var LEVEL_LABEL = { 1: "leicht", 2: "mittel", 3: "schwer" };
var QUESTION_BY_ID = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));

// public/js/data/topics.js
var topics_exports = {};
__export(topics_exports, {
  STAND: () => STAND,
  TOPICS: () => TOPICS,
  TOPIC_BY_ID: () => TOPIC_BY_ID
});
var STAND = "Stand: 2026";
var TOPICS = [
  {
    id: "uv",
    dat: "der Unfallversicherung",
    title: "Unfallversicherung",
    fullTitle: "Gesetzliche Unfallversicherung",
    law: "SGB VII",
    color: "#EA580C",
    soft: "#FFF1E8",
    icon: "shield",
    tagline: "Schutz bei Arbeitsunfällen, Wegeunfällen und Berufskrankheiten",
    intro: "Die gesetzliche Unfallversicherung schützt Beschäftigte, Auszubildende, Schülerinnen und Schüler, Studierende und viele weitere Personengruppen. Sie springt ein, wenn bei der versicherten Tätigkeit, auf dem Arbeitsweg oder durch die Arbeit selbst ein Gesundheitsschaden entsteht. Ihr wichtigstes Ziel ist es aber, Unfälle gar nicht erst entstehen zu lassen.",
    sections: [
      {
        title: "Aufgaben und Zweck",
        points: [
          "Prävention: Arbeitsunfälle, Berufskrankheiten und arbeitsbedingte Gesundheitsgefahren verhüten.",
          "Rehabilitation: Nach einem Versicherungsfall die Gesundheit und die Arbeitsfähigkeit wiederherstellen.",
          "Entschädigung: Versicherte und Hinterbliebene finanziell absichern, z. B. durch Verletztengeld oder Renten.",
          "Ablösung der Unternehmerhaftung: Der Arbeitgeber muss für Personenschäden seiner Beschäftigten in der Regel nicht selbst haften. Das schützt den Betriebsfrieden."
        ]
      },
      {
        title: "Träger",
        points: [
          "Berufsgenossenschaften (BG) für die gewerbliche Wirtschaft, nach Branchen gegliedert (z. B. BG Holz und Metall, BG ETEM).",
          "Unfallkassen für den öffentlichen Dienst sowie für Schülerinnen, Schüler und Kita-Kinder.",
          "Sozialversicherung für Landwirtschaft, Forsten und Gartenbau (SVLFG).",
          "Spitzenverband ist die Deutsche Gesetzliche Unfallversicherung (DGUV)."
        ]
      },
      {
        title: "Versicherungsfälle",
        points: [
          "Arbeitsunfall: ein zeitlich begrenztes, von außen einwirkendes Ereignis bei der versicherten Tätigkeit, das zu einem Gesundheitsschaden führt.",
          "Wegeunfall: Unfall auf dem unmittelbaren Weg zwischen Wohnung und Arbeits- oder Ausbildungsstätte. Bestimmte Umwege sind ebenfalls versichert, z. B. um das eigene Kind wegen der Berufstätigkeit zur Kita zu bringen, oder bei einer Fahrgemeinschaft.",
          "Berufskrankheit: eine Krankheit, die durch die berufliche Tätigkeit verursacht wurde und in der Berufskrankheiten-Verordnung (BKV) aufgeführt ist, z. B. Lärmschwerhörigkeit oder bestimmte Hauterkrankungen.",
          "Nicht versichert sind private (eigenwirtschaftliche) Tätigkeiten, z. B. ein privater Einkauf auf dem Heimweg oder das Essen in der Mittagspause selbst."
        ]
      },
      {
        title: "Leistungen nach einem Versicherungsfall",
        points: [
          "Heilbehandlung, meist über einen Durchgangsarzt (D-Arzt), einschließlich Arznei-, Heil- und Hilfsmitteln – ohne Zuzahlungen.",
          "Verletztengeld, wenn nach dem Ende der Entgeltfortzahlung weiter Arbeitsunfähigkeit besteht.",
          "Leistungen zur Teilhabe am Arbeitsleben, z. B. Umschulung oder ein angepasster Arbeitsplatz.",
          "Verletztenrente, wenn die Erwerbsfähigkeit über die 26. Woche nach dem Versicherungsfall hinaus um mindestens 20 % gemindert ist.",
          "Leistungen an Hinterbliebene, wenn ein Versicherter an den Folgen stirbt."
        ]
      },
      {
        title: "Finanzierung",
        points: [
          "Die Beiträge zahlt allein der Arbeitgeber. Beschäftigte zahlen nichts.",
          "Die Höhe hängt vor allem von der Lohnsumme des Betriebs und von der Gefahrklasse ab, also davon, wie unfallträchtig die Branche ist.",
          "Die Beiträge werden nachträglich im Umlageverfahren erhoben: Die Ausgaben eines Jahres werden auf die Mitgliedsbetriebe verteilt."
        ]
      }
    ],
    facts: [
      ["Beitrag", "nur Arbeitgeber"],
      ["Träger", "Berufsgenossenschaften, Unfallkassen"],
      ["Versicherungsschutz", "ab dem ersten Arbeitstag"],
      ["Unfallanzeige", "bei mehr als 3 Tagen Arbeitsunfähigkeit"]
    ],
    connections: [
      "Abgrenzung zur Krankenversicherung: Bei einem Arbeits- oder Wegeunfall ist die Unfallversicherung zuständig, bei einem Freizeitunfall die Krankenversicherung.",
      "Der Arbeitgeber muss einen Arbeitsunfall der Berufsgenossenschaft melden, wenn der Beschäftigte dadurch mehr als drei Tage arbeitsunfähig ist oder stirbt.",
      "Prävention lohnt sich doppelt: Weniger Unfälle bedeuten weniger Leid und auf Dauer auch geringere Beiträge."
    ],
    examples: [
      {
        title: "Sturz im Lager",
        text: "Eine Auszubildende rutscht im Lager auf einer Öllache aus und bricht sich das Handgelenk. Das ist ein Arbeitsunfall. Sie geht zum Durchgangsarzt, die Berufsgenossenschaft übernimmt die Behandlung."
      },
      {
        title: "Umweg zur Kita",
        text: "Ein Vater bringt sein Kind morgens in die Kita, weil er arbeiten muss, und verunglückt danach auf dem Weg zum Betrieb. Dieser Umweg ist versichert – es handelt sich um einen Wegeunfall."
      },
      {
        title: "Fußball am Wochenende",
        text: "Ein Azubi verletzt sich beim Fußballspielen im Verein. Das ist ein Freizeitunfall. Die Behandlung bezahlt die Krankenversicherung, nicht die Berufsgenossenschaft."
      }
    ],
    glossary: [
      { term: "Berufsgenossenschaft", def: "Träger der Unfallversicherung für Unternehmen der gewerblichen Wirtschaft." },
      { term: "Arbeitsunfall", def: "Unfall bei einer versicherten Tätigkeit, der zu einem Gesundheitsschaden führt." },
      { term: "Wegeunfall", def: "Unfall auf dem unmittelbaren Weg zwischen Wohnung und Arbeitsstätte." },
      { term: "Berufskrankheit", def: "Durch die Arbeit verursachte Krankheit, die in der Berufskrankheiten-Verordnung steht." },
      { term: "Durchgangsarzt", def: "Spezieller Facharzt, der nach einem Arbeitsunfall die Behandlung übernimmt und steuert." },
      { term: "Gefahrklasse", def: "Einstufung des Unfallrisikos einer Branche; beeinflusst die Beitragshöhe." },
      { term: "Verletztengeld", def: "Entgeltersatz der Unfallversicherung nach dem Ende der Entgeltfortzahlung." },
      { term: "Unfallverhütungsvorschriften", def: "Verbindliche Regeln der Unfallversicherungsträger für sicheres Arbeiten." }
    ]
  },
  {
    id: "rv",
    dat: "der Rentenversicherung",
    title: "Rentenversicherung",
    fullTitle: "Gesetzliche Rentenversicherung",
    law: "SGB VI",
    color: "#2563EB",
    soft: "#EAF1FF",
    icon: "piggy",
    tagline: "Einkommen im Alter, bei Erwerbsminderung und für Hinterbliebene",
    intro: "Die gesetzliche Rentenversicherung sichert das Einkommen, wenn Menschen wegen ihres Alters, wegen gesundheitlicher Einschränkungen oder nach dem Tod eines Angehörigen kein ausreichendes Arbeitseinkommen mehr haben. Sie funktioniert nach dem Umlageverfahren: Die heute Beschäftigten finanzieren mit ihren Beiträgen die heutigen Renten.",
    sections: [
      {
        title: "Aufgaben und Zweck",
        points: [
          "Renten wegen Alters, wegen verminderter Erwerbsfähigkeit und wegen Todes (Hinterbliebenenrenten) zahlen.",
          "Rehabilitation: Mit medizinischer und beruflicher Reha soll die Erwerbsfähigkeit erhalten werden. Grundsatz: „Reha vor Rente“.",
          "Beratung und Information, z. B. durch die jährliche Renteninformation ab 27 Jahren (wenn mindestens fünf Jahre Beitragszeiten vorliegen)."
        ]
      },
      {
        title: "Rentenarten",
        points: [
          "Altersrente: Die Regelaltersgrenze steigt schrittweise auf 67 Jahre. Für alle, die 1964 oder später geboren sind, liegt sie bei 67 Jahren. Voraussetzung ist die allgemeine Wartezeit von fünf Jahren.",
          "Erwerbsminderungsrente: Volle Erwerbsminderung liegt vor, wenn jemand wegen Krankheit oder Behinderung auf nicht absehbare Zeit weniger als drei Stunden täglich arbeiten kann; teilweise Erwerbsminderung bei drei bis unter sechs Stunden.",
          "Hinterbliebenenrente: Witwen- und Witwerrente, Waisenrente und Erziehungsrente."
        ]
      },
      {
        title: "Finanzierung",
        points: [
          "Beitragssatz 2026: 18,6 % des Bruttoentgelts, je zur Hälfte von Arbeitnehmer und Arbeitgeber (je 9,3 %).",
          "Beiträge werden nur bis zur Beitragsbemessungsgrenze erhoben: 2026 sind das 8.450 € im Monat.",
          "Zusätzlich zahlt der Bund jedes Jahr Bundeszuschüsse aus Steuermitteln, z. B. für Leistungen, die nicht durch Beiträge gedeckt sind.",
          "Umlageverfahren („Generationenvertrag“): Die Einnahmen werden direkt für die laufenden Renten ausgegeben. Es gibt kein persönliches Sparkonto."
        ]
      },
      {
        title: "Beitragszeiten und Rentenanspruch",
        points: [
          "Die Rentenhöhe hängt vor allem von den Entgeltpunkten ab. Wer ein Jahr lang genau das Durchschnittsentgelt aller Versicherten verdient, erhält einen Entgeltpunkt.",
          "Mehr Verdienst und mehr Versicherungsjahre führen zu einer höheren Rente.",
          "Auch Kindererziehungszeiten, Pflegezeiten und bestimmte Ausbildungszeiten können angerechnet werden.",
          "Die Sozialversicherungsnummer ist zugleich die Rentenversicherungsnummer. Sie wird von der Deutschen Rentenversicherung vergeben."
        ]
      },
      {
        title: "Demografischer Wandel",
        points: [
          "Die Menschen leben länger und beziehen ihre Rente länger.",
          "Die geburtenstarken Jahrgänge („Babyboomer“) gehen in Rente, gleichzeitig kommen weniger junge Beitragszahler nach.",
          "Anfang der 1960er-Jahre kamen rund sechs Beitragszahler auf einen Altersrentner, heute sind es nur noch rund zwei.",
          "Mit dem Rentenpaket 2025 wurde die „Haltelinie“ verlängert: Das Rentenniveau soll bis 2031 nicht unter 48 % sinken."
        ]
      }
    ],
    facts: [
      ["Beitragssatz 2026", "18,6 % (je 9,3 %)"],
      ["Beitragsbemessungsgrenze 2026", "8.450 € pro Monat"],
      ["Regelaltersgrenze", "67 Jahre (ab Jahrgang 1964)"],
      ["Allgemeine Wartezeit", "5 Jahre"]
    ],
    connections: [
      "Je weniger Beitragszahler auf einen Rentner kommen, desto stärker steigen im Umlageverfahren entweder die Beiträge, die Steuerzuschüsse oder es sinkt das Rentenniveau.",
      "Die gesetzliche Rente allein reicht oft nicht, um den Lebensstandard im Alter zu halten. Deshalb werden betriebliche und private Altersvorsorge empfohlen.",
      "Träger sind die Deutsche Rentenversicherung Bund, die Regionalträger (z. B. DRV Baden-Württemberg) und die Deutsche Rentenversicherung Knappschaft-Bahn-See."
    ],
    examples: [
      {
        title: "Die erste Gehaltsabrechnung",
        text: "Eine Auszubildende verdient 1.100 € brutto. Für die Rentenversicherung werden 9,3 % von ihrem Gehalt abgezogen (102,30 €). Der Ausbildungsbetrieb zahlt denselben Betrag zusätzlich."
      },
      {
        title: "Reha statt Rente",
        text: "Ein Lagerist hat starke Rückenprobleme. Die Rentenversicherung bezahlt eine medizinische Reha, damit er weiter arbeiten kann und keine Erwerbsminderungsrente braucht."
      },
      {
        title: "Waisenrente",
        text: "Stirbt die Mutter eines 16-Jährigen, kann er aus ihrer Versicherung eine Waisenrente erhalten – grundsätzlich bis 18, während einer Ausbildung längstens bis 27."
      }
    ],
    glossary: [
      { term: "Umlageverfahren", def: "Die laufenden Beiträge finanzieren direkt die laufenden Renten." },
      { term: "Generationenvertrag", def: "Gedanke, dass die arbeitende Generation die Renten der älteren Generation zahlt." },
      { term: "Regelaltersgrenze", def: "Alter, ab dem die reguläre Altersrente ohne Abschläge beginnt (künftig 67)." },
      { term: "Allgemeine Wartezeit", def: "Mindestversicherungszeit von fünf Jahren für die Regelaltersrente." },
      { term: "Entgeltpunkt", def: "Rechengröße: ein Jahr mit Durchschnittsverdienst ergibt einen Punkt." },
      { term: "Erwerbsminderungsrente", def: "Rente, wenn jemand aus gesundheitlichen Gründen nur noch eingeschränkt arbeiten kann." },
      { term: "Hinterbliebenenrente", def: "Rente für Witwen, Witwer und Waisen nach dem Tod eines Versicherten." },
      { term: "Rentenniveau", def: "Vereinfacht: Verhältnis einer Standardrente zum Durchschnittsverdienst (Haltelinie: 48 % bis 2031)." }
    ]
  },
  {
    id: "kv",
    dat: "der Krankenversicherung",
    title: "Krankenversicherung",
    fullTitle: "Gesetzliche Krankenversicherung",
    law: "SGB V",
    color: "#0D9488",
    soft: "#E6F6F4",
    icon: "heart",
    tagline: "Medizinische Versorgung nach dem Solidaritätsprinzip",
    intro: "Die gesetzliche Krankenversicherung (GKV) sorgt dafür, dass Versicherte bei Krankheit medizinisch versorgt werden – unabhängig davon, wie viel sie verdienen. Fast 90 % der Bevölkerung sind gesetzlich krankenversichert. Arbeitnehmer sind pflichtversichert, solange ihr Einkommen die Versicherungspflichtgrenze nicht überschreitet.",
    sections: [
      {
        title: "Leistungen",
        points: [
          "Ärztliche und zahnärztliche Behandlung, Krankenhausbehandlung.",
          "Arzneimittel, Heilmittel (z. B. Physiotherapie) und Hilfsmittel (z. B. Hörgeräte).",
          "Vorsorge und Früherkennung, z. B. Gesundheits-Check-ups, Schutzimpfungen und Vorsorgeuntersuchungen.",
          "Krankengeld: ab der 7. Woche einer Arbeitsunfähigkeit, also nach den sechs Wochen Entgeltfortzahlung durch den Arbeitgeber. Es beträgt 70 % des Bruttoentgelts, höchstens 90 % des Nettoentgelts.",
          "Für viele Leistungen gibt es Zuzahlungen, z. B. bei Arzneimitteln 10 % des Preises, mindestens 5 € und höchstens 10 € (aber nie mehr als der Preis). Kinder und Jugendliche unter 18 sind weitgehend befreit."
        ]
      },
      {
        title: "Grundprinzipien",
        points: [
          "Solidaritätsprinzip: Der Beitrag richtet sich nach dem Einkommen, die Leistungen nach dem medizinischen Bedarf. Gesunde tragen Kranke, Gutverdienende tragen Geringverdienende mit.",
          "Sachleistungsprinzip: Versicherte zeigen ihre elektronische Gesundheitskarte und erhalten die Behandlung, ohne selbst zu bezahlen. Arzt oder Krankenhaus rechnen mit der Krankenkasse ab.",
          "Familienversicherung: Kinder und Ehe- oder eingetragene Lebenspartner ohne oder mit nur geringem eigenen Einkommen sind beitragsfrei mitversichert.",
          "Freie Kassenwahl: Versicherte können ihre Krankenkasse grundsätzlich selbst wählen."
        ]
      },
      {
        title: "Finanzierung",
        points: [
          "Allgemeiner Beitragssatz: 14,6 % des Bruttoentgelts, je zur Hälfte von Arbeitnehmer und Arbeitgeber.",
          "Dazu kommt ein kassenindividueller Zusatzbeitrag. Der durchschnittliche Zusatzbeitragssatz liegt 2026 bei 2,9 %. Auch er wird je zur Hälfte geteilt.",
          "Beitragsbemessungsgrenze 2026: 5.812,50 € im Monat. Versicherungspflichtgrenze 2026: 77.400 € im Jahr.",
          "Alle Beiträge fließen in den Gesundheitsfonds. Zusammen mit einem Bundeszuschuss werden daraus Zuweisungen an die Krankenkassen gezahlt."
        ]
      },
      {
        title: "Gesetzliche und private Krankenversicherung",
        points: [
          "GKV: Beitrag nach Einkommen, beitragsfreie Familienversicherung, Sachleistungsprinzip.",
          "PKV: Beitrag nach Eintrittsalter, Gesundheitszustand und gewähltem Tarif (Äquivalenzprinzip). Jede Person braucht einen eigenen Vertrag.",
          "PKV: Kostenerstattungsprinzip – der Patient erhält eine Rechnung, bezahlt sie und reicht sie zur Erstattung ein.",
          "In die PKV wechseln können vor allem Arbeitnehmer über der Versicherungspflichtgrenze, Selbstständige und Beamte."
        ]
      }
    ],
    facts: [
      ["Allgemeiner Beitragssatz", "14,6 % (je 7,3 %)"],
      ["Ø Zusatzbeitrag 2026", "2,9 % (je zur Hälfte)"],
      ["Beitragsbemessungsgrenze 2026", "5.812,50 € pro Monat"],
      ["Versicherungspflichtgrenze 2026", "77.400 € pro Jahr"]
    ],
    connections: [
      "Im Krankheitsfall zahlt zuerst sechs Wochen lang der Arbeitgeber das Entgelt weiter, danach zahlt die Krankenkasse Krankengeld.",
      "Die Pflegeversicherung ist an die Krankenversicherung gekoppelt: Wer gesetzlich krankenversichert ist, ist automatisch auch in der sozialen Pflegeversicherung versichert.",
      "Bei Arbeitsunfällen ist nicht die Krankenkasse, sondern die Unfallversicherung zuständig."
    ],
    examples: [
      {
        title: "Arztbesuch mit Karte",
        text: "Ein Azubi hat eine Mittelohrentzündung. Er zeigt beim Arzt seine Gesundheitskarte, wird behandelt und muss die Behandlung nicht selbst bezahlen. Der Arzt rechnet über die Kassenärztliche Vereinigung ab."
      },
      {
        title: "Lange krank",
        text: "Eine Industriekauffrau ist nach einer Operation zehn Wochen arbeitsunfähig. In den ersten sechs Wochen zahlt der Arbeitgeber das Gehalt weiter, ab der 7. Woche erhält sie Krankengeld von der Krankenkasse."
      },
      {
        title: "Familienversicherung",
        text: "Die Kinder eines gesetzlich versicherten Elternteils sind ohne eigenen Beitrag mitversichert, solange sie kein oder nur ein geringes eigenes Einkommen haben."
      }
    ],
    glossary: [
      { term: "Solidaritätsprinzip", def: "Beitrag nach Einkommen, Leistung nach Bedarf." },
      { term: "Sachleistungsprinzip", def: "Behandlung gegen Vorlage der Gesundheitskarte, Abrechnung direkt mit der Kasse." },
      { term: "Kostenerstattungsprinzip", def: "Patient zahlt die Rechnung selbst und bekommt das Geld erstattet (typisch für die PKV)." },
      { term: "Zusatzbeitrag", def: "Kassenindividueller Beitrag zusätzlich zu den 14,6 %, je zur Hälfte geteilt." },
      { term: "Gesundheitsfonds", def: "Zentrale Sammelstelle der Beiträge, aus der die Kassen Zuweisungen erhalten." },
      { term: "Familienversicherung", def: "Beitragsfreie Mitversicherung von Kindern und Ehepartnern ohne eigenes Einkommen." },
      { term: "Versicherungspflichtgrenze", def: "Einkommensgrenze, oberhalb derer Arbeitnehmer in die PKV wechseln dürfen." },
      { term: "Krankengeld", def: "Entgeltersatz der Krankenkasse ab der 7. Woche der Arbeitsunfähigkeit." }
    ]
  },
  {
    id: "pv",
    dat: "der Pflegeversicherung",
    title: "Pflegeversicherung",
    fullTitle: "Soziale Pflegeversicherung",
    law: "SGB XI",
    color: "#7C3AED",
    soft: "#F2ECFE",
    icon: "hands",
    tagline: "Unterstützung bei dauerhafter Pflegebedürftigkeit",
    intro: "Die soziale Pflegeversicherung gibt es seit 1995. Sie ist der jüngste Zweig der Sozialversicherung. Sie hilft Menschen, die dauerhaft auf Unterstützung im Alltag angewiesen sind – zu Hause oder im Pflegeheim. Sie ist eine Teilleistungsversicherung: Sie deckt nicht alle Kosten der Pflege ab.",
    sections: [
      {
        title: "Krankheit oder Pflegebedürftigkeit?",
        points: [
          "Krankheit: Die Krankenversicherung behandelt mit dem Ziel, die Krankheit zu heilen oder Beschwerden zu lindern.",
          "Pflegebedürftigkeit: Ein Mensch ist aus gesundheitlichen Gründen in seiner Selbstständigkeit beeinträchtigt und braucht dauerhaft – voraussichtlich mindestens sechs Monate – Hilfe im Alltag.",
          "Grundsatz: „Die Pflegeversicherung folgt der Krankenversicherung.“ Wer gesetzlich krankenversichert ist, ist automatisch in der sozialen Pflegeversicherung versichert."
        ]
      },
      {
        title: "Pflegegrade und Begutachtung",
        points: [
          "Es gibt fünf Pflegegrade (seit 2017). Pflegegrad 1 bedeutet geringe, Pflegegrad 5 schwerste Beeinträchtigung der Selbstständigkeit mit besonderen Anforderungen an die pflegerische Versorgung.",
          "Der Antrag wird bei der Pflegekasse gestellt. Bei gesetzlich Versicherten begutachtet der Medizinische Dienst (MD) die Situation, die Pflegekasse entscheidet.",
          "Bewertet werden sechs Lebensbereiche, z. B. Mobilität, Selbstversorgung sowie geistige und kommunikative Fähigkeiten."
        ]
      },
      {
        title: "Leistungen",
        points: [
          "Häusliche Pflege: Pflegegeld (ab Pflegegrad 2), wenn z. B. Angehörige pflegen, oder Pflegesachleistungen, wenn ein ambulanter Pflegedienst kommt. Beides lässt sich kombinieren.",
          "Pflegegeld ist niedriger als der Betrag für Pflegesachleistungen, weil professionelle Pflege teurer ist.",
          "Weitere Leistungen: Tages- und Nachtpflege, Kurzzeitpflege, Pflegehilfsmittel, Zuschüsse für einen barrierearmen Umbau der Wohnung, Entlastungsbetrag.",
          "Stationäre Pflege: Die Pflegekasse zahlt einen Zuschuss zu den Pflegekosten im Heim. Unterkunft, Verpflegung und Investitionskosten müssen die Bewohner selbst tragen (Eigenanteil).",
          "Grundsatz „ambulant vor stationär“: Pflegebedürftige sollen möglichst lange zu Hause leben können."
        ]
      },
      {
        title: "Finanzierung",
        points: [
          "Beitragssatz 2026: 3,6 % des Bruttoentgelts. Arbeitgeber und Arbeitnehmer zahlen je 1,8 %.",
          "Kinderlose ab 23 Jahren zahlen einen Zuschlag von 0,6 %, den sie allein tragen (Arbeitnehmeranteil dann 2,4 %).",
          "Eltern mit mehreren Kindern unter 25 Jahren erhalten ab dem zweiten Kind einen Abschlag von 0,25 % je Kind (bis zum fünften Kind).",
          "Sonderregel Sachsen: Dort zahlen Arbeitnehmer 2,3 % und Arbeitgeber 1,3 %, weil in Sachsen der Buß- und Bettag ein Feiertag geblieben ist.",
          "Es gilt dieselbe Beitragsbemessungsgrenze wie in der Krankenversicherung (2026: 5.812,50 € im Monat). Träger sind die Pflegekassen, die bei den Krankenkassen angesiedelt sind."
        ]
      }
    ],
    facts: [
      ["Beitragssatz 2026", "3,6 % (je 1,8 %)"],
      ["Kinderlosenzuschlag", "+0,6 % ab 23 Jahren"],
      ["Pflegegrade", "1 bis 5"],
      ["Begutachtung", "Medizinischer Dienst (MD)"]
    ],
    connections: [
      "Mit der Alterung der Gesellschaft steigt die Zahl der Pflegebedürftigen und damit der Finanzbedarf der Pflegeversicherung.",
      "Gleichzeitig fehlen Pflegefachkräfte. Höhere Löhne in der Pflege sind wichtig, erhöhen aber auch die Kosten und die Eigenanteile im Heim.",
      "Medizinische Behandlungspflege zu Hause (z. B. Verbandswechsel nach ärztlicher Verordnung) gehört zur häuslichen Krankenpflege und wird in der Regel von der Krankenkasse bezahlt."
    ],
    examples: [
      {
        title: "Pflege durch die Tochter",
        text: "Herr Krüger hat Pflegegrad 3. Seine Tochter versorgt ihn zu Hause. Er erhält Pflegegeld und kann es an seine Tochter als Anerkennung weitergeben."
      },
      {
        title: "Pflegedienst",
        text: "Frau Yilmaz wird morgens und abends von einem ambulanten Pflegedienst beim Waschen und Anziehen unterstützt. Der Dienst rechnet als Pflegesachleistung direkt mit der Pflegekasse ab."
      },
      {
        title: "Beitrag für Kinderlose",
        text: "Ein 24-jähriger Industriekaufmann ohne Kinder zahlt 2,4 % Pflegeversicherungsbeitrag, sein Arbeitgeber 1,8 %."
      }
    ],
    glossary: [
      { term: "Pflegebedürftigkeit", def: "Dauerhafte (mind. 6 Monate) gesundheitlich bedingte Einschränkung der Selbstständigkeit." },
      { term: "Pflegegrad", def: "Einstufung von 1 bis 5 je nach Schwere der Beeinträchtigung." },
      { term: "Medizinischer Dienst", def: "Begutachtet bei gesetzlich Versicherten, ob und wie stark jemand pflegebedürftig ist." },
      { term: "Pflegegeld", def: "Geldleistung für Pflegebedürftige, die z. B. von Angehörigen gepflegt werden." },
      { term: "Pflegesachleistung", def: "Pflege durch einen ambulanten Pflegedienst, abgerechnet mit der Pflegekasse." },
      { term: "Eigenanteil", def: "Kosten im Pflegeheim, die Bewohner selbst zahlen müssen." },
      { term: "Kinderlosenzuschlag", def: "Zusätzlicher Beitrag von 0,6 % für Kinderlose ab 23 Jahren." },
      { term: "Teilleistungsversicherung", def: "Die Pflegeversicherung übernimmt nur einen Teil der Pflegekosten." }
    ]
  },
  {
    id: "alv",
    dat: "der Arbeitslosenversicherung",
    title: "Arbeitslosenversicherung",
    fullTitle: "Gesetzliche Arbeitslosenversicherung",
    law: "SGB III",
    color: "#DB2777",
    soft: "#FDECF4",
    icon: "briefcase",
    tagline: "Absicherung bei Arbeitslosigkeit und Hilfe bei der Jobsuche",
    intro: "Die Arbeitslosenversicherung sichert Beschäftigte finanziell ab, wenn sie ihren Arbeitsplatz verlieren. Noch wichtiger ist ihr Ziel, Arbeitslosigkeit zu vermeiden oder schnell zu beenden – durch Beratung, Vermittlung und Weiterbildung. Träger ist die Bundesagentur für Arbeit mit ihren Agenturen für Arbeit vor Ort.",
    sections: [
      {
        title: "Aufgaben und Leistungen",
        points: [
          "Arbeitsvermittlung, Berufsberatung und Ausbildungsvermittlung.",
          "Förderung der beruflichen Weiterbildung, z. B. mit einem Bildungsgutschein.",
          "Arbeitslosengeld (ALG I) als Entgeltersatz bei Arbeitslosigkeit.",
          "Kurzarbeitergeld, wenn ein Betrieb wegen eines vorübergehenden erheblichen Arbeitsausfalls die Arbeitszeit verringert.",
          "Insolvenzgeld, wenn der Arbeitgeber zahlungsunfähig ist (finanziert über eine Umlage der Arbeitgeber von 0,15 %)."
        ]
      },
      {
        title: "Arbeitslosengeld I – Voraussetzungen",
        points: [
          "Arbeitslos sein: keine Beschäftigung (oder weniger als 15 Stunden pro Woche), eigene Bemühungen um Arbeit und Verfügbarkeit für die Vermittlung.",
          "Persönliche Arbeitslosmeldung bei der Agentur für Arbeit.",
          "Anwartschaftszeit: In den letzten 30 Monaten mindestens 12 Monate versicherungspflichtig beschäftigt.",
          "Arbeitsuchend melden: spätestens drei Monate vor dem Ende des Arbeitsverhältnisses. Erfährt man später davon, innerhalb von drei Tagen. Sonst droht eine Sperrzeit von einer Woche."
        ]
      },
      {
        title: "Höhe und Dauer",
        points: [
          "Höhe: 60 % des pauschalierten Nettoentgelts (Leistungsentgelt), mit mindestens einem Kind 67 %.",
          "Dauer: abhängig von Versicherungszeit und Alter, unter 50 Jahren höchstens 12 Monate, ab 58 Jahren bis zu 24 Monate.",
          "Wer selbst kündigt, ohne einen wichtigen Grund zu haben, bekommt in der Regel eine Sperrzeit von zwölf Wochen."
        ]
      },
      {
        title: "Finanzierung",
        points: [
          "Beitragssatz 2026: 2,6 % des Bruttoentgelts, je zur Hälfte von Arbeitnehmer und Arbeitgeber (je 1,3 %).",
          "Es gilt dieselbe Beitragsbemessungsgrenze wie in der Rentenversicherung: 8.450 € im Monat (2026)."
        ]
      },
      {
        title: "ALG I und Grundsicherung",
        points: [
          "ALG I ist eine Versicherungsleistung: aus Beiträgen finanziert, abhängig vom früheren Verdienst, zeitlich begrenzt und ohne Prüfung des Vermögens.",
          "Die Grundsicherung für Arbeitsuchende (SGB II) ist eine steuerfinanzierte Leistung des Jobcenters. Sie wird nur gezahlt, wenn jemand hilfebedürftig ist; Einkommen und Vermögen werden geprüft.",
          "Das frühere „Bürgergeld“ wurde 2026 durch die neue Grundsicherung (Grundsicherungsgeld) ersetzt."
        ]
      }
    ],
    facts: [
      ["Beitragssatz 2026", "2,6 % (je 1,3 %)"],
      ["Träger", "Bundesagentur für Arbeit"],
      ["ALG I", "60 % bzw. 67 % (mit Kind)"],
      ["Anwartschaftszeit", "12 Monate in 30 Monaten"]
    ],
    connections: [
      "Endet der Anspruch auf ALG I und reicht das Einkommen nicht, kann Grundsicherung beim Jobcenter beantragt werden.",
      "Während des Bezugs von ALG I zahlt die Bundesagentur für Arbeit auch Beiträge zur Kranken-, Pflege- und Rentenversicherung.",
      "Weiterbildung beugt Arbeitslosigkeit vor – gerade wenn sich Berufe durch die Digitalisierung verändern."
    ],
    examples: [
      {
        title: "Kündigung erhalten",
        text: "Sarah erhält am 2. März die Kündigung zum 31. März. Sie muss sich innerhalb von drei Tagen bei der Agentur für Arbeit arbeitsuchend melden – das geht auch online."
      },
      {
        title: "Kurzarbeit",
        text: "Wegen eines Auftragseinbruchs arbeitet ein Maschinenbauer drei Monate lang nur noch 60 % der Zeit. Die Agentur für Arbeit gleicht einen Teil des Verdienstausfalls mit Kurzarbeitergeld aus."
      },
      {
        title: "Neue Qualifikation",
        text: "Ein arbeitsloser Lagerist erhält einen Bildungsgutschein und macht eine Weiterbildung zur Fachkraft für Lagerlogistik."
      }
    ],
    glossary: [
      { term: "Bundesagentur für Arbeit", def: "Träger der Arbeitslosenversicherung mit den Agenturen für Arbeit." },
      { term: "Arbeitslosengeld I", def: "Beitragsfinanzierter Entgeltersatz: 60 % bzw. 67 % des Leistungsentgelts." },
      { term: "Anwartschaftszeit", def: "Mindestens 12 Monate Versicherungspflicht in den letzten 30 Monaten." },
      { term: "Sperrzeit", def: "Zeitraum ohne Arbeitslosengeld, z. B. nach einer Eigenkündigung ohne wichtigen Grund." },
      { term: "Kurzarbeitergeld", def: "Ausgleich für Verdienstausfall bei vorübergehend verkürzter Arbeitszeit." },
      { term: "Bildungsgutschein", def: "Zusage der Agentur für Arbeit, eine Weiterbildung zu bezahlen." },
      { term: "Grundsicherung", def: "Steuerfinanzierte Leistung des Jobcenters bei Hilfebedürftigkeit (SGB II)." },
      { term: "Jobcenter", def: "Zuständige Stelle für die Grundsicherung für Arbeitsuchende." }
    ]
  },
  {
    id: "pr",
    dat: "den Problemen der Sozialversicherung",
    title: "Probleme der Sozialversicherung",
    fullTitle: "Probleme der Sozialversicherung",
    law: "Zukunft",
    color: "#B45309",
    soft: "#FDF4E3",
    icon: "chart",
    tagline: "Demografie, Generationenvertrag, Kosten und Lösungsansätze",
    intro: "Die Sozialversicherung wird überwiegend aus Beiträgen der Beschäftigten und Arbeitgeber finanziert. Wenn sich die Bevölkerung verändert und die Kosten steigen, gerät dieses System unter Druck. Für die Zukunft gibt es verschiedene Lösungsansätze – jeder hat Vor- und Nachteile.",
    sections: [
      {
        title: "Demografischer Wandel",
        points: [
          "Die Geburtenrate liegt seit Jahrzehnten deutlich unter dem Wert, der für eine stabile Bevölkerungszahl nötig wäre (etwa 2,1 Kinder pro Frau).",
          "Die Lebenserwartung ist stark gestiegen. Renten werden dadurch im Durchschnitt deutlich länger bezogen als früher.",
          "Die geburtenstarken Jahrgänge der „Babyboomer“ gehen in Rente.",
          "Folge: Anfang der 1960er-Jahre kamen rund sechs Beitragszahler auf einen Altersrentner, heute sind es nur noch rund zwei – Tendenz weiter sinkend."
        ]
      },
      {
        title: "Steigende Ausgaben",
        points: [
          "Gesundheit: Medizinischer Fortschritt ermöglicht bessere, aber oft teurere Behandlungen. Ältere Menschen brauchen mehr medizinische Versorgung. Die Zusatzbeiträge der Krankenkassen sind deshalb gestiegen (Durchschnitt 2026: 2,9 %).",
          "Pflege: Die Zahl der Pflegebedürftigen steigt. Höhere Löhne für Pflegekräfte sind notwendig, erhöhen aber die Kosten.",
          "Fachkräftemangel in der Pflege: Viele Stellen bleiben unbesetzt, die Arbeitsbelastung ist hoch."
        ]
      },
      {
        title: "Generationenvertrag unter Druck",
        points: [
          "Der Generationenvertrag ist kein unterschriebener Vertrag, sondern ein Grundgedanke der Rentenversicherung: Die erwerbstätige Generation finanziert mit ihren Beiträgen die Renten der älteren Generation – und erwartet, später selbst von der nächsten Generation versorgt zu werden.",
          "Technisch steckt dahinter das Umlageverfahren: Die Beiträge werden nicht angespart, sondern sofort für die laufenden Renten ausgegeben.",
          "Das funktioniert gut, solange genügend Beitragszahler nachkommen. Durch den demografischen Wandel muss eine kleinere junge Generation immer mehr Rentner mitfinanzieren.",
          "Auch in der Kranken- und Pflegeversicherung tragen die Jüngeren einen großen Teil der Kosten der Älteren mit: Ältere Menschen brauchen mehr Leistungen, die Beiträge richten sich aber nach dem Einkommen."
        ]
      },
      {
        title: "Die Beitragsbemessungsgrenze",
        points: [
          "Beiträge werden nur bis zu einer bestimmten Einkommenshöhe erhoben, der Beitragsbemessungsgrenze. 2026 liegt sie bei 8.450 € im Monat in der Renten- und Arbeitslosenversicherung und bei 5.812,50 € in der Kranken- und Pflegeversicherung.",
          "Der Teil des Einkommens, der über der Grenze liegt, ist beitragsfrei. Wer sehr gut verdient, zahlt deshalb – gemessen am gesamten Einkommen – einen geringeren Prozentsatz.",
          "Die Grenzen werden jedes Jahr an die Lohnentwicklung angepasst.",
          "Lösungsansatz „Grenze deutlich anheben oder abschaffen“: Vorteil – mehr Beitragseinnahmen, Gutverdienende werden stärker beteiligt. Nachteil – höhere Belastung für Gutverdienende und Arbeitgeber; in der Rentenversicherung entstehen durch höhere Beiträge auch höhere Rentenansprüche, die später bezahlt werden müssen."
        ]
      },
      {
        title: "Generationengerechtigkeit",
        points: [
          "Die Lasten sollen fair zwischen den Generationen verteilt werden.",
          "Steigende Beiträge belasten vor allem die junge, arbeitende Generation und die Arbeitgeber (höhere Lohnnebenkosten).",
          "Sinkende Leistungen treffen vor allem heutige und künftige Rentner und Pflegebedürftige."
        ]
      },
      {
        title: "Lösungsansätze mit Vor- und Nachteilen",
        points: [
          "Höhere Beitragssätze: schnell wirksam, aber höhere Lohnnebenkosten und weniger Netto für Beschäftigte.",
          "Höhere Steuerzuschüsse: verteilt die Last auf alle Steuerzahler, belastet aber den Bundeshaushalt.",
          "Späterer Renteneintritt: längere Beitragszahlung und kürzere Rentenbezugsdauer, aber schwer für Menschen in körperlich belastenden Berufen.",
          "Niedrigeres Rentenniveau: entlastet Beitragszahler, erhöht aber das Risiko von Altersarmut.",
          "Mehr Beschäftigte: Fachkräftezuwanderung, höhere Erwerbstätigkeit von Frauen und Älteren (z. B. durch die steuerliche „Aktivrente“ seit 2026). Wirkt langfristig und stärkt die Einnahmen, erfordert aber gute Rahmenbedingungen wie Kinderbetreuung und Integration.",
          "Kapitalgedeckte Vorsorge (betrieblich, privat oder staatlich organisiert): weniger abhängig von der Zahl der Beitragszahler, aber Kapitalmarktrisiken und lange Aufbauzeit.",
          "Höhere Beitragsbemessungsgrenze: mehr Einnahmen von Gutverdienenden, aber in der Rentenversicherung auch höhere spätere Ansprüche.",
          "Bürgerversicherung: Auch Beamte und Selbstständige sollen in das gesetzliche System einzahlen. Das verbreitert die Einnahmebasis, die neuen Mitglieder erwerben aber auch Ansprüche; der Umbau ist rechtlich und politisch umstritten."
        ]
      }
    ],
    facts: [
      ["Beitragszahler je Altersrentner", "früher ca. 6, heute ca. 2"],
      ["Rentenniveau", "Haltelinie 48 % bis 2031"],
      ["Ø Zusatzbeitrag KV 2026", "2,9 %"],
      ["Gesamtbeitrag (ohne UV)", "über 40 % des Bruttolohns"]
    ],
    connections: [
      "Im Umlageverfahren gibt es drei klassische Stellschrauben: Beiträge, Leistungsniveau und Rentenalter. Dazu kommen Steuerzuschüsse und die Zahl der Beschäftigten.",
      "Jede Lösung verschiebt Lasten – zwischen Jung und Alt, zwischen Beschäftigten und Arbeitgebern oder zwischen Beitrags- und Steuerzahlern.",
      "Der Generationenvertrag hält nur, wenn beide Seiten sich auf ihn verlassen können: Junge zahlen heute, weil sie darauf vertrauen, später selbst eine angemessene Rente zu bekommen.",
      "Prävention und Gesundheitsförderung können helfen, Krankheits- und Pflegekosten langfristig zu begrenzen."
    ],
    examples: [
      {
        title: "Lohnnebenkosten",
        text: "Steigen die Beitragssätze, wird jede Arbeitsstunde für den Ausbildungsbetrieb teurer. Gleichzeitig bleibt den Beschäftigten weniger netto vom Brutto."
      },
      {
        title: "Pflegeheim",
        text: "Die Familie einer pflegebedürftigen Großmutter staunt über den hohen Eigenanteil im Pflegeheim. Die Pflegeversicherung zahlt nur einen Teil der Kosten."
      },
      {
        title: "Fachkräfte",
        text: "Ein Pflegeheim wirbt Pflegefachkräfte aus dem Ausland an und bietet bessere Arbeitszeiten, um offene Stellen zu besetzen."
      }
    ],
    glossary: [
      { term: "Demografischer Wandel", def: "Veränderung der Bevölkerungsstruktur, v. a. Alterung der Gesellschaft." },
      { term: "Lebenserwartung", def: "Durchschnittliche Zahl der Lebensjahre; steigt sie, werden Renten länger gezahlt." },
      { term: "Generationengerechtigkeit", def: "Faire Verteilung von Lasten und Leistungen zwischen Jung und Alt." },
      { term: "Lohnnebenkosten", def: "Kosten des Arbeitgebers zusätzlich zum Lohn, v. a. Sozialversicherungsbeiträge." },
      { term: "Kapitaldeckung", def: "Vorsorge, bei der Geld angespart und am Kapitalmarkt angelegt wird." },
      { term: "Bürgerversicherung", def: "Vorschlag, dass alle – auch Beamte und Selbstständige – ins gesetzliche System einzahlen." },
      { term: "Fachkräftemangel", def: "Es fehlen qualifizierte Arbeitskräfte, z. B. in der Pflege." },
      { term: "Bundeszuschuss", def: "Steuergeld, das der Bund zusätzlich an die Sozialversicherung zahlt." },
      { term: "Generationenvertrag", def: "Die arbeitende Generation finanziert die Renten der älteren und wird später selbst von der nächsten versorgt." },
      { term: "Beitragsbemessungsgrenze", def: "Einkommensgrenze, bis zu der Beiträge erhoben werden; darüber ist das Einkommen beitragsfrei." }
    ]
  }
];
var TOPIC_BY_ID = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

// server/game.js
var POINTS_CORRECT = 100;
var POINTS_WRONG = 0;
var REVEAL_SECONDS = 12;
var ANSWER_GRACE_MS = 800;
var MAX_PLAYERS = 120;
var TOPIC_IDS = TOPICS.map((t) => t.id);
var TEAM_PRESETS = [
  { name: "Team Orange", color: "#EA580C" },
  { name: "Team Blau", color: "#2563EB" },
  { name: "Team Grün", color: "#16A34A" },
  { name: "Team Lila", color: "#7C3AED" },
  { name: "Team Pink", color: "#DB2777" },
  { name: "Team Gelb", color: "#CA8A04" }
];
var MODES = ["einzel", "team", "klasse"];
var CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function makeCode(len = 5) {
  let s = "";
  for (let i = 0; i < len; i++) s += CODE_ALPHABET[randomInt(CODE_ALPHABET.length)];
  return s;
}
var makeToken = () => randomBytes(18).toString("base64url");
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function cleanName(raw, max = 20) {
  if (typeof raw !== "string") return "";
  return raw.replace(/[\u0000-\u001F\u007F<>]/g, "").replace(/\s+/g, " ").trim().slice(0, max);
}
function validateSettings(input = {}) {
  const errors = [];
  const name = cleanName(input.name ?? "", 40) || "Sozialversicherung-Quiz";
  const mode = MODES.includes(input.mode) ? input.mode : null;
  if (!mode) errors.push("Bitte wähle eine Spielvariante.");
  let topics = Array.isArray(input.topics) ? input.topics.filter((t) => TOPIC_IDS.includes(t)) : [];
  topics = [...new Set(topics)];
  if (topics.length === 0) errors.push("Bitte wähle mindestens ein Thema.");
  const available = QUESTIONS.filter((q) => topics.includes(q.topic)).length;
  let count = Number.parseInt(input.count, 10);
  if (!Number.isFinite(count) || count < 3) count = 10;
  count = Math.min(count, 40, available || count);
  let timeLimit = Number.parseInt(input.timeLimit, 10);
  if (![0, 10, 15, 20, 30, 45, 60].includes(timeLimit)) timeLimit = 20; // 0 = keine Zeitbegrenzung
  let teamCount = Number.parseInt(input.teamCount, 10);
  if (!Number.isFinite(teamCount)) teamCount = 2;
  teamCount = Math.max(2, Math.min(6, teamCount));
  return { errors, settings: { name, mode, topics, count, timeLimit, teamCount } };
}
function pickQuestions(topics, count) {
  const pools = topics.map((t) => shuffle(QUESTIONS.filter((q) => q.topic === t)));
  const picked = [];
  let i = 0;
  while (picked.length < count && pools.some((p) => p.length)) {
    const pool = pools[i % pools.length];
    if (pool.length) picked.push(pool.pop());
    i++;
  }
  return shuffle(picked).map((q) => ({
    id: q.id,
    // Wahr/Falsch bleibt in fester Reihenfolge, sonst Antworten mischen
    order: q.type === "tf" ? q.options.map((_, k) => k) : shuffle(q.options.map((_, k) => k))
  }));
}
var QMAP = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
var Room = class {
  constructor(settings, { now = Date.now, setTimer = setTimeout, clearTimer = clearTimeout } = {}) {
    this.code = null;
    this.settings = settings;
    this.hostToken = makeToken();
    this.players = /* @__PURE__ */ new Map();
    this.tokens = /* @__PURE__ */ new Map();
    this.teams = settings.mode === "team" ? TEAM_PRESETS.slice(0, settings.teamCount).map((t, i) => ({ id: "t" + (i + 1), ...t })) : [];
    this.now = now;
    this.setTimer = setTimer;
    this.clearTimer = clearTimer;
    this.timer = null;
    this.listeners = /* @__PURE__ */ new Set();
    this.round = 0;
    this.resetGame();
    this.createdAt = this.now();
    this.lastActivity = this.createdAt;
  }
  resetGame() {
    this.phase = "lobby";
    this.paused = false;
    this.index = -1;
    this.questions = [];
    this.endsAt = null;
    this.remainingMs = null;
    this.answers = [];
    for (const p of this.players.values()) p.score = 0;
    this.clearPhaseTimer();
  }
  // ───────── Spieler ─────────
  addPlayer(rawName, teamId, token) {
    this.touch();
    if (token && this.tokens.has(token)) {
      const p = this.players.get(this.tokens.get(token));
      return { ok: true, player: p, rejoined: true };
    }
    const name = cleanName(rawName);
    if (name.length < 2) return { ok: false, error: "NAME_INVALID", message: "Bitte gib einen Namen mit mindestens 2 Zeichen ein." };
    if (this.phase === "finished") return { ok: false, error: "GAME_OVER", message: "Dieses Spiel ist bereits beendet." };
    if (this.players.size >= MAX_PLAYERS) return { ok: false, error: "ROOM_FULL", message: "Dieser Spielraum ist voll." };
    const lower = name.toLocaleLowerCase("de");
    for (const p of this.players.values()) {
      if (p.name.toLocaleLowerCase("de") === lower) {
        return { ok: false, error: "NAME_TAKEN", message: "Dieser Name ist schon vergeben. Bitte wähle einen anderen." };
      }
    }
    const id = "p" + makeToken().slice(0, 8);
    const tok = makeToken();
    const player = { id, token: tok, name, team: null, score: 0, connected: 0, joinedAt: this.now() };
    if (this.teams.length) player.team = this.teams.some((t) => t.id === teamId) ? teamId : this.smallestTeam();
    this.players.set(id, player);
    this.tokens.set(tok, id);
    this.emit();
    return { ok: true, player, rejoined: false };
  }
  smallestTeam() {
    const counts = Object.fromEntries(this.teams.map((t) => [t.id, 0]));
    for (const p of this.players.values()) if (p.team in counts) counts[p.team]++;
    return this.teams.slice().sort((a, b) => counts[a.id] - counts[b.id])[0].id;
  }
  setTeam(token, teamId) {
    const p = this.playerByToken(token);
    if (!p) return { ok: false, error: "NOT_IN_GAME", message: "Du bist nicht in diesem Spiel." };
    if (!this.teams.some((t) => t.id === teamId)) return { ok: false, error: "TEAM_INVALID", message: "Dieses Team gibt es nicht." };
    if (this.phase !== "lobby") return { ok: false, error: "TOO_LATE", message: "Teams können nur in der Lobby gewechselt werden." };
    p.team = teamId;
    this.touch();
    this.emit();
    return { ok: true };
  }
  shuffleTeams() {
    if (!this.teams.length || this.phase !== "lobby") return;
    const list = shuffle([...this.players.values()]);
    list.forEach((p, i) => {
      p.team = this.teams[i % this.teams.length].id;
    });
    this.emit();
  }
  removePlayer(id) {
    const p = this.players.get(id);
    if (!p) return;
    this.players.delete(id);
    this.tokens.delete(p.token);
    for (const m of this.answers) m.delete(id);
    this.emit();
    this.checkAllAnswered();
  }
  playerByToken(token) {
    const id = this.tokens.get(token);
    return id ? this.players.get(id) : null;
  }
  // ───────── Ablauf ─────────
  start() {
    if (this.phase !== "lobby") return { ok: false, message: "Das Spiel läuft bereits." };
    if (this.players.size < 1) return { ok: false, message: "Es muss mindestens eine Person beigetreten sein." };
    this.round++;
    this.questions = pickQuestions(this.settings.topics, this.settings.count);
    this.answers = this.questions.map(() => /* @__PURE__ */ new Map());
    for (const p of this.players.values()) p.score = 0;
    this.openQuestion(0);
    return { ok: true };
  }
  openQuestion(i) {
    this.clearPhaseTimer();
    this.index = i;
    this.phase = "question";
    this.paused = false;
    this.remainingMs = null;
    if (this.settings.timeLimit > 0) {
      this.endsAt = this.now() + this.settings.timeLimit * 1e3;
      this.armTimer(this.endsAt - this.now(), () => this.reveal());
    } else {
      // Keine Zeitbegrenzung: aufgelöst wird, wenn alle geantwortet haben oder die Moderation auflöst.
      this.endsAt = null;
    }
    this.touch();
    this.emit();
  }
  reveal() {
    if (this.phase !== "question") return;
    this.clearPhaseTimer();
    this.phase = "reveal";
    this.paused = false;
    this.endsAt = null;
    if (this.settings.mode !== "klasse") {
      this.endsAt = this.now() + REVEAL_SECONDS * 1e3;
      this.armTimer(REVEAL_SECONDS * 1e3, () => this.next());
    }
    this.touch();
    this.emit();
  }
  next() {
    if (this.phase === "question") return this.reveal();
    if (this.phase !== "reveal") return;
    if (this.index + 1 >= this.questions.length) return this.finish();
    this.openQuestion(this.index + 1);
  }
  finish() {
    this.clearPhaseTimer();
    this.phase = "finished";
    this.paused = false;
    this.endsAt = null;
    this.touch();
    this.emit();
  }
  pause() {
    if (this.paused || !["question", "reveal"].includes(this.phase)) return;
    this.paused = true;
    this.remainingMs = this.endsAt ? Math.max(0, this.endsAt - this.now()) : null;
    this.endsAt = null;
    this.clearPhaseTimer();
    this.emit();
  }
  resume() {
    if (!this.paused) return;
    this.paused = false;
    if (this.remainingMs != null) {
      const ms = Math.max(this.phase === "question" ? 3e3 : 1e3, this.remainingMs);
      this.endsAt = this.now() + ms;
      this.armTimer(ms, () => this.phase === "question" ? this.reveal() : this.next());
    }
    this.remainingMs = null;
    this.emit();
    if (this.phase === "question" && !this.endsAt) this.checkAllAnswered();
  }
  restart() {
    this.resetGame();
    this.touch();
    this.emit();
  }
  armTimer(ms, fn) {
    this.clearPhaseTimer();
    this.timer = this.setTimer(fn, ms);
  }
  clearPhaseTimer() {
    if (this.timer) this.clearTimer(this.timer);
    this.timer = null;
  }
  // ───────── Antworten ─────────
  answer(token, qIndex, choice) {
    const p = this.playerByToken(token);
    if (!p) return { ok: false, error: "NOT_IN_GAME", message: "Du bist nicht in diesem Spiel." };
    if (this.phase !== "question" || qIndex !== this.index) return { ok: false, error: "CLOSED", message: "Für diese Frage können keine Antworten mehr abgegeben werden." };
    if (this.paused) return { ok: false, error: "PAUSED", message: "Das Spiel ist pausiert." };
    if (this.endsAt && this.now() > this.endsAt + ANSWER_GRACE_MS) return { ok: false, error: "TIME_UP", message: "Die Zeit ist abgelaufen." };
    const slot = this.questions[this.index];
    if (!Number.isInteger(choice) || choice < 0 || choice >= slot.order.length) return { ok: false, error: "BAD_CHOICE", message: "Ungültige Antwort." };
    const map = this.answers[this.index];
    if (map.has(p.id)) return { ok: true, duplicate: true };
    const correct = slot.order[choice] === QMAP[slot.id].answer;
    map.set(p.id, { choice, correct });
    p.score += correct ? POINTS_CORRECT : POINTS_WRONG;
    this.touch();
    this.emit();
    this.checkAllAnswered();
    return { ok: true, duplicate: false };
  }
  checkAllAnswered() {
    if (this.phase !== "question" || this.paused) return;
    const active = [...this.players.values()].filter((p) => p.connected > 0);
    if (active.length === 0) return;
    const map = this.answers[this.index];
    if (active.every((p) => map.has(p.id))) {
      this.armTimer(900, () => this.reveal());
    }
  }
  // ───────── Auswertung ─────────
  ranking() {
    const list = [...this.players.values()].map((p) => ({ id: p.id, name: p.name, team: p.team, score: p.score }));
    list.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, "de"));
    list.forEach((e) => {
      e.rank = 1 + list.filter((o) => o.score > e.score).length;
    });
    return list;
  }
  teamRanking() {
    if (!this.teams.length) return [];
    const res = this.teams.map((t) => {
      const members = [...this.players.values()].filter((p) => p.team === t.id);
      const total = members.reduce((s, p) => s + p.score, 0);
      const avg = members.length ? Math.round(total / members.length * 10) / 10 : 0;
      return { ...t, members: members.length, total, avg };
    });
    res.sort((a, b) => b.avg - a.avg || b.total - a.total);
    res.forEach((e) => {
      e.rank = 1 + res.filter((o) => o.avg > e.avg).length;
    });
    return res;
  }
  playerStats(id) {
    const upto = this.phase === "finished" ? this.questions.length : this.phase === "reveal" ? this.index + 1 : this.index;
    let correct = 0, wrong = 0, missed = 0;
    const byTopic = {};
    for (let i = 0; i < upto; i++) {
      const q = QMAP[this.questions[i].id];
      const a = this.answers[i]?.get(id);
      byTopic[q.topic] ??= { total: 0, correct: 0 };
      byTopic[q.topic].total++;
      if (!a) missed++;
      else if (a.correct) {
        correct++;
        byTopic[q.topic].correct++;
      } else wrong++;
    }
    const total = upto;
    return { correct, wrong, missed, total, quote: total ? Math.round(correct / total * 100) : 0, byTopic };
  }
  publicQuestion(i) {
    const slot = this.questions[i];
    const q = QMAP[slot.id];
    return { id: q.id, topic: q.topic, type: q.type, level: q.level, text: q.q, options: slot.order.map((k) => q.options[k]) };
  }
  revealInfo(i) {
    const slot = this.questions[i];
    const q = QMAP[slot.id];
    const counts = slot.order.map(() => 0);
    for (const a of this.answers[i].values()) counts[a.choice]++;
    return { correct: slot.order.indexOf(q.answer), explanation: q.explanation, counts, answered: this.answers[i].size };
  }
  solutions() {
    return this.questions.map((slot, i) => {
      const q = QMAP[slot.id];
      const correctCount = [...this.answers[i].values()].filter((a) => a.correct).length;
      return { text: q.q, topic: q.topic, answer: q.options[q.answer], explanation: q.explanation, correctCount, answered: this.answers[i].size };
    });
  }
  // Zustand für eine bestimmte Person (Moderator oder Spieler)
  view(role, playerId) {
    const base = {
      code: this.code,
      name: this.settings.name,
      mode: this.settings.mode,
      settings: { topics: this.settings.topics, count: this.settings.count, timeLimit: this.settings.timeLimit },
      teams: this.teams,
      phase: this.phase,
      paused: this.paused,
      round: this.round,
      index: this.index,
      total: this.questions.length || this.settings.count,
      endsAt: this.endsAt,
      remainingMs: this.remainingMs,
      serverNow: this.now(),
      playerCount: this.players.size,
      connectedCount: [...this.players.values()].filter((p2) => p2.connected > 0).length,
      points: POINTS_CORRECT
    };
    const showQ = ["question", "reveal"].includes(this.phase) && this.index >= 0;
    if (showQ) {
      base.question = this.publicQuestion(this.index);
      base.answeredCount = this.answers[this.index].size;
    }
    if (this.phase === "reveal") base.reveal = this.revealInfo(this.index);
    if (this.phase !== "lobby") {
      base.ranking = this.ranking();
      base.teamRanking = this.teamRanking();
    }
    if (this.phase === "finished") base.solutions = this.solutions();
    if (role === "host") {
      base.players = [...this.players.values()].map((p2) => ({
        id: p2.id,
        name: p2.name,
        team: p2.team,
        score: p2.score,
        connected: p2.connected > 0,
        answered: showQ ? this.answers[this.index].has(p2.id) : false
      }));
      if (this.phase === "finished") {
        const all = this.questions.length * Math.max(1, this.players.size);
        const corr = this.answers.reduce((s, m) => s + [...m.values()].filter((a) => a.correct).length, 0);
        base.classQuote = all ? Math.round(corr / all * 100) : 0;
      }
      return base;
    }
    const p = this.players.get(playerId);
    if (!p) return { ...base, kicked: true };
    base.me = { id: p.id, name: p.name, team: p.team, score: p.score };
    if (showQ) {
      const a = this.answers[this.index].get(p.id);
      base.myAnswer = a ? this.phase === "reveal" ? a : { choice: a.choice } : null;
    }
    if (this.phase === "lobby") base.players = [...this.players.values()].map((x) => ({ name: x.name, team: x.team }));
    if (["reveal", "finished"].includes(this.phase)) base.myStats = this.playerStats(p.id);
    return base;
  }
  // ───────── Benachrichtigung ─────────
  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
  emit() {
    for (const fn of this.listeners) {
      try {
        fn();
      } catch {
      }
    }
  }
  touch() {
    this.lastActivity = this.now();
  }
};

// server/server.js
function dataModule(mod) {
  const data = JSON.stringify(Object.fromEntries(Object.entries(mod)));
  return `const m=${data};
` + Object.keys(mod).map((k) => `export const ${k}=m.${k};`).join("\n") + "\n";
}
var DATA_MODULES = { "/js/data/questions.js": () => dataModule(questions_exports), "/js/data/topics.js": () => dataModule(topics_exports) };
var __dirname = fileURLToPath(new URL(".", import.meta.url));
var PUBLIC_DIR = resolve(__dirname, "..", "public");
var PORT = Number(process.env.PORT) || 3e3;
var HOST = process.env.HOST || "0.0.0.0";
var MAX_ROOMS = Number(process.env.MAX_ROOMS) || 300;
var ROOM_IDLE_MS = 4 * 60 * 60 * 1e3;
var rooms = /* @__PURE__ */ new Map();
var MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8"
};
function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Content-Length": Buffer.byteLength(body)
  });
  res.end(body);
}
var fail = (res, status, error, message) => sendJson(res, status, { ok: false, error, message });
function readBody(req, limit = 16 * 1024) {
  return new Promise((resolveBody, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > limit) {
        reject(new Error("TOO_LARGE"));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => {
      if (!chunks.length) return resolveBody({});
      try {
        resolveBody(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        reject(new Error("BAD_JSON"));
      }
    });
    req.on("error", reject);
  });
}
function getRoom(code) {
  return rooms.get(String(code || "").toUpperCase()) || null;
}
function createRoom(settings) {
  const room = new Room(settings);
  let code;
  do {
    code = makeCode(5);
  } while (rooms.has(code));
  room.code = code;
  rooms.set(code, room);
  let pending = null;
  room.subscribe(() => {
    if (pending) return;
    pending = setTimeout(() => {
      pending = null;
      broadcast(room);
    }, 40);
  });
  room.clients = /* @__PURE__ */ new Set();
  return room;
}
function broadcast(room) {
  for (const c of room.clients) pushState(room, c);
}
function pushState(room, client) {
  const view = room.view(client.role, client.playerId);
  client.res.write(`event: state
data: ${JSON.stringify(view)}

`);
}
function openStream(req, res, room, role, token) {
  let playerId = null;
  if (role === "host") {
    if (token !== room.hostToken) return fail(res, 403, "FORBIDDEN", "Kein Zugriff auf die Moderation dieses Spiels.");
  } else {
    const p = room.playerByToken(token);
    if (!p) return fail(res, 404, "NOT_IN_GAME", "Du bist nicht (mehr) in diesem Spiel. Bitte tritt erneut bei.");
    playerId = p.id;
  }
  res.writeHead(200, {
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-store, no-transform",
    Connection: "keep-alive",
    "X-Accel-Buffering": "no"
  });
  res.write("retry: 2000\n\n");
  const client = { res, role, playerId };
  room.clients.add(client);
  if (playerId) {
    const p = room.players.get(playerId);
    p.connected++;
    room.emit();
  }
  pushState(room, client);
  const heartbeat = setInterval(() => res.write(": ping\n\n"), 15e3);
  req.on("close", () => {
    clearInterval(heartbeat);
    room.clients.delete(client);
    if (playerId) {
      const p = room.players.get(playerId);
      if (p) {
        p.connected = Math.max(0, p.connected - 1);
        room.emit();
      }
    }
  });
}
async function handleApi(req, res, url) {
  const parts = url.pathname.split("/").filter(Boolean);
  if (parts[1] !== "rooms") return fail(res, 404, "NOT_FOUND", "Unbekannte Anfrage.");
  if (parts.length === 2 && req.method === "POST") {
    if (rooms.size >= MAX_ROOMS) return fail(res, 503, "TOO_MANY_ROOMS", "Der Server ist gerade ausgelastet. Bitte versuche es später erneut.");
    const body2 = await readBody(req);
    const { errors, settings } = validateSettings(body2);
    if (errors.length) return fail(res, 400, "INVALID_SETTINGS", errors.join(" "));
    const room2 = createRoom(settings);
    return sendJson(res, 201, { ok: true, code: room2.code, hostToken: room2.hostToken });
  }
  const room = getRoom(parts[2]);
  if (!room) return fail(res, 404, "ROOM_NOT_FOUND", "Zu diesem Code wurde kein Spiel gefunden. Bitte prüfe den Code.");
  const action = parts[3];
  if (action === "info" && req.method === "GET") {
    return sendJson(res, 200, {
      ok: true,
      code: room.code,
      name: room.settings.name,
      mode: room.settings.mode,
      teams: room.teams,
      phase: room.phase,
      playerCount: room.players.size
    });
  }
  if (action === "events" && req.method === "GET") {
    return openStream(req, res, room, url.searchParams.get("role") === "host" ? "host" : "player", url.searchParams.get("token") || "");
  }
  if (req.method !== "POST") return fail(res, 405, "METHOD", "Methode nicht erlaubt.");
  const body = await readBody(req);
  switch (action) {
    case "join": {
      const r = room.addPlayer(body.name, body.team, body.token);
      if (!r.ok) return fail(res, 400, r.error, r.message);
      return sendJson(res, 200, { ok: true, playerId: r.player.id, token: r.player.token, name: r.player.name, rejoined: r.rejoined });
    }
    case "answer": {
      const r = room.answer(String(body.token || ""), body.qIndex, body.choice);
      if (!r.ok) return fail(res, 409, r.error, r.message);
      return sendJson(res, 200, { ok: true, duplicate: r.duplicate });
    }
    case "team": {
      const r = room.setTeam(String(body.token || ""), body.team);
      if (!r.ok) return fail(res, 400, r.error, r.message);
      return sendJson(res, 200, { ok: true });
    }
    case "leave": {
      const p = room.playerByToken(String(body.token || ""));
      if (p) room.removePlayer(p.id);
      return sendJson(res, 200, { ok: true });
    }
    case "host": {
      if (body.token !== room.hostToken) return fail(res, 403, "FORBIDDEN", "Nur die Moderation darf das Spiel steuern.");
      let r = { ok: true };
      switch (body.cmd) {
        case "start":
          r = room.start();
          break;
        case "pause":
          room.pause();
          break;
        case "resume":
          room.resume();
          break;
        case "next":
          room.next();
          break;
        case "end":
          room.finish();
          break;
        case "restart":
          room.restart();
          break;
        case "shuffleTeams":
          room.shuffleTeams();
          break;
        case "kick":
          room.removePlayer(String(body.playerId || ""));
          break;
        case "close":
          for (const c of room.clients) c.res.end();
          rooms.delete(room.code);
          break;
        default:
          return fail(res, 400, "UNKNOWN_CMD", "Unbekannter Befehl.");
      }
      if (!r.ok) return fail(res, 400, "NOT_POSSIBLE", r.message);
      return sendJson(res, 200, { ok: true });
    }
    default:
      return fail(res, 404, "NOT_FOUND", "Unbekannte Anfrage.");
  }
}
function serveEmbedded(req, res, pathname) {
  const files = globalThis.__SVC_FILES;
  let f = files[pathname] || DATA_MODULES[pathname] && { t: DATA_MODULES[pathname]() };
  if (!f && !extname(pathname)) {
    pathname = "/index.html";
    f = files[pathname];
  }
  if (!f) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Nicht gefunden");
  }
  const ext = extname(pathname);
  const noCache = ext === ".html" || pathname.endsWith("sw.js") || ext === ".webmanifest";
  res.writeHead(200, {
    "Content-Type": MIME[ext] || "application/octet-stream",
    "Cache-Control": noCache ? "no-cache" : "public, max-age=300",
    "X-Content-Type-Options": "nosniff"
  });
  res.end(req.method === "HEAD" ? void 0 : f.b != null ? Buffer.from(f.b, "base64") : f.t);
}
async function serveStatic(req, res, url) {
  let pathname = decodeURIComponent(url.pathname);
  if (pathname === "/") pathname = "/index.html";
  if (globalThis.__SVC_FILES) return serveEmbedded(req, res, pathname);
  const filePath = normalize(join(PUBLIC_DIR, pathname));
  if (!filePath.startsWith(PUBLIC_DIR + sep)) return fail(res, 403, "FORBIDDEN", "Kein Zugriff.");
  let file = filePath;
  try {
    const s = await stat(file);
    if (s.isDirectory()) file = join(file, "index.html");
  } catch {
    if (!extname(pathname)) file = join(PUBLIC_DIR, "index.html");
    else {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Nicht gefunden");
    }
  }
  try {
    const data = await readFile(file);
    const ext = extname(file);
    const noCache = ext === ".html" || file.endsWith("sw.js") || ext === ".webmanifest";
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Cache-Control": noCache ? "no-cache" : "public, max-age=300",
      "X-Content-Type-Options": "nosniff"
    });
    res.end(req.method === "HEAD" ? void 0 : data);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Nicht gefunden");
  }
}
var server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  try {
    if (url.pathname === "/healthz") return sendJson(res, 200, { ok: true, rooms: rooms.size });
    if (url.pathname.startsWith("/api/")) return await handleApi(req, res, url);
    if (req.method !== "GET" && req.method !== "HEAD") return fail(res, 405, "METHOD", "Methode nicht erlaubt.");
    return await serveStatic(req, res, url);
  } catch (err) {
    if (err.message === "BAD_JSON") return fail(res, 400, "BAD_JSON", "Die Anfrage war fehlerhaft.");
    if (err.message === "TOO_LARGE") return fail(res, 413, "TOO_LARGE", "Die Anfrage war zu groß.");
    console.error(err);
    if (!res.headersSent) fail(res, 500, "SERVER_ERROR", "Auf dem Server ist ein Fehler aufgetreten.");
  }
});
setInterval(() => {
  const now = Date.now();
  for (const [code, room] of rooms) {
    if (now - room.lastActivity > ROOM_IDLE_MS && room.clients.size === 0) {
      room.clearPhaseTimer();
      rooms.delete(code);
    }
  }
}, 10 * 60 * 1e3).unref();
if (globalThis.__SVC_FILES || process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  server.listen(PORT, HOST, () => {
    console.log(`SOZIALVERSICHERUNG-CHALLENGE läuft auf http://localhost:${PORT}`);
  });
}
