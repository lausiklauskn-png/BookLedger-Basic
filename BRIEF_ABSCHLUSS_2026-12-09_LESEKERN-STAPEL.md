# Abschluss 09.12.2026 — BookLedger Basic: Lesekern + „Stapel prüfen“ nachgezogen

Auftrag der Leitsitzung M (Klaus: „los“). Zweig `claude/lesekern-stapel`, **Entwurfs-PR, nicht zusammengeführt** (ein Merge auf `main` veröffentlicht sofort).

## Was drin ist
- Pro-main `42bdd159932f906883ad6b9b389da006485c3258` (Fassung **0.1.27**, `sw.js` **v320**) mit `tools/pro-nachziehen.mjs` nachgezogen: 774 Dateien, 88 umgeschrieben.
- Neu für die PWA: gemeinsamer Lesekern (`assets/lesekern/**` byte-gleich, Pin `assets/lesekern-herkunft.json`), Einstellungen → „Texterkennung“
  (ab Werk „Schnell“), Belege → **„Stapel prüfen“** (Hintergrund: putzen → lesen → trennen → Vorschläge → „n Belege bereit zum Prüfen“ → Mensch bestätigt →
  ablegen + Fälligkeit als offene Verbindlichkeit; Abbrechen/Fortsetzen; lesbare Kopie ab Werk aus, Hinweis „nicht verschlüsselt“; unsichere Wörter gelb).
- Mitgekommen aus Pro 0.1.23–0.1.26 (Zwischenstände): Sicherungsort, Tresor-Mails, Private-Akte-Steuermappe – in der PWA nur die Teile ohne `BLPNative`.

## Basic-Regeln Fassung 4 (`tools/basic-regeln.mjs`)
1. Eigenes Trennblatt `assets/trennblatt-bookledgerbasic.pdf`: Aufschrift „BookLedger Basic“, QR „FA-TRENNBLATT-1“ unverändert; erzeugt mit dem
   umgeschriebenen `tools/trennblatt-erzeugen.mjs` (`--pruefen` vergleicht). Das Pro-Blatt wird nicht übernommen.
2. Neue Speicher-Schlüssel mit Basic-Präfix: `blpb_texterkennung_v1`, `blpb_seite_putzen_v1`, `blpb_lesbare_kopie_v1`, `blpb_stapel_abgelegt_v1`.
   Ältere `blpr_`-Schlüssel bleiben (sonst verlören Nutzer Einstellungen).
3. `tools/ci/` (Gradle-Wiederholung der Android-CI) nicht übernommen.
4. `tests/run.mjs`: fünf neuere Pro-Abschnitte lesen `native/`/`android/`/`windows/` ohne `existsSync`-Schutz. Fehlt so eine Datei, endet der Abschnitt mit
   der Zeile „nur in der Pro-App … ehrlich ausgelassen, nicht grün gezählt“; jeder andere Fehler bleibt rot. Dadurch entfällt hier auch eine reine PWA-Prüfung
   (i18n-Schlüssel im Abschnitt „Datensicherung auf der Übersicht“, steht nach dem `native/`-Lesen). **Empfehlung:** in Pro `existsSync`-Schutz wie in
   Zeile „Android-Hülle: nur in der Pro“ – dann fällt Regel 4 weg.

## Proben (gemessen in diesem Behälter)
`basic_gleichstand` 35/0 · `run.mjs` 3047/0 (5 Abschnitte App-Teil benannt ausgelassen) · `smoke_stapel` 32/0 (Trennblatt erkannt, GiroCode und
„FA-TRENNBLATT-2“ nicht, nichts ohne Bestätigung, Korrektur im Text, lesbare Kopie an/aus, 31 PDFs/120+ Seiten mit Abbruch + Fortsetzen) ·
`gegenprobe_stapel` 5/5 · `gegenprobe_lesekern` 9/9 · `lesekern-nachziehen --pruefen` · `stapelkern-nachziehen --pruefen` · `trennblatt-erzeugen --pruefen` ·
`smoke_lesekern` 13/0 (Teile A/B: Putzen wirkt, Genau/Schnell, Einstellungen 360 px; Teil C braucht `windows/`, läuft hier nicht) · `smoke_design` 92 ·
`smoke_updatefahne` 34 · `smoke_steuer` 35 · `smoke_bankcsv` 15 · `smoke_sicherungsort` 13 · `smoke_teilen` 26 · `smoke_belegliste` 23 · `smoke_vorgang` 32 ·
`smoke_umbau4` 7 · `smoke_befunde10` 18 · `smoke_tresorordner` 2. Nur App: `smoke_tresormails` (übersprungen), `smoke_tresor_privateakte` (liest `android/`).

## Größe
+27,8 MB (Lesekern 27,6 MB: PaddleOCR-Modelle, onnxruntime-web). Lädt erst beim ersten Gebrauch in den eigenen Vorrat `blpb-lesekern-b21607e`.

## Grenzen
Nicht am Tablet, nicht auf der echten Pages-Adresse. Tresor-Eingang gibt es in der PWA nicht – „Stapel prüfen“ liest nur gewählte Dateien/Ordner
(Code fällt still zurück). Ordnerwahl der lesbaren Kopie braucht `showDirectoryPicker` (Chrome/Edge; Safari/Firefox nicht).

## Stundennachweis
09.12.2026, ein Block ohne Klaus (Auftrag der Leitsitzung), ≈ 40 min; aktive Zeit nicht gemessen.
