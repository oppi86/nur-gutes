// Published editorial content; never derived from visitor or IdeaForge account data.
const ideas = [
  [
    "Nachbarschaft",
    "Frag nach einer konkreten Besorgung",
    "Biete jemandem in deiner Nähe an, beim nächsten ohnehin geplanten Einkauf genau eine Besorgung mitzubringen. Frag erst, was wirklich gebraucht wird.",
    "5 Minuten zum Anfragen"
  ],
  [
    "Mitmachen",
    "Kleine Rechnungen, Hilfe ohne öffentliche Profile",
    "Frag eine örtliche Sozialberatung, ob sie Menschen bei kleinen konkreten Ausgaben über einen bestehenden Hilfsfonds unterstützt. Falls nicht, frag nach dem passenden Ansprechpartner. Teile dabei weder Namen noch Rechnungen von Betroffenen.",
    "10 Minuten zum Nachfragen"
  ],
  [
    "Weitergeben",
    "Rette ein Buch vor dem Regalstaub",
    "Such ein gut erhaltenes Buch aus, das du nicht mehr liest. Bring es zu einem öffentlichen Bücherschrank, sofern dort Platz ist, oder biete es im Freundeskreis an.",
    "10 Minuten"
  ],
  [
    "Miteinander",
    "Sag der richtigen Person Danke",
    "Schreib jemandem zwei Sätze darüber, welche konkrete Hilfe dir in letzter Zeit etwas bedeutet hat. Sag, was sich dadurch für dich verändert hat.",
    "5 Minuten"
  ],
  [
    "Umwelt",
    "Sammle fünf Stücke ungefährlichen Müll",
    "Nimm auf einem ohnehin geplanten Spaziergang eine Zange oder Handschuhe mit. Sammle fünf ungefährliche Abfälle und entsorge sie richtig. Fass nichts Scharfes oder Verdächtiges an.",
    "10 Minuten"
  ],
  [
    "Zeit schenken",
    "Mach den ersten Anruf",
    "Ruf jemanden an, mit dem du lange nicht gesprochen hast, und frag zuerst, ob es gerade passt. Erzähl nicht nur von dir, sondern lass Platz für deren Woche.",
    "10 Minuten"
  ],
  [
    "Können teilen",
    "Mach aus einem Handgriff eine Anleitung",
    "Erklär einen Trick, den du gut kannst, in drei einfachen Schritten. Gib ihn jemandem, der ihn brauchen kann, und lass private Daten oder Firmenunterlagen weg.",
    "15 Minuten"
  ],
  [
    "Weitergeben",
    "Bring nur mit, was gebraucht wird",
    "Schau auf die aktuelle Bedarfsliste einer örtlichen Kleiderkammer oder eines Sozialkaufhauses. Lege genau einen sauberen Gegenstand bereit, den die Stelle tatsächlich annimmt.",
    "10 Minuten"
  ],
  [
    "Miteinander",
    "Mach einen Termin leichter zugänglich",
    "Frag beim nächsten Vereinstreffen nach Uhrzeit, stufenfreiem Zugang und einer erreichbaren Kontaktperson. Ergänze die Antworten in der Einladung, wenn du sie betreust.",
    "15 Minuten"
  ],
  [
    "Nachbarschaft",
    "Biete eine halbe Stunde Begleitung an",
    "Frag eine Person, der du vertraust, ob sie Gesellschaft bei einem Spaziergang hätte. Lass sie Strecke und Tempo wählen.",
    "30 Minuten"
  ],
  [
    "Können teilen",
    "Lies einen schwierigen Text mit",
    "Biete an, einen komplizierten Brief gemeinsam zu lesen, wenn die Person das möchte. Erkläre das Geschriebene in einfachen Worten, ohne für sie zu entscheiden oder den Brief weiterzugeben.",
    "15 Minuten"
  ],
  [
    "Mitmachen",
    "Frag einen Verein nach einer kleinen Aufgabe",
    "Such einen lokalen Verein, dessen Arbeit du gut findest. Frag, ob du einmalig eine klar begrenzte Aufgabe übernehmen kannst, statt gleich ein langfristiges Amt zu versprechen.",
    "10 Minuten zum Anfragen"
  ],
  [
    "Umwelt",
    "Teile eine Einkaufstüte länger",
    "Lege eine saubere Stofftasche griffbereit an die Tür oder gib eine überzählige Tasche an jemanden, der sie haben möchte. Dann muss beim nächsten Einkauf keine neue her.",
    "5 Minuten"
  ],
  [
    "Weitergeben",
    "Biete ein Werkzeug zum Ausleihen an",
    "Mach im Bekanntenkreis ein brauchbares Werkzeug bekannt, das du gelegentlich verleihen würdest. Klärt Rückgabe und sichere Bedienung vorher.",
    "5 Minuten zum Anbieten"
  ],
  [
    "Miteinander",
    "Hol eine stille Stimme dazu",
    "Frag bei einer Gruppenentscheidung jemanden, der noch nichts gesagt hat, ob die Person etwas ergänzen möchte. Ein Nein darf stehen bleiben.",
    "2 Minuten"
  ],
  [
    "Zeit schenken",
    "Schenk eine Viertelstunde echtes Zuhören",
    "Frag jemanden, was gerade anstrengend ist. Klär zuerst, ob die Person Rat oder nur ein offenes Ohr will, und leg das Handy beiseite.",
    "15 Minuten"
  ],
  [
    "Können teilen",
    "Hilf bei einer einzigen Handyfrage",
    "Frag, ob jemand gerade eine konkrete Handyfrage hat. Lass die Person selbst tippen und vermeide Passwörter, Konten oder private Fotos.",
    "15 Minuten"
  ],
  [
    "Nachbarschaft",
    "Räum deinen Teil des gemeinsamen Wegs frei",
    "Prüfe, ob deine eigenen Dinge im Hausflur oder auf einem gemeinsam genutzten Weg im Weg stehen. Stell sie so um, dass andere dort bequem vorbeikommen.",
    "5 Minuten"
  ],
  [
    "Umwelt",
    "Verplane ein Lebensmittel, bevor es verdirbt",
    "Such eine bald fällige Zutat und plane damit die nächste Mahlzeit. Gib nur einwandfreie Lebensmittel weiter und beachte Kühlung und Verbrauchsdatum.",
    "10 Minuten"
  ],
  [
    "Mitmachen",
    "Melde einen Hindernispunkt sachlich",
    "Wenn dir ein beschädigter Gehweg oder eine defekte Lampe auffällt, nutze den offiziellen Meldeweg deiner Gemeinde. Nenne Ort und Problem, ohne Personen oder Kennzeichen zu posten.",
    "10 Minuten"
  ],
  [
    "Miteinander",
    "Schreib eine hilfreiche, ehrliche Bewertung",
    "Wenn dich ein kleiner Betrieb gut beraten hat, beschreibe mit einem Stichpunkt, was gut war. Nenne keine privaten Details und versprich nichts im Namen des Betriebs.",
    "5 Minuten"
  ],
  [
    "Weitergeben",
    "Gib einen brauchbaren Gegenstand weiter",
    "Fotografiere einen intakten Gegenstand, den du nicht mehr nutzt. Beschreibe den Zustand ehrlich und kläre eine sichere Übergabe; veröffentliche nicht deine genaue Wohnadresse.",
    "15 Minuten"
  ],
  [
    "Können teilen",
    "Frag einen Verein nach Text-Hilfe",
    "Biete einem Verein an, nach Absprache einen Absatz auf seiner Website verständlicher zu formulieren oder Bildbeschreibungen zu ergänzen.",
    "20 Minuten"
  ],
  [
    "Miteinander",
    "Mach Verantwortung sichtbar",
    "Wenn ein Kollege oder eine Kollegin geholfen hat, nenne den konkreten Beitrag beim nächsten gemeinsamen Rückblick, sofern das für die Person passt.",
    "5 Minuten"
  ],
  [
    "Zeit schenken",
    "Vereinbare einen Anruf statt einer vagen Nachricht",
    "Wenn jemand eine schwierige Woche hat, biete zwei konkrete Zeitfenster für ein Gespräch an. Frag nicht nach Details, die die Person nicht teilen möchte.",
    "5 Minuten zum Anfragen"
  ],
  [
    "Umwelt",
    "Repariere einen kleinen Defekt",
    "Such einen alltagstauglichen Gegenstand mit einem simplen Defekt, etwa einem lockeren Möbelgriff. Repariere ihn mit passendem Werkzeug. Lass Strom, Gas und sicherheitskritische Teile Fachleuten.",
    "15 Minuten"
  ],
  [
    "Nachbarschaft",
    "Biete eine Pflanze zum Teilen an",
    "Wenn du einen gesunden Ableger hast, biete ihn jemandem an, der Lust darauf hat. Gib einen kurzen Pflegehinweis dazu.",
    "10 Minuten"
  ],
  [
    "Mitmachen",
    "Finde die richtige Anlaufstelle",
    "Suche die offizielle Website eines Hilfsangebots in deiner Gemeinde. Speichere den Link für den Fall, dass jemand danach fragt; leiste keine Beratung im Namen der Stelle.",
    "10 Minuten"
  ],
  [
    "Können teilen",
    "Mach eine Anleitung leichter lesbar",
    "Nimm eine eigene Anleitung und ersetze drei Fachwörter durch einfache Ausdrücke. Bitte eine Person, den ersten Schritt nur anhand des Textes zu erklären.",
    "15 Minuten"
  ],
  [
    "Nachbarschaft",
    "Frag nach einem Wunsch statt zu raten",
    "Wenn du jemandem helfen möchtest, nenne zwei kleine Möglichkeiten, etwa Besorgung oder Anruf. Lass die Person entscheiden, ob gerade etwas davon passt.",
    "5 Minuten"
  ]
];
const dayMs = 86_400_000;
const firstDay = Date.UTC(2026, 11, 8) / dayMs;
const keyFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit"
});
const displayFormat = new Intl.DateTimeFormat("de-DE", {
  timeZone: "UTC", year: "numeric", month: "long", day: "numeric"
});

