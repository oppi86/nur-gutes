# Nur Gutes

Eine positive, deutschsprachige Website mit echten Good-News-Artikeln,
Business-Ideen, guten Taten und dem offenen Selbstfindungsbereich
`Open Self Commons`.

## Hosting

Diese Version ist bewusst statisch gehalten, damit sie auf Vercel ohne
Server-Worker oder Datenbank laeuft.


## Gute Tat des Tages

Der Startbildschirm zeigt jeden Kalendertag nach Europe/Berlin eine neue Idee
aus 30 redaktionell vorbereiteten Aktionen. In bereits geöffneten Tabs
wechseln Datum und Idee beim Zurückkehren oder spätestens im nächsten
30-Sekunden-Takt. Die letzten sieben Tage bleiben direkt darunter lesbar.
Nach 30 Tagen wiederholt sich die Reihe. Der Datensatz steht in
`public/gute-tat-des-tages.mjs`: Bereits veröffentlichte Einträge nicht
umsortieren, wenn die Datumszuordnung beibehalten werden soll.

Der Link zu IdeaForge führt ausschließlich zum öffentlichen Ideenarchiv.
Es werden weder Kontoinhalte abgerufen noch Zahlungen oder Newsletter
ausgelöst. Die Tagesidee funktioniert ohne Datenbank, API-Key oder Scheduler.
