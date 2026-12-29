**🔬 Regel: Forschung nur in Kimhub (Klaus 2026-10-31):** jeder Forschungseintrag (Sitzungs-Befunde, Messungen, Stunden-Auswertungen, Forschungsnotizen) kommt nach Kimhub `forschung/messungen/`; in diesem Repo werden keine Forschungseinträge geführt und keine Forschungsdateien angelegt. Öffentliche Forschungsaufgaben stehen in Sage-Protokol.

# BookLedger Basic — Sitzungs-Anker

**Nachzug 2026-12-29, zweiter (Pro 0.1.41, #544; Regeln Fassung 9):** Pro 0.1.41 ist veröffentlicht; gemergt wird durch die Leitung. 913 Dateien, 119 Umschreibungen; `sw.js` v339 (Vorrat `blpb-`, Apps `blpb-apps-2`).
Für die PWA wirksam: neue Ansicht **Portemonnaie** (ab Werk aus): hört beim Portemonnaie der Privaten Akte oder Familienakte mit, Buchungen kommen nur auf Tipp als Entwurf, genau einmal; dazu die Rückfrage, wenn derselbe Betrag schon gebucht ist.
**Regel 9 (Fassung 9):** `blpr_portemonnaie_bookledgerpro` (Datenbank im gepinnten Kern) bleibt stehen. Pro- und Basic-Web-App teilen sich diese Datenbank, jede liegt darin unter dem Namen ihrer eigenen Tresor-Datenbank und mit ihrem eigenen Schlüssel. `basic_gleichstand` 40 · `run.mjs` 3897/0 · `smoke_portemonnaie` 81 · `smoke_apps` 36 · `smoke_ki_wege` 14 · `smoke_updatefahne` 34. ⚠ Nicht am Gerät, nicht gegen den echten Server, keine echten Belege.

**Nachzug 2026-12-29 (Pro 0.1.40, #542; Regeln Fassung 8):** gemergt wird erst nach der Veröffentlichung von Pro 0.1.40, durch die Leitung. 901 Dateien, 115 Umschreibungen; `sw.js` v338 (Vorrat `blpb-`, Apps `blpb-apps-2`).
Für die PWA wirksam: ein Skonto-Satz ohne Betrag und Werbung für den nächsten Einkauf unter der Summe fragen nicht mehr nach · Angebotsplaner und Bedarfsanalyse mit eigener Maske, Feld „Diese Angaben auch verdecken“ wirkt auch eingebaut.
`basic_gleichstand` 40 · `run.mjs` 3871/0 · `smoke_apps` 36 · `smoke_ki_wege` 14. ⚠ Nicht am Tablet; keine echten Belege, keine echte Antwort einer KI.

**Nachzug 2026-12-28 (Pro 0.1.39, #540; Regeln Fassung 8):** gemergt wird erst nach der Veröffentlichung von Pro 0.1.39, durch die Leitung. 891 Dateien, 115 Umschreibungen; `sw.js` v337 (Vorrat `blpb-`, Apps `blpb-apps-2`).
Für die PWA wirksam: **Beträge** (verlesene Summe wird nie still durch einen Posten ersetzt, Bargeld mit Rückgeld ist nie der Rechnungsbetrag, „Beträge bitte prüfen“ sieht jeden Beleg noch einmal durch) · **Netz-Module** aus Sage `13f6fa28`, auch in Angebotsplaner und Bedarfsanalyse · **KI-Maske**: Namen in Listen,
„Bauauftrag“ der Bedarfsanalyse und „Pseudonymisieren“ laufen durch die volle Maske. Regel 8 erweitert: auch die Sätze, warum kein Bauauftrag entsteht, nennen BookLedger Basic.
`basic_gleichstand` 40 · `run.mjs` 3842/0 · `smoke_ki_wege` 12 · `smoke_betrag` 23 · `smoke_netz_schalter` 33 · `smoke_apps` 35 · `smoke_updatefahne` 34. ⚠ Nicht am Tablet; kein echtes Sprachmodell, kein echtes Relais, keine echten Belege.

**Nachzug 2026-12-28 (Pro 0.1.36, #535; Regeln weiter Fassung 7):** Stand `eac9db0` (Pro-main, veröffentlicht 26.12.2026). 860 Dateien, 111 Umschreibungen; `sw.js` v334 (Vorrat `blpb-`). Für Basic neu: Sprachmodell-Ablage und Mikrofon nie still über Google, Nutzungshinweis; der Tresor-Teil gehört nur zur Pro-App.

**Nachzug 2026-12-26 (Pro 0.1.35, #532; Regeln weiter Fassung 7):** Stand `8c88667` (Pro-main); gemergt wird erst nach der Veröffentlichung von Pro 0.1.35, durch die Leitung. 840 Dateien, 107 Umschreibungen; `sw.js` v333 (Vorrat `blpb-`).
Für die PWA wirksam, nur die **Belegsuche**: Alltagswörter („Krankschreibung“ findet die Arbeitsunfähigkeitsbescheinigung; Wortliste `src/vendor/alltagswoerter/` byte-gleich mit Pin aus der Familienakte, nie von Hand) · „ich suche meine …“ zählt nicht als Suchwort · das Papier
selbst steht vor einem, das es nur erwähnt · Einordnen nach Bedeutung wählbar, „Selbst“ (ab Werk) oder „Automatisch“ · das Modell wird nie ungefragt geladen. `src/ai` und `src/netz` unverändert. Neuer CI-Job `belegsuche`.
`basic_gleichstand` 40 · `run.mjs` 3702/0 · `smoke_suche_wahl` 27 · `smoke_frage_auswahl` 12 · `smoke_belegsuche` 18 · `smoke_belegliste` 23 · `smoke_frage` 18 · `smoke_updatefahne` 34 · `smoke_rechtliches` 28. ⚠ Nicht am Tablet; ohne Eintrag in der Wortliste liegt ein einzelnes Alltagswort nicht sicher vorn.

**Nachzug 2026-12-23, dritter (Pro 0.1.34, #529; Regeln weiter Fassung 7):** Stand `8354a44` (Pro-main); gemergt wird erst nach der Veröffentlichung von Pro 0.1.34, durch die Leitung. 827 Dateien, 107 Umschreibungen; `sw.js` v332 (Vorrat `blpb-`).
Für die PWA wirksam: **Rechtliches in den Einstellungen, keine Fußzeile** (vor der Anmeldung nur die kleine Zeile „Impressum · Datenschutz“; auch im Angebotsplaner und in der Bedarfsanalyse) · letzter Knopf jeder Seite frei · **KI-Maske** verdeckt mehr (Geburtstage neben bekannten Namen, zweiter Name vor einem Posten, Anschriften ohne
Straßenwort) · Angebotsplaner zeigt bei unklaren Zeilen wieder den echten Namen · „Stapel prüfen“ mit weniger Resten (`pro-pdf-rein` Fassung 9, einzelne können bleiben). Der Lesekern-Vorrat heißt nach dem Inhalt (`blpb-lesekern-81a95e8b9e83`) und zieht um, „Genau“ lädt nicht neu. Nicht wirksam: `TastenStreifen` (Android).
`basic_gleichstand` 40 (Lesekern-Vorrat jetzt gegen den Pin) · `run.mjs` 3682/0 · `smoke_rechtliches` 28 · `smoke_leiste` 27 · `smoke_apps` 35 · `smoke_ki_maske` 29 · `smoke_lesekern_vorrat` 5. ⚠ Nicht am Tablet; keine echte Antwort einer KI; `LICENSE` und `impressum.html` nennen weiter BookLedgerPro (wie bisher).

**Nachzug 2026-12-23, zweiter (Pro 0.1.33, #527; Regeln Fassung 7):** Stand `6bf1c9a` (Pro-main); gemergt wird erst nach der Veröffentlichung von Pro 0.1.33, durch die Leitung. 817 Dateien, 103 Umschreibungen; `sw.js` v331 (Vorrat `blpb-`).
Für die PWA wirksam: SBKIM-Leiste und Mycel-Knopf liegen **vor der Anmeldung** unter dem Inhalt statt über dem Knopf; **KI-Maske** verdeckt mehr (zweite Person hinter „/“, Unterschriften in Großbuchstaben, Namen in Dateinamen, Geburtsdaten von Kindern), die ganze
Fassung 0.1.32 läuft als Netz mit (`src/netz/`, hier wie alles unter `src/` mit dem Namen „BookLedger Basic“ im Kommentar, sonst gleich); Hell/Dunkel-Knopf im Angebotsplaner hat wieder ein Zeichen. Nicht wirksam: Tastatur-Hilfe und „ohne Service Worker“ (nur Android).
Lesekern-Vorrat heißt neu (`blpb-lesekern-66e0cf5`, Dateien gleich): „Genau“ lädt die 27,6 MB einmal neu. Regel neu: `docs/markt/` (Kartendaten der Pro-App) wird nicht übernommen.
`basic_gleichstand` 39 · `run.mjs` 3629/0 · Zufallsvergleich 5000 (Startzahl 1) grün · `smoke_ki_maske` 29 · `smoke_ki_richter` 10 · `smoke_eingaben` 10 · `smoke_pruefkern` 5 · `smoke_belege` 101 · `smoke_handnamen` 21 · `smoke_frage` 16 · `smoke_apps` 31 ·
`smoke_leiste` 27 · `smoke_updatefahne` 34. ⚠ Nicht am Tablet; keine echte Antwort einer KI; „Stapel prüfen“: teilen sich Seiten ein gemeinsames Formular, können Reste weggelassener Seiten im Beleg bleiben (wie bisher, Behebung mit Pro 0.1.34).

**Nachzug 2026-12-23 (Pro 0.1.32, #525; Regeln Fassung 6):** Stand `299ec57` (Pro-main); gemergt wird erst nach der Veröffentlichung von Pro 0.1.32, durch die Leitung
(`node tools/pro-nachziehen.mjs --pro ../BookLedgerPro`). `sw.js` v330 (Vorrat `blpb-`). Für die PWA wirksam: **KI-Maske** erkennt Namen hinter Beschriftung und Anrede in viel mehr Schreibweisen, die Regeln von 0.1.31 laufen als
Sicherheitsnetz mit, lange Listen in Sekunden; **Angebotsplaner** sendet an die KI nur noch durch die Maske mit allen Stammdaten, im eigenen Fenster gar nicht; Mikrofon geht bei frühem Stopp sicher aus; Lesekern Fassung 3, nach
einem Ausfall von „Genau“ liest „Schnell“ bis zum Neustart. Nicht wirksam: Windows-Startskript, Maven-Spiegel, Prüfsummenliste. Regel 8 neu: zwei Sätze der Brücke (`apps/blp-bruecke.js`) nennen BookLedger Basic.
`basic_gleichstand` 39 · `run.mjs` 3553/0 · `smoke_ki_maske` 29 · `smoke_ki_richter` 10 · `smoke_eingaben` 10 · `smoke_pruefkern` 5 · `smoke_belege` 101 · `smoke_spracherkennung` 26 · `smoke_apps` 29 · `smoke_handnamen` 21 ·
`smoke_frage` 16 · `smoke_genau_haengt` 6 · `smoke_stapel` 32 · `smoke_design` 92 · `smoke_updatefahne` 34. ⚠ Nicht am Tablet; keine echte Antwort einer KI; unbekannte Namen ohne Anrede oder Beschriftung bleiben oft lesbar.

**Nachzug 2026-12-22, zweiter (Pro 0.1.31, #519–#524; Regeln weiter Fassung 5):** Pro-main `d4b9c59`. 799 Dateien, 94 Umschreibungen; `sw.js` v329 (Vorrat `blpb-`). Für die PWA wirksam: **Rückfrage vor dem Senden
fremdsprachiger Texte an die KI** (`src/ai/fremdsprache.js`; nur ein ausdrückliches Ja sendet) und Beträge, die einer gespeicherten Nummer gleichen, sperren die Anfrage nicht mehr. Nicht wirksam: die Emulator-
und Gradle-Änderungen. `basic_gleichstand` 37 · `run.mjs` 3397/0 · `smoke_ki_maske` 29 · `smoke_ki_richter` 10 · `smoke_eingaben` 10 · `smoke_pruefkern` 5 · `smoke_belege` 101 · `smoke_frage` 16 · `smoke_handnamen` 21 ·
`smoke_stapel` 32 · `smoke_design` 92 · `smoke_updatefahne` 34 · `smoke_umbau11` 49. ⚠ Nicht am Tablet; keine echte Antwort von Mistral; ein fremdsprachiges Stück mitten in einem deutschen Text fällt noch nicht auf
(gemeinsame Erkennung für 0.1.32 vorgesehen); kurze fremdsprachige Zeilen ohne kennzeichnendes Wort ebenso.

**Nachzug 2026-12-22 (Pro 0.1.28 bis 0.1.30, #509–#518; Regeln Fassung 5):** Pro-main `6372185`. 798 Dateien, 94 Umschreibungen; `sw.js` v327 (Vorrat `blpb-`). Für die PWA wirksam: **KI-Maske** auf jedem
Textweg, unabhängig nachgemessen (Namen, Anschriften, Kontonummern, Geburtsdaten, Telefonnummern verdeckt; klappt es nicht sicher, wird nichts gesendet), KI-Richter der Netz-Fenster aus, Eingaben bleiben beim
Drehen/Teilen/Schriftwechsel stehen, Felder mit Mikrofon behalten den Fokus, Abstand zu Statuszeile und Android-Tasten (`--sicher-*`), Prüfkern ohne falschen Alarm bei senkrechter Schrift, „Stapel prüfen“ schneidet
ohne Reste anderer Seiten, Lesekern Fassung 2, „Test-Modus“ ohne ☑, Fassung am Sperrbildschirm und im Kopf, `vh` vor `dvh`. Nicht wirksam: Windows-Startskript, Randabstand der Android-App.
**Regeln Fassung 5:** `.github/workflows/ci.yml` holt Playwright ohne `windows/`; neu ist hier der CI-Job „browser“.
`basic_gleichstand` 37 · `run.mjs` 3317/0 · `smoke_ki_maske` 21 · `smoke_ki_richter` 10 · `smoke_eingaben` 10 · `smoke_pruefkern` 5 · `smoke_belege` 101 · `smoke_stapel` 32 · `smoke_design` 92 · `smoke_frage` 16 ·
`smoke_handnamen` 21 · `smoke_teilen` 26 · `smoke_updatefahne` 34 · Gegenprobe Übertrag 58/58; `smoke_handyraender` 176 und seine Gegenprobe 12/12 vor dem letzten Nachzug (CSS seitdem gleich).
⚠ Nicht am Tablet; keine echte Antwort von Mistral; ein unbekannter Nachname allein im Satz bleibt für die KI lesbar; in der PWA lassen sich Lampenleiste und Mycel-Knopf von Hand unter die Tasten ziehen.

**Nachzug 2026-12-09 (Pro 0.1.27: Lesekern + „Stapel prüfen“ + Masse; Regeln Fassung 4):** Pro-main `42bdd15`. 774 Dateien, 88 Umschreibungen; `sw.js` v320
(Vorrat `blpb-`, Lesekern im eigenen `blpb-lesekern-b21607e`). Für die PWA wirksam: gemeinsamer Lesekern (Seiten putzen, PaddleOCR „Genau“/Tesseract
„Schnell“, ab Werk „Schnell“; Einstellungen → „Texterkennung“), Belege → **„Stapel prüfen“** (PDF/Ordner wählen → im Hintergrund putzen, lesen, trennen,
Vorschläge → „n Belege bereit zum Prüfen“ → erst nach Bestätigung ablegen, Fälligkeit als offene Verbindlichkeit; Abbrechen/Fortsetzen; lesbare Kopie ab
Werk aus). **Regeln Fassung 4:** eigenes Trennblatt `assets/trennblatt-bookledgerbasic.pdf` (Aufschrift „BookLedger Basic“, QR „FA-TRENNBLATT-1“ nie ändern;
Basic-eigen, `node tools/trennblatt-erzeugen.mjs --pruefen`), neue Schlüssel `blpb_texterkennung_v1`/`blpb_seite_putzen_v1`/`blpb_lesbare_kopie_v1`/
`blpb_stapel_abgelegt_v1` (ältere `blpr_` bleiben), `tools/ci/` nicht übernommen, `run.mjs`: fehlt eine App-Datei (`native/`, `android/`, `windows/`), endet der
Abschnitt benannt statt rot (5 Abschnitte, Pro hat dort keinen `existsSync`-Schutz). `basic_gleichstand` 35 grün · `run.mjs` 3047/0 · `smoke_stapel` 32 ·
`smoke_lesekern` 13 (Teil C Windows braucht `windows/`) · `gegenprobe_lesekern` 9/9 · `gegenprobe_stapel` 5/5 · `smoke_design` 92. +27,8 MB (Lesekern 27,6 MB).
⚠ Nicht am Tablet. Tresor-Eingang gibt es in der PWA nicht (Stapel nur aus Datei/Ordner).

**Nachzug 2026-12-08 (Pro 0.1.19–0.1.22: Steuermappe, Ein Arbeitsplatz, Spracherkennung, DeX-Abstand):** Pro-main `7dfb2b4` (#483–#496). Für die PWA wirksam:
Ansicht **„Steuer <Jahr>“** (Menü Auswerten; Modus Privat/Berater, sonst nach der ersten Mappe) – Steuermappe der Familienakte als Datei einlesen (Knopf dort oder
Belege → „Bankauszug einlesen“), Summen je Kategorie, Belege aufklappbar, Ausfüllhilfe Anlage N; nichts gebucht. Dazu „Wohin sicherst du?“ mit festem Unterordner
und Einlesen, das nur ergänzt; Spracherkennung „Auf dem Gerät“ (Whisper, ohne gemeinsame Ablage); Kopf/Leiste mit `safe-area-inset-top`. `sw.js` v314 (Vorrat
`blpb-`). 742 Dateien, 79 Umschreibungen. `basic_gleichstand` 27 grün · `run.mjs` 3003/0 · `smoke_steuer` 32 · `smoke_design` 92 · `smoke_bankcsv` 15.
⚠ Nicht am Tablet. Den Weg über den Pro-Tresor-Eingang gibt es in der PWA nicht (nur Datei), der Leer-Satz der Steuer-Seite nennt ihn trotzdem. Die mitkopierten
Pro-Proben `smoke_arbeitsplatz`/`smoke_spracherkennung` lesen Android-Dateien und laufen hier nicht (nicht in der CI).

**Nachzug 2026-11-18 (Fächerwahl):** Pro-main `c597c11` (#482). Für die PWA wirksam: beim Einlesen der Monatsdatei aus dem Portemonnaie je Fach ein Kästchen
(z. B. nur Bargeld); `sw.js` v310. 728 Dateien, 74 Umschreibungen. `basic_gleichstand` 27 grün · `run.mjs` 2963/0 · `smoke_bankcsv` 15 grün. ⚠ Nicht am Tablet.

**Nachzug 2026-11-18 (Bank-CSV, Excel, Portemonnaie-Monat):** Pro-main `5f7424c` (#481). Für die PWA wirksam: „Bankauszug einlesen“ nimmt auch CSV
(Spalten geraten, berichtigt, je Kopfzeile gemerkt), .xlsx und die Monatsdatei aus dem Portemonnaie der Privaten Akte; `sw.js` v309. 728 Dateien, 74 Umschreibungen.
`basic_gleichstand` 27 grün · `run.mjs` 2963/0 · `smoke_bankcsv` 11 grün. ⚠ Nicht an echten Bankdateien, nicht am Tablet.

**Nachzug 2026-11-16 (Discovery, Stand Datei-Organizer 0.4.12):** Pro-main `9df9bee` (#479). Für die PWA wirksam: Discovery auf dem Stand `b3517cc`
(Leiste des Intro-Videos antippbar, Übersicht behält das Baum-Bild, Knopf „Intro“, Start immer mit der Übersicht); eigener Vorrat
`blpb-discovery-b3517cc`, `sw.js` v308. 724 Dateien, 72 Umschreibungen. `basic_gleichstand` 27 grün · `run.mjs` 2907/0. ⚠ Nicht am Tablet.

**Nachzug 2026-11-16 (Discovery, Stand nach Datei-Organizer 0.4.10):** Pro-main `c4309cd` (#478 zusammengeführt; Inhalt gleich dem Zweigstand `9791d63`). Für die PWA wirksam: Discovery auf dem Stand `213c81b` des Datei-Organizers (43 Dateien, rund 59 MB:
„Führung starten“ spielt den Film, neue Kiosk-Szene, Untertitel, Zugabe-Murmel, ruhige Musik, kein Klingeln mehr), dazu das Fernrohr in der Kopfleiste;
eigener Vorrat `blpb-discovery-213c81b`, gefüllt beim Abruf. 724 Dateien, 72 Umschreibungen. `basic_gleichstand` 27 grün · `run.mjs` 2907/0 ·
`smoke_discovery` grün. ⚠ Nicht am Tablet.

**Nachzug 2026-11-15 (Discovery, Endstand):** Pro `0cec721` (zuvor `267d315`; Seite jetzt auf dem Endstand des Datei-Organizers `5497e25`) – **Pro-Zweig `claude/discovery-hilfe` (Pro #478, Entwurf, noch nicht auf Pro-main); nach dem Merge in Pro
auf Pro-main neu pinnen.** Enthält auch Pro-main #476/#477 (apps-nachziehen, Pins Needs/Calculate). Für die PWA wirksam: Kasten „Discovery“ in der Anleitung
und unter „Über“ direkt nach der Verbund-Karte – öffnet die Seite „so lernte der Sortier-Kern“ des Datei-Organizers (`assets/discovery/`, byte-gleich wie in Pro,
17 Dateien, 6,2 MB) im Vollbild-Rahmen; Film und Ton nicht im Pflicht-Vorrat, eigener Vorrat `blpb-discovery-5497e25`, gefüllt beim Abruf.
698 Dateien, 72 Umschreibungen; `sw.js` v306 (Vorrat `blpb-`). `basic_gleichstand` 27 grün · `run.mjs` 2904/0 · `smoke_discovery` 42 · `smoke_verbund` 17 ·
`smoke_design` 92 grün. ⚠ Nicht am Tablet.

**Nachzug 2026-11-15:** Pro `8fed459` (#474 Sortier-Kern @ 079dd6d, #475 Workflow Needs nachgezogen @ ed096b1: 20 Beispiele an/aus, Rahmen, offene Fragen „geklärt“).
677 Dateien, 72 Umschreibungen; `sw.js` v304 (Vorrat `blpb-`). `basic_gleichstand` 27 grün · `run.mjs` 2891/0 · `smoke_apps` 22 grün. ⚠ Nicht am Tablet.

**Nachzug 2026-11-13 (Abend):** Pro `9b76370` (#472, 0.1.18: Update-Fähnchen – fragt still `version.json` neben der Seite, ein Tipp lädt die neue Fassung).
661 Dateien, 72 Umschreibungen; `sw.js` v302 (Vorrat `blpb-`). `basic_gleichstand` 27 grün · `run.mjs` 2891/0 · `smoke_updatefahne` 34 grün. ⚠ Nicht am Tablet.

**Nachzug 2026-11-13 (spät):** Pro `65c0615` (#471, 0.1.17: Rechnungsnummer im Belegleser ab Werk an – mit drei Einordnern 2 % falsch).
658 Dateien, 72 Umschreibungen; `sw.js` v301 (Vorrat `blpb-`). `basic_gleichstand` 27 grün · `run.mjs` 2872 bestanden, 0 fehlgeschlagen. ⚠ Nicht am Tablet.

**Nachzug 2026-11-13:** Pro `d08c071` (#468/#469, Version 0.1.15 der App und Nachweis; nur Versionsprobe und Stundennachweis).
650 Dateien, 72 Umschreibungen; für die PWA nichts wirksam. `basic_gleichstand` 27 grün · `run.mjs` 2801 bestanden, 0 fehlgeschlagen.

**Nachzug 2026-11-12 (nachts):** Pro `2a3d653` (#467, Kontovorschlag: gelerntes Wortmodell neben den Regeln, rechnet auf dem Gerät, kein Sprachmodell).
650 Dateien, 72 Umschreibungen; `sw.js` v299 (Vorrat `blpb-`). `basic_gleichstand` 27 grün · `run.mjs` 2801 bestanden, 0 fehlgeschlagen. ⚠ Nicht am Tablet.

**Nachzug 2026-11-12 (abends):** Pro `1887e25` (#466, Belegleser: Datum mit Monatsnamen und Wertung, Steuersatz mit zwei Sätzen/steuerfrei).
648 Dateien, 72 Umschreibungen; `sw.js` v298 (Vorrat `blpb-`). `basic_gleichstand` 27 grün · `run.mjs` 2775 bestanden, 0 fehlgeschlagen. ⚠ Nicht am Tablet.

**Nachzug 2026-11-12:** Pro `942e781` (#465, Kontierung trainiert: rund 30 Belegarten, Firmenname im Briefkopf erkennt Ausgangsrechnungen).
648 Dateien, 72 Umschreibungen; `sw.js` v297 (Vorrat `blpb-`). Für die PWA wirksam: der Kontovorschlag ohne KI.
`basic_gleichstand` 27 grün · `run.mjs` 2744 bestanden, 0 fehlgeschlagen. ⚠ Nicht am Tablet.

**Nachzug 2026-11-11:** Pro `a705ed5` (#464, Pro-Verbund-Karte ohne Orange, BookLedgerPro 0.1.14).
648 Dateien, 71 Umschreibungen; Karte jetzt byte-gleich mit der Familienakte (`eb857a6…`). `basic_gleichstand` 27 grün,
`run.mjs` 2716 bestanden, 0 fehlgeschlagen.

**Nachzug 2026-11-02:** Pro `3ca7bb9` (#446 Gegenprobenbericht der anderen Sitzung).
Geändert sind nur Stundennachweis und Herkunftspin; 580 Dateien, 64 Umschreibungen.
`basic_gleichstand`: 27 grün; kopierte Logik: 2641 bestanden, 0 fehlgeschlagen.

**Was das hier ist (Klaus 2026-10-26):** die **PWA-Fassung** von BookLedgerPro. Klaus: „wenn wir mit diesem BookLedgerPro
hier fertig sind, dann kopieren wir das einmal komplett rüber in BookLedger-Basic und dann wandeln wir das hier um als die
Pro-Version Nativ-App inklusive Windows-Version." Das Pro-Repo (`lausiklauskn-png/BookLedgerPro`) wird die native App
(Android + Windows, Tresorordner); **dieses Repo ist die PWA** unter `https://lausiklauskn-png.github.io/BookLedger-Basic/`.

## Goldene Regeln

1. **Kopierte Dateien nie von Hand ändern.** Alles außer den Basic-eigenen Dateien kommt aus BookLedgerPro:
   `node tools/pro-nachziehen.mjs --pro ../BookLedgerPro` (Pro-Klon daneben, auf dem gewünschten Stand). Das Werkzeug nimmt
   `git ls-files` aus Pro, schreibt die Whitelist-Dateien mit `tools/basic-regeln.mjs` um, löscht, was Pro nicht mehr hat, und
   pinnt alles in `HERKUNFT-PRO.json` (Pro-Commit, Regel-Fassung, SHA-256 je Datei, Baum-Hash). `node tests/basic_gleichstand.mjs`
   schlägt bei jeder Handänderung an.
2. **Basic-eigen** sind nur: `CLAUDE.md`, `README.md`, `HERKUNFT-PRO.json`, `tools/pro-nachziehen.mjs`, `tools/basic-regeln.mjs`,
   `tests/basic_gleichstand.mjs`. Nicht aus Pro übernommen: dessen `CLAUDE.md`, `README.md`, `ROADMAP.md`, `docs/PULS.md`,
   `docs/SESSIONS.md`.
3. **Was die Regeln ändern** (`basic-regeln.mjs`, Fassung 1; nur `index.html`, `sw.js`, `manifest.webmanifest`, `src/**` ohne
   `src/sbkim/`, `tests/**`):
   - Adressen `…/BookLedgerPro/` → `…/BookLedger-Basic/`, Repo-Links ebenso.
   - **DB-Endung der App `bookledgerbasic`** (`src/core/db.js`) — Pro-PWA und Basic liegen unter demselben Ursprung
     (`lausiklauskn-png.github.io`), IndexedDB ist dort gemeinsam; mit derselben Endung läsen zwei Apps dieselben Bücher.
     **Nie ändern** (Regel #3 aus Pro gilt sinngemäß). Folge: Basic startet mit einem **leeren Tresor** — Daten kommen per
     Sicherung aus dem Pro-PWA (dort erstellen, hier einspielen).
   - **Vorrat des Service-Workers `blpb-`** statt `blpr-` — CacheStorage gehört dem ganzen Ursprung, der Worker löscht beim
     Aktivieren alte Vorräte mit seinem Präfix (Lehre Workflow PDF #131: nie fremde Schalen löschen).
   - Name **„BookLedger Basic"** (Manifest `name`, `short_name` „BL Basic", Titel, Oberflächentexte in `i18n.js`).
   - **Unverändert (Verträge und Knoten):** `quelle: 'bookledgerpro'` (Datenvertrag mit den WorkFlohs), `bookledgerpro-austausch`,
     `von=BookLedgerPro` (Absender gegenüber Workflow PDF), die SBKIM-Schublade `bookledgerpro-sbkim` und alles unter `sbkim/`
     und `src/sbkim/` (Spore, SIGNAL, nodeProfile) — Basic trägt **die Knoten-Identität des Pro-PWA**, bis Klaus im Siegel neu
     signiert; die committete Spore nennt noch die Pro-Adresse. `apps/`, `assets/wfpdf/`, `vendor/` byte-1:1 wie in Pro.
4. **Build-frei, offline, GitHub Pages** — wie Pro. Cache-Bump kommt mit dem Nachziehen aus Pro (`CACHE_VERSION`).
5. Alle übrigen Regeln (Datendurabilität, Krypto-Disziplin, GoBD, EU-KI opt-in, Ehrlichkeit, Freibrief zum Selbst-Mergen) stehen in
   Pros `CLAUDE.md` und netzweit in
   [`Sage-Protokol/docs/NETZWEIT.md`](https://github.com/lausiklauskn-png/Sage-Protokol/blob/main/docs/NETZWEIT.md).

## Prüfen

```bash
node tests/basic_gleichstand.mjs      # Pin + Regeln (ohne Browser)
node tests/run.mjs                    # die kopierte Suite (CI, .github/workflows/ci.yml)
CHROMIUM=… node tests/smoke_vorgang.mjs   # Browser-Proben wie in Pro (playwright-core daneben)
```

## Stand 2026-10-26 (erste Kopie)

Pro-Stand `c52523f` (nach R3). 545 Dateien, 49 umgeschrieben. Gemessen: `basic_gleichstand` **21 grün** · `run.mjs`
**2567 bestanden · 0 fehlgeschlagen** · `smoke_vorgang` 32 · `smoke_teilen` 26 · `smoke_design` 90 grün.
Beim ersten Lauf fielen 28 Zeilen der kopierten Suite: `\b` vor `bookledgerpro` griff nicht hinter „_" (`blpr_bookledgerpro`),
Knoten-Zeilen der Proben verglichen umgeschriebene Erwartungen mit unverändertem `src/sbkim/`, und `von=BookLedgerPro` wurde
umbenannt — die Regeln kennen jetzt Lookarounds, Knoten-Zeilen und den Vertragswert.

GitHub Pages war für das Repo schon eingeschaltet: der Lauf „pages build and deployment“ auf `main` (f96f2bb) ist grün —
die Adresse `https://lausiklauskn-png.github.io/BookLedger-Basic/` liefert diesen Stand aus (CI-Befund; der Pages-Host ist aus
dem Behälter nicht erreichbar, kein lokaler Download).

**Im Regal (2026-10-26, Klaus' Wort):** Eintrag `eigen-bookledger-basic` in beiden Marktplätzen (family-projekt.de und PWA Toolpoint,
dieselbe Kennung = Identität der Messreihe), Bild = `assets/icons/icon-512.png` (das `og-image.png` trägt noch den Schriftzug
„BookLedgerPro"), ohne `sporeUrl`, solange Basic die Pro-Spore trägt. Siegel (Modul 16), Lampen (17) und Mycel-Fenster (23, mit
der Box „Netz" für ein eigenes, privates Knotennetz) sind in der Kopie enthalten, byte-1:1 wie in Pro.

**Offen (Klaus):**
- Eigene Knoten-Identität für Basic (Siegel → neu signieren, dann `sbkim/spore.json`, `SIGNAL.json`, `nodeProfile.js`
  nachziehen) — oder bewusst die des Pro-PWA weiterführen, weil die PWA ja hierher wandert.
- Die WorkFlohs schicken „Rechnung in BLP" weiter an `…/BookLedgerPro/` (Pro-PWA-Adresse); für Basic-Nutzer bräuchten sie ein
  einstellbares Ziel. Die eingebetteten Calculate/Needs sind nicht betroffen (die Brücke fängt den Sprung ab).
- ⚠ Am Tablet nicht gemessen; Installieren der PWA (eigene Kennung = Pages-Adresse, kein `id` im Manifest) nicht gemessen.

## Nachgezogen 2026-10-27: Pro `73e88be` (Tresorordner Schritt C/C2)

553 Dateien, 53 umgeschrieben. Neu in der PWA nur unsichtbar: Ansicht „Tresorordner“ erscheint ausschließlich mit der Android-Brücke
(`window.BLPNative.tresor`), die Basic nicht hat. Gemessen: `basic_gleichstand` 23 grün · `run.mjs` 2580/0 · `smoke_tresorordner`
2 grün (Teil A; B–E brauchen `native/` und sind hier ehrlich übersprungen). `sw.js` v271 (Vorrat `blpb-`).

## Nachgezogen 2026-10-27 (spät): Pro `b2eb991` (Tresorordner Schritt D, nur Doku)

553 Dateien, 53 umgeschrieben, 0 entfernt. Geändert nur `docs/TRESORORDNER.md` und die Forschung (§ 9). Der Einzug von Workflow PDF Pro und
Private Brain Pro betrifft die PWA nicht. Gemessen: `basic_gleichstand` 23 grün · `run.mjs` 2580/0.

## Nachgezogen 2026-10-28: Pro `decf1eb` (Schritt E: #381, #382)

553 Dateien, 53 umgeschrieben, 0 entfernt. Für die PWA wirksam: englische Rechnungen (Subtotal/VAT/Amount paid keine Positionen,
`src/domain/belegPositionen.js`), `sw.js` v272 (Vorrat `blpb-`). #381 und der Sperren-Fix betreffen nur die Android-App.

## Nachgezogen 2026-10-28 (Nachmittag): Pro `de92064` (Umbau 1: #385, nur Doku/App)

554 Dateien, 53 umgeschrieben, 0 entfernt. Für die PWA nichts wirksam: neu sind der Leitfaden der Pro-Apps und die Forschung § 11
(die gemeinsame Bedien-Datei `native/pro-bedienung.*` gehört nur zur App). Gemessen: `basic_gleichstand` 23 grün · `run.mjs` 2582/0.

## Nachgezogen 2026-10-28 (Abend): Pro `f6633c8` (Umbau 2: #386, #387)

555 Dateien, 54 umgeschrieben, 0 entfernt. Für die PWA wirksam: Startseite „Übersicht“ ohne „Willkommen“/Werbesatz, „Geschäftsjahr“ in der
Kopfleiste, `sw.js` v273 (Vorrat `blpb-`). „Tresor & Ablage“, App-Texte statt Browser-Sätzen, Version unter „Über“ und die Tresorordner-Ansicht
gelten nur in der Android-App (`window.BLPNative`) — hier bleiben die Browser-Sätze, dort stimmen sie. Gemessen: `basic_gleichstand` 23 ·
`run.mjs` 2590/0 (Java-Teil übersprungen, kein `android/`) · `smoke_design` 90 · `smoke_teilen` 26 · `smoke_ohne_web` 2 und `smoke_tresorordner` 2
(nur Teil A, Rest braucht `native/`). ⚠ Nicht am Tablet.

## Nachgezogen 2026-10-28 (spät): Pro `194d4f0` (Umbau 3: #389)

558 Dateien, 54 umgeschrieben, 0 entfernt. Für die PWA wirksam: Belegliste für Hunderte (flache Zeilen, Mail → Anhänge aufklappbar, ⋯-Menü),
Bedeutungs-Schalter am flachen Suchfeld, Einordnen nicht beim Öffnen, Strichgrafiken statt Emojis auf der Belegseite, Leistengriff mittig, `sw.js` v274
(Vorrat `blpb-`). Gemessen: `basic_gleichstand` 23 · `run.mjs` 2600/0 (Java-Teil übersprungen) · `smoke_belegliste` 23 · `smoke_belegsuche` 18 ·
`smoke_design` 90 · `smoke_teilen` 26. ⚠ Nicht am Tablet.


## Nachgezogen 2026-10-28 (Nacht): Pro `661d69c` (Umbau 4: #392)

560 Dateien, 56 umgeschrieben, 0 entfernt. Für die PWA wirksam: keine Emojis in allen Ansichten (`strich.js` am `<body>`, auch title/aria-label/
placeholder/`<option>`), „Teilen …“ sichtbar in jeder Belegzeile (Web Share, sonst Speichern mit Satz; der Tresor-Weg „An Pro-App geben …“ gilt nur in
der App), `sw.js` v275 (Vorrat `blpb-`). Die Hintergrundaufgabe (Android-Dienst) betrifft die PWA nicht — ohne `window.ProHintergrund` läuft alles wie
vorher. Gemessen: `basic_gleichstand` 23 · `run.mjs` 2600/0 · `smoke_umbau4` 7 (Teil A und C als PWA; der App-Teil braucht `native/`) · `smoke_belegliste` 23 · `smoke_design` 90 · `smoke_teilen` 26. ⚠ Nicht am Tablet.

## Nachgezogen 2026-10-28 (Nacht, später): Pro `7ec9488` (Tablet-Befunde: #394)

562 Dateien, 57 umgeschrieben, 0 entfernt. Für die PWA wirksam: Mikrofon nur an Suche und Freitext (Strich-Mikrofon wie Private Brain Pro), schlanker
(Felder 30 px, Stift/Papierkorb, Erklärsätze hinter ⓘ, Belegzeile einzeilig), Modell-Laden mit Balken/Prozent/MB, Prüfen über Auswahl, Angebotsplaner/
Bedarfsanalyse schlank in BLP-Farben ohne Emojis, `sw.js` v276 (Vorrat `blpb-`). Kamera, Sprachfenster und Workflow-PDF-Pro-Start gelten nur in der App.
Gemessen: `basic_gleichstand` 23 · `run.mjs` 2600/0 · `smoke_befunde` 40 (App-Teile übersprungen) · `smoke_design` 92 · `smoke_mikro` 19 · `smoke_apps` 22 ·
`smoke_belegliste` 23. ⚠ Nicht am Tablet.

## Nachgezogen 2026-10-28 (Nacht, später): Pro `26a25fc` (Windows-Fassung: #399)

565 Dateien, 57 umgeschrieben, 0 entfernt. Für die PWA wirksam nur `sw.js` v277 (Vorrat `blpb-`); die Windows-Sätze in `i18n.js` gelten nur mit
`window.BLPNative.plattform === 'windows'` (Windows-Hülle), die PWA sieht sie nie. `windows/` gehört nicht zur Kopie (kein Laufzeit-Teil).
Gemessen: `basic_gleichstand` 23 · `run.mjs` 2600/0 · `smoke_design` 92 · `smoke_windows` 0/0 (braucht `native/`, ehrlich übersprungen). ⚠ Nicht am Tablet.


## Nachgezogen 2026-10-28 (Nacht, spät): Pro `1127038` (Scanner, Updates vom eigenen Server: #400)

566 Dateien, 57 umgeschrieben, 0 entfernt. Für die PWA wirksam nur `sw.js` (Vorrat `blpb-`) und die Zeile „Auf Updates prüfen“ unter „Über“, die nur mit
`window.BLPNative.updates` erscheint (Android/Windows-App) — die PWA sieht sie nie, sie bekommt neue Stände über Pages. Scanner/Kamera und Android-Updates
gehören nur zur App. Gemessen: `basic_gleichstand` 23 · `run.mjs` 2600/0. ⚠ Nicht am Tablet.

## Nachgezogen 2026-10-29: Pro `3c5fbc3` (#401, nur Doku)

566 Dateien, 57 umgeschrieben, 0 entfernt. Geändert nur `docs/STUNDENNACHWEIS.md` und die Forschung (§ 18–19). Für die PWA nichts wirksam.
Gemessen: `basic_gleichstand` 23.
## Nachgezogen 2026-10-29: Pro `f9b1b6e` (Pro-Umbau 6: #402, Scanner-Intent)

566 Dateien, 57 umgeschrieben, 0 entfernt. Für die PWA nichts wirksam: „Mit Workflow PDF scannen“ ruft den Intent `de.familyprojekt.workflowpdf.pro.SCANNEN`
nur in der Android-App (`window.BLPNative.tresor.scanStarten`); die PWA behält den Link `?scan=1&von=BookLedgerPro`. `sw.js` unverändert (Pro hat ihn nicht
erhöht, weil sich für die PWA nichts ändert). Gemessen: `basic_gleichstand` 23 · `run.mjs` 2600/0 · `smoke_befunde` (App-Teile übersprungen) grün. ⚠ Nicht am Tablet.

## Nachgezogen 2026-10-29 (später): Pro `4705222` (Umbau 6 Endstand: #403–#409)

566 Dateien, 57 umgeschrieben, 0 entfernt. Für die PWA nichts wirksam: Android-Version 0.1.2, Release-Probe der App (`android/`, `tools/native/` gehören nicht
zur Kopie), `.gitignore` (`__pycache__/`), Doku (Forschung § 20, Stundennachweis). Gemessen: `basic_gleichstand` 23 · `run.mjs` 2600/0. ⚠ Nicht am Tablet.

## Nachgezogen 2026-10-29 (Pro-Umbau 7): Pro `023b531` (Tablet-Befunde: #410)

568 Dateien, 58 umgeschrieben, 0 entfernt. Für die PWA wirksam: Belegliste passt in jede Breite (⋯ sichtbar, Datum nicht überschrieben),
Tipp auf den Namen zeigt das Dokument (PDF-Seiten, Bild) mit „Teilen …“ und Löschen, Bilder/PDFs in die Schnellerfassung einfügen oder
hineinziehen, `sw.js` v279 (Vorrat `blpb-`). Das Teilen ohne zweites Fenster betrifft nur die Android-App. Gemessen: `basic_gleichstand` 23 ·
`run.mjs` 2600/0 · `smoke_befunde7` 19 (App-Teil übersprungen) · `smoke_design` 92. ⚠ Nicht am Tablet.

## Nachgezogen 2026-10-29 (Pro-Umbau 7, später): Pro `a64315b` (#411)

568 Dateien, 58 umgeschrieben, 0 entfernt. Für die PWA wirksam: das Deckblatt hat unten Platz für die schwebende SBKIM-Leiste („Zur Anmeldung“ nie
verdeckt), `sw.js` v280 (Vorrat `blpb-`). Gemessen: `basic_gleichstand` 23 · `run.mjs` 2600/0. ⚠ Nicht am Tablet.

## Nachgezogen 2026-10-29 (Pro-Umbau 7, Abschluss): Pro `e466d83` (#412, nur Doku)

568 Dateien, 58 umgeschrieben, 0 entfernt. Geändert nur `docs/STUNDENNACHWEIS.md`. Für die PWA nichts wirksam. Gemessen: `basic_gleichstand` 23.

## Nachgezogen 2026-10-29 (Abend): Pro `0b5b586` (#413, #414)

571 Dateien, 59 umgeschrieben, 0 entfernt. Für die PWA wirksam: Sicherung als kleiner farbiger Knopf oben in der linken Leiste statt Balken
(grün „Gesichert · Uhrzeit“, rot „Jetzt sichern“ bei Änderungen nach 10 min, ohne Sicherung, zu alt oder knappem Speicher; am Handy nur im
roten Fall ein kleiner Knopf im Kopf), aus #413 Belege mit Knöpfen oben, Ablagefläche, neuer Beleg markiert, Seitentitel im Kopf,
Schriftgröße A··A, `sw.js` v283 (Vorrat `blpb-`). Absturz-Schutz der Anzeige und Teilen-Rücksprung betreffen nur die Android-App.

## Nachgezogen 2026-10-29 (spät, Pro-Umbau 9): Pro `02ec023` (#418, noch nicht auf Pro-main) + eigenes Logo

567 Dateien, 60 umgeschrieben, 0 entfernt. **Regeln Fassung 2:** Basic hat ein **eigenes Logo** (Klaus: „BLP Basic sollte auch an dem Logo zu
erkennen sein … ein weißer Hintergrund“): `assets/icons/*.png` sind Basic-eigen (`BASIC_LOGO` in `tools/basic-regeln.mjs`), umgefärbt aus den
Pro-Symbolen mit `tools/basic-logo.py` (weißes Feld, Innenleben dunkelgrün, feiner grüner Rand). Das Nachziehen löscht Basic-eigene Dateien nie
(beim ersten Lauf tat es das — jetzt ausgeschlossen). Für die PWA wirksam: ⓘ hinter der Beschriftung statt eigener Zeile, Mikrofon und „DE“ im Feld,
Kästchen links, Knöpfe bleiben bei größerer Schrift gleich hoch, Eingang fest Petrol hell, `sw.js` v284 (Vorrat `blpb-`). Version im Kopf und Updates
gelten nur in der App. Gemessen: `basic_gleichstand` 25 · `run.mjs` 2608/0 · `smoke_befunde9` 48 (App-Teil übersprungen) · `befunde8` 70 · `befunde` 40 ·
`design` 92. ⚠ Nicht am Tablet.

**Pin auf Pro-main `805f8b1` (#418 gemergt):** Inhalt gleich, dazu `.github/workflows/ci.yml` aus Pro (Push nur auf `main`, sonst über den PR, alte Läufe
werden abgebrochen). Gemessen: `basic_gleichstand` 25.

## Nachgezogen 2026-10-29 (Pro-Umbau 10): Pro `7a4eb61` (#419 Doku, #421 Windows vorbereitet)

568 Dateien, 60 umgeschrieben, 0 entfernt. Für die PWA nichts wirksam: `smoke_befunde9` prüft in Pro zusätzlich den Windows-Modus (hier ohne
`native/` ehrlich ausgelassen), Windows-Version 0.1.4 und `docs/WINDOWS-TESTANLEITUNG.md` gehören zur App. Gemessen: `basic_gleichstand` 25 ·
`run.mjs` 2608/0 · `befunde9` 48. ⚠ Nicht am Tablet.

## Nachgezogen 2026-10-30 (Pro-Umbau 10): Pro `d7d1d8e` (#422)

569 Dateien, 61 umgeschrieben, 0 entfernt. Für die PWA wirksam: kein Seitentitel oben (auch nicht im Kopf), ein ⓘ je Kasten (ein Tipp öffnet alle
Erklärungen; der Satz unter der Seitenüberschrift zieht in den ersten Kasten), ⓘ bei „Neue Buchung“ wirkt (§13b-Hinweis nicht mehr dahinter),
SBKIM-Suche mit Mikrofon und Sprache im Feld, Anleitung „Bedienung in Kürze“, `sw.js` v285 (Vorrat `blpb-`). Gemessen: `basic_gleichstand` 25 ·
`run.mjs` 2608/0 · `befunde10` 18 (App-Teile ohne `native/` ausgelassen) · `befunde9` 48 · `befunde8` 72 · `design` 92. ⚠ Nicht am Tablet.

## Nachgezogen 2026-10-30 (Pro-Umbau 11): Pro `34ed66f` (#427, #428)

574 Dateien, 64 umgeschrieben, 0 entfernt. Für die PWA wirksam: „Überall suchen“ statt SBKIM-Suche (Belege, Buchungen, Kunden, Aufträge, Angebotsplaner/Bedarfsanalyse,
auf Haken das Netz; Tresorordner nur in der App), „Passendes Konto finden“ in Neue Buchung und bei den Konten, Mycel als einfacher Kasten mit „Anderen
antworten“ (nur Titel · Datum · Betrag), Siegel unten in der Leiste, Siegel/Mycel-Fenster in App-Farben (`assets/sbkim-blp.css`), `sw.js` v286 (Vorrat
`blpb-`). Gemessen: `basic_gleichstand` 25 · `run.mjs` 2622/0 · `smoke_umbau11` 49 (App-Teile ohne `native/` ausgelassen). ⚠ Nicht am Tablet.

## Nachgezogen 2026-10-30 (Pro-Umbau 13): Pro `b022266` (Chefcode, gemeinsamer Kasten „Überall suchen“)

575 Dateien, 65 umgeschrieben, 0 entfernt. Für die PWA wirksam: „Anderen antworten“ gibt die Vektoren jetzt als `Float32Array` (vorher blieb jede Antwort
still leer), Mycel-Seite mit Schalter „Mit Ausschnitt antworten“ (nur im eigenen Netz frei — in der PWA über das Mycel-Fenster „Netz“, ohne Chefcode-Kasten),
`sw.js` v287 (Vorrat `blpb-`). Chefcode-Kasten und gemeinsamer Kasten „Überall suchen“ gehören zur App (`native/`), die PWA behält ihre Fassung.
Gemessen: `basic_gleichstand` 25 · `run.mjs` 2634/0 · `smoke_umbau11` 49 (PWA-Teile) · `smoke_umbau13` ohne `native/` ehrlich ausgelassen. ⚠ Nicht am Tablet.

## Nachgezogen 2026-10-31 (Pro-Umbau 14 A2): Pro `6ab1d39` (#434 Doku, #436 Netz liest den ganzen Brief)

577 Dateien, 65 umgeschrieben, 0 entfernt. Für die PWA wirksam: „Mit Ausschnitt antworten“ (nur im eigenen Netz, in der PWA über das Mycel-Fenster
„Netz“) vergleicht jetzt den ganzen Belegtext in Abschnitten (Briefende immer dabei), eine Antwortzeile je Beleg; der Antwort-Korpus baut sich bei neuen
oder geänderten Belegen von selbst neu (ohne Aus/An). Öffentlich weiter nur Titel · Datum · Betrag. Gemessen: `basic_gleichstand` 25 · `run.mjs` 2641/0 ·
`smoke_netzbrief` 11. ⚠ Nicht am Tablet, kein echtes Relais.

## Nachgezogen 2026-10-31 (Pro-Umbau 14 A): Pro `e00ef28` (BLP #433, Chef getrennt)

576 Dateien, 65 umgeschrieben, 0 entfernt. Für die PWA nichts wirksam: Chef-PIN und Beitritts-Zettel gehören zum Chefcode-Kasten der App (`native/`),
den die PWA nicht hat; mitgekommen sind nur die Probe `smoke_umbau13` (ohne `native/` ehrlich ausgelassen), die Versionsprobe 0.1.8 (ohne `android/`
übersprungen) und der Stundennachweis. Gemessen: `basic_gleichstand` 25 · `run.mjs` 2641/0. ⚠ Nicht am Tablet.

## Nachgezogen 2026-10-31 (nach A2): Pro `e9b4d94` (#439, nur Doku)

576 Dateien, 65 umgeschrieben, 0 entfernt. Geändert nur `docs/STUNDENNACHWEIS.md`. Für die PWA nichts wirksam. Gemessen: `basic_gleichstand` 25.

## Nachgezogen 2026-10-31 (Pro-Umbau 14 A3): Pro `43f8a15` (#440)

576 Dateien, 65 umgeschrieben, 0 entfernt. Für die PWA nichts wirksam: Tresor-Paket mit acht Fächern und Bedien-Bausteine Fassung 7 gehören zur App
(`native/`, `android/`); mitgekommen ist nur der Stundennachweis. Gemessen: `basic_gleichstand` 25 · `run.mjs` 2641/0.

## Nachgezogen 2026-10-31 (A3 Rest): Pro `8ad35e1` (#441 Tresor-Paket Umzug-Kern, #442 nur Doku)

576 Dateien, 65 umgeschrieben, 0 entfernt. Für die PWA nichts wirksam (Tresor-Paket ist App-Teil); mitgekommen ist nur `docs/STUNDENNACHWEIS.md`.
Gemessen: `basic_gleichstand` 25.

## Nachgezogen 2026-11-02: Pro-Verbund, Pro `10f3992` (#445)

580 Dateien aus dem geprüften Pro-Main, 64 umgeschrieben, keine entfernt; `sw.js` v288.
Die PWA übernimmt die verlässlichen Datenbankschreibvorgänge, den Schutz vor
Mandantenwechsel beim Import und die wiederholbaren Belegkennungen. Native
Tresorbefehle bleiben Bestandteil der installierten Pro-App.
Übernahmeregeln Fassung 3 erhalten App-/Ziel-/Schreiberkennungen des gemeinsamen
Übergabevertrags; explizite Datenbankwechsel verwenden weiterhin Basic-eigene Namen.
Geprüft: Herkunft 27/0, Logik 2641/0 und 9 Browserfälle mit echter IndexedDB/AES-GCM,
einschließlich Transaktionsabbruch, Wiederholung und Mandantenwechsel.
Kein physischer Tablet-Test; kein neues Windows-/Android-Paket in diesem PWA-Repo.

## Nachgezogen 2026-11-05: Pro `9d65da7` (#449 Tresor-Plan, 0.1.9, #453/#454 Tresor in einem Schritt)

583 Dateien, 66 umgeschrieben, 0 entfernt; `sw.js` v290 (Vorrat `blpb-`). Für die PWA wirksam: „Original speichern …“ mit echtem Namen in der
Beleg-Vorschau. „Tresor & Ablage“, „Wo liegt was?“ und „Tresor einrichten – nur Speicher wählen“ gelten nur in der App (`window.BLPNative`).
Gemessen: `basic_gleichstand` 27 · `run.mjs` 2650/0 · `smoke_design` 92 · `smoke_tresorplan` ohne `native/` ehrlich ausgelassen. ⚠ Nicht am Tablet.

## Nachgezogen 2026-11-09: Pro-main `005c1c5` (#456: Kasse & Shop, Ausmisten, Brücken, 0.1.10)

639 Dateien, 68 umgeschrieben, 0 entfernt; `sw.js` v292 (Vorrat `blpb-`). Für die PWA wirksam: „Kasse & Shop“ mit Tagesabschluss (zählen,
Sprache, Foto, Quittungen, Nachfrage bei auffällig hoher Einnahme, Stornieren, Ruhetage) und Quittungsvorlage; Schalter „Profi-Funktionen“
(Lohn/Mitarbeiter, Nachkalkulation, Kostenstellen, Bilanz-Wahl ab Werk aus). Die Suche in den Tresor-Fächern der anderen Pro-Apps gilt nur in
der App (`native/`). Neu mitgekommen: 48 archivierte Pro-Briefe unter `docs/archiv/briefe/`. Gemessen: `basic_gleichstand` 27 · `run.mjs` 2696/0 ·
`smoke_tagesabschluss` 48 · `smoke_design` 92 · `smoke_tresorfund` ohne `native/` ehrlich ausgelassen. ⚠ Nicht am Tablet.

## Nachgezogen 2026-11-09: Pro `bc47aad` (Kasse & Tagesabschluss mit Quittungen und Nachfrage, Branch `ccr-928a2344-tri4zq`, noch nicht auf Pro-main)

588 Dateien, 66 umgeschrieben, 0 entfernt; `sw.js` v291 (Vorrat `blpb-`). Für die PWA wirksam: „Kassenbuch“ heißt „Kasse & Shop“ mit
Tagesabschluss der offenen Ladenkasse (gezählter Bestand → Tageseinnahme zurückgerechnet, USt heraus, Foto, festgeschrieben, fehlende Tage,
Eingabe per Sprache, Nachfrage bei auffällig hoher Einnahme) und Quittungsvorlage (Kopie als Beleg, Durchschläge am Abschluss).
Gemessen: `basic_gleichstand` 27 · `run.mjs` 2690/0 · `smoke_tagesabschluss` 43 · `smoke_design` 92.
⚠ Pin zeigt auf den Pro-Branch; nach dem Merge in Pro auf Pro-main neu pinnen. Nicht am Tablet.


## Nachgezogen 2026-11-09 (spät): Pro `511cefc` (#457: Buchhaltung statt Mandant, 0.1.11)

640 Dateien, 68 umgeschrieben, 0 entfernt; `sw.js` v293 (Vorrat `blpb-`). Für die PWA wirksam: das Startbild zeigt kein „+ Neuer Mandant“ mehr,
sichtbar heißt es „Buchhaltung“ (Laden, zweiter Laden, Haushalt); weitere Buchhaltung in den Einstellungen „Buchhaltungen auf diesem Gerät“, in jedem Modus.
Gemessen: `basic_gleichstand` 27 · `run.mjs` 2697/0 · `smoke_buchhaltungen` 9. ⚠ Nicht am Tablet.

## Nachgezogen 2026-11-09 (Abend): Pro `8e1113a` (#458: Startseite für Betriebe, Eingang übernehmen, 0.1.12)

643 Dateien, 70 umgeschrieben, 0 entfernt; `sw.js` v294 (Vorrat `blpb-`). Für die PWA wirksam: drei Kacheln oben auf der Übersicht (Umsatzsteuer
mit Fälligkeit, Rücklage für Steuern, Kasse heute; nicht im Modus Privat). Das Übernehmen aus dem Tresor-Eingang gilt nur in der App (`native/`).
Gemessen: `basic_gleichstand` 27 · `run.mjs` 2707/0 · `smoke_startseite` 9 · `smoke_buchhaltungen` 9. ⚠ Nicht am Tablet.

## Nachgezogen 2026-11-09 (Abend): Pro `d6dcacd` (#459–#461: Verbund-Karte als Vorschau-Hilfe)

648 Dateien, 71 umgeschrieben, 0 entfernt; `sw.js` v295 (Vorrat `blpb-`). Für die PWA wirksam: Kasten „Pro-App-Verbund (Vorschau)“ in der Anleitung
und unter „Über“; die Karte (`assets/pro-verbund.html`, byte-gleich aus Pro) öffnet im Vollbild-Rahmen, Basic-Varianten darin ab Werk verdeckt.
Gemessen: `basic_gleichstand` 27 · `run.mjs` 2716/0 · `smoke_verbund` 17. ⚠ Nicht am Tablet.