export function dayInBerlin(now) {
  const values = Object.fromEntries(keyFormat.formatToParts(now).map(({type,value}) => [type,value]));
  return Date.UTC(+values.year,+values.month - 1,+values.day) / dayMs;
}

export function actionForDay(day) {
  const [category,title,text,time] = ideas[Math.max(0, day - firstDay) % ideas.length];
  const date = new Date(day * dayMs);
  return {category,title,text,time, date: date.toISOString().slice(0, 10), dateLabel: displayFormat.format(date)};
}

export function recentDays(day) {
  return Array.from({length: Math.max(0, Math.min(7, day - firstDay))}, (_,index) => actionForDay(day - index - 1));
}

function render(root, day) {
  const action = actionForDay(day);
  const el = (name) => root.querySelector(`[data-good-day="${name}"]`);
  for (const [name,value] of Object.entries(action)) {
    if (name !== "date") el(name).textContent = value;
  }
  el("dateLabel").dateTime = action.date;
  const list = el("list");
  const entries = recentDays(day).map((item) => {
    const row = document.createElement("li");
    const detail = document.createElement("details");
    const summary = document.createElement("summary");
    const label = document.createElement("time");
    label.dateTime = item.date;
    label.textContent = item.dateLabel;
    summary.append(label, " · ", item.title);
    const description = document.createElement("p");
    description.textContent = item.text;
    detail.append(summary, description);
    row.append(detail);
    return row;
  });
  list.replaceChildren(...entries);
  el("archive").hidden = entries.length === 0;
  el("time").hidden = false;
}

if (typeof document !== "undefined") {
  const root = document.querySelector("#gute-tat-heute");
  if (root) {
    let lastDay;
    const update = () => {
      const currentDay = dayInBerlin(new Date());
      if (currentDay === lastDay) return;
      render(root, currentDay);
      lastDay = currentDay;
    };
    update();
    window.setInterval(update, 30_000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) update(); });
    window.addEventListener("pageshow", update);
  }
}
