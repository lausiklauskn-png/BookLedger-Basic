// tools/basic-regeln.mjs — die Umschreibe-Regeln „BookLedgerPro → BookLedger Basic" (rein, kein Dateizugriff, in Node prüfbar).
//
// BookLedger Basic ist die PWA-Fassung von BookLedgerPro (Klaus 2026-10-26: „kopieren wir das einmal komplett rüber in
// BookLedger-Basic und dann wandeln wir das hier um als die Pro-Version Nativ-App"). Die Dateien kommen byte-1:1 aus dem
// Pro-Repo (tools/pro-nachziehen.mjs); NUR diese Regeln ändern etwas, und nur in den Dateien der Whitelist unten.
//
// Was sich ändert und warum:
//  1. Adressen: …github.io/BookLedgerPro/ → …github.io/BookLedger-Basic/ (eigene Pages-Adresse), Repo-Links ebenso.
//  2. Datenbank-Endung der App: `bookledgerpro` → `bookledgerbasic` — beide PWAs liegen unter derselben Adresse
//     (lausiklauskn-png.github.io), IndexedDB ist dort gemeinsam; mit derselben Endung läsen zwei Apps dieselben Bücher.
//     NICHT geändert: der Datenvertrag mit den WorkFlohs (`quelle: 'bookledgerpro'`), das Austausch-Format und der
//     SBKIM-Knoten (eigene Zeilen mit `sbkim`) — der Knoten bleibt derselbe wie beim Pro-PWA, bis Klaus im Siegel neu signiert.
//  3. Vorrat des Service-Workers: `blpr-` → `blpb-`. CacheStorage gehört dem ganzen Ursprung; der Worker löscht beim
//     Aktivieren alte Vorräte mit seinem Präfix — mit demselben Präfix nähme Basic dem Pro-PWA die Offline-Dateien
//     (Lehre aus Workflow PDF #131).
//  4. Name: „BookLedgerPro" → „BookLedger Basic" in Oberfläche, Titel, Manifest (nicht in src/sbkim/, nicht in apps/).
//  5. (Fassung 4, 09.12.2026, Lesekern + Stapel prüfen) Eigenes Trennblatt `assets/trennblatt-bookledgerbasic.pdf` mit der Aufschrift
//     „BookLedger Basic“ (derselbe QR „FA-TRENNBLATT-1“ – nie ändern), erzeugt mit dem umgeschriebenen tools/trennblatt-erzeugen.mjs;
//     das Pro-Blatt wird nicht übernommen. Die NEUEN localStorage-Schlüssel des Lesekerns und von „Stapel prüfen“ tragen `blpb_`
//     statt `blpr_` (gleicher Ursprung wie das Pro-PWA). Ältere `blpr_`-Schlüssel bleiben, sonst verlören Nutzer ihre Einstellungen.
//  6. (Fassung 4) tests/run.mjs: neuere Pro-Abschnitte lesen Dateien der App (native/, android/, windows/) ohne existsSync-Schutz.
//     Fehlt so eine Datei, endet der Abschnitt hier mit einer benannten Zeile „nur in der Pro-App … ausgelassen“ statt als Fehler –
//     alles davor im Abschnitt ist gelaufen; jeder andere Fehler bleibt rot. (Besser: Schutz in Pro, dann fällt diese Regel weg.)
//  7. (Fassung 5, 22.12.2026) .github/workflows/ci.yml: Pro nimmt Playwright für die Browser-Proben aus windows/ (package-lock der Windows-App).
//     Den Ordner gibt es hier nicht; dieselbe Fassung kommt in einen Ordner des Laufs. Die Proben selbst bleiben gleich.
//  8. (Fassung 6, 23.12.2026) apps/blp-bruecke.js: nur die zwei Sätze, die der Nutzer liest, wenn der Angebotsplaner nichts an die KI schickt,
//     nennen BookLedger Basic. Der übrige Klebstoff und die Apps bleiben byte-gleich.
//     (Fassung 8, 28.12.2026) dazu die Sätze, warum kein Bauauftrag entsteht (`return stopp("…")`).
//  9. (Fassung 9, 29.12.2026) `blpr_portemonnaie_bookledgerpro` bleibt stehen: So heißt die Datenbank im gepinnten Portemonnaie-Kern (src/vendor/portemonnaiekern/,
//     byte-gleich mit Pro). Beide Web-Apps teilen sie sich, jede liegt darin unter dem Namen ihrer eigenen Tresor-Datenbank (`huelle.kennung` = getActiveDbName),
//     verschlüsselt mit ihrem eigenen Tresor. Umgeschrieben würde nur die Probe, und sie suchte dann eine Datenbank, die es nicht gibt.
// Fassung der Regeln: steht in HERKUNFT-PRO.json (`regeln`). Wer eine Regel ändert, erhöht REGELN_FASSUNG.

export const REGELN_FASSUNG = 9;
export const PRO_REPO = 'lausiklauskn-png/BookLedgerPro';
export const BASIC_NAME = 'BookLedger Basic';
export const BASIC_KURZ = 'BL Basic';
export const DB_ENDUNG_PRO = 'bookledgerpro';
export const DB_ENDUNG_BASIC = 'bookledgerbasic';
export const VORRAT_PRO = 'blpr-';
export const VORRAT_BASIC = 'blpb-';

/** Pfade, die aus dem Pro-Repo NICHT übernommen werden (Basic hat eigene). */
export const NICHT_KOPIEREN = new Set(['CLAUDE.md', 'README.md', 'ROADMAP.md', 'docs/PULS.md', 'docs/SESSIONS.md']);
/** Native Teile der Pro-App (Android/Windows, Signatur, Sitzungsbriefe) gehören nicht in die PWA (Klaus 2026-10-26:
 *  BookLedgerPro wird nativ, Basic bleibt PWA). Sie werden beim Nachziehen ausgelassen. */
export const NICHT_KOPIEREN_PRAEFIX = ['android/', 'windows/', 'native/', 'signing/', 'tools/native/', 'tools/signing/',
  '.github/workflows/android', '.github/workflows/signing', '.github/workflows/windows', '.github/workflows/release', 'BRIEF_',
  // Fassung 4: Gradle-Wiederholung der Android-CI
  'tools/ci/',
  // Fassung 7: Kartendaten der Marktplätze (Texte, Bilder, Downloads der Pro-App)
  'docs/markt/'];
export const TRENNBLATT_PRO = 'assets/trennblatt-bookledgerpro.pdf';
export const TRENNBLATT_BASIC = 'assets/trennblatt-bookledgerbasic.pdf';
export const NICHT_KOPIEREN_DATEI = new Set(['capacitor.config.json', 'package.json', 'package-lock.json', TRENNBLATT_PRO]);
/** true, wenn Pro diese Datei hat, Basic sie aber nicht übernimmt. */
export function nichtKopieren(relpath) {
  return NICHT_KOPIEREN.has(relpath) || NICHT_KOPIEREN_DATEI.has(relpath) || NICHT_KOPIEREN_PRAEFIX.some((v) => relpath.startsWith(v));
}
export const BASIC_LOGO = ['assets/icons/icon-192.png', 'assets/icons/icon-512.png', 'assets/icons/maskable-512.png', 'assets/icons/apple-touch-icon.png', 'assets/icons/favicon-32.png'];
/** Basic-eigene Dateien — der Nachzieh-Lauf fasst sie nie an. */
export const BASIC_EIGEN = new Set(['CLAUDE.md', 'README.md', 'HERKUNFT-PRO.json', 'tools/pro-nachziehen.mjs', 'tools/basic-regeln.mjs', 'tests/basic_gleichstand.mjs',
  // Fassung 2 (Klaus 2026-10-29 spät): „BLP Basic sollte auch an dem Logo zu erkennen sein … ein weißer Hintergrund“ — eigene Symbole,
  // umgefärbt aus denen von Pro mit tools/basic-logo.py (weißes Feld, Innenleben dunkelgrün, feiner grüner Rand).
  'tools/basic-logo.py', ...BASIC_LOGO,
  // Fassung 4: Trennblatt mit Aufschrift „BookLedger Basic“ (node tools/trennblatt-erzeugen.mjs; --pruefen vergleicht)
  TRENNBLATT_BASIC]);
/** Dateien außerhalb von src/ und tests/, die trotzdem umgeschrieben werden (Fassung 4). */
export const AUCH_UMSCHREIBEN = new Set(['assets/lesekern-anschluss.js', 'tools/trennblatt-erzeugen.mjs', '.github/workflows/ci.yml']);

const BRUECKE = 'apps/blp-bruecke.js';
/** Nur hier wird umgeschrieben; alles andere bleibt byte-1:1. */
export function wirdUmgeschrieben(relpath) {
  if (relpath === BRUECKE || relpath === 'index.html' || relpath === 'sw.js' || relpath === 'manifest.webmanifest' || AUCH_UMSCHREIBEN.has(relpath)) return true;
  if (relpath.startsWith('src/sbkim/')) return false;
  if (relpath.startsWith('src/') && relpath.endsWith('.js')) return true;
  if (relpath.startsWith('tests/') && /\.(mjs|js)$/.test(relpath)) return true;
  return false;
}

/** Regel 7: Playwright ohne den Ordner windows/ (Fassung wie in Pros windows/package.json, 1.56.1). */
export const CI_REGELN = [
  ['npm ci --ignore-scripts --prefix windows', 'npm install --no-save --no-package-lock --ignore-scripts --prefix "$RUNNER_TEMP/pw" playwright-core@1.56.1'],
  ['npx --prefix windows playwright-core', 'npx --prefix "$RUNNER_TEMP/pw" playwright-core'],
  ['NODE_PATH=windows/node_modules', 'NODE_PATH="$RUNNER_TEMP/pw/node_modules"'],
];

const URL_REGELN = [
  [/https:\/\/lausiklauskn-png\.github\.io\/bookledgerpro\//g, 'https://lausiklauskn-png.github.io/BookLedger-Basic/'],
  [/github\.com\/lausiklauskn-png\/BookLedgerPro\b/g, 'github.com/lausiklauskn-png/BookLedger-Basic'],
  // jeder Pfad „BookLedgerPro/" (Pages, raw.githubusercontent, Repo-Links, auch als Regex `BookLedgerPro\/` in Proben)
  [/BookLedgerPro(?=\\?\/)/g, 'BookLedger-Basic'],
];

/** Zeilen, in denen die kleingeschriebene Endung ein Vertrag oder der Knoten ist — dort bleibt `bookledgerpro`. */
function endungBleibt(zeile) {
  return /quelle|VORGANG_QUELLE|austausch|AUSTAUSCH|sbkim|\bAPPS\b|\bschreiber\b|\bziel\b/i.test(zeile);
}
/** Proben-Zeilen zum SBKIM-Knoten vergleichen mit src/sbkim/ und sbkim/ — die bleiben Pro, also auch die Erwartung. */
function knotenZeile(relpath, zeile) {
  return relpath.startsWith('tests/') && /sbkim|spore|signal|nodeprofile|canonical|endpoint|nodename|\bsig\./i.test(zeile);
}
/** Vertragswerte, die „BookLedgerPro" heißen müssen: der Absender gegenüber Workflow PDF (`?scan=1&von=BookLedgerPro`). */
const SCHUETZEN = [/von(\s*=\s*'?)BookLedgerPro/g];
const MASKE = '\u0000PRO\u0000';
/** Regel 6: die Fehlerzeile von section() in tests/run.mjs (genau so, sonst greift die Regel nicht – basic_gleichstand prüft das). */
export const SECTION_ALT = "  try { await fn(); } catch (e) { failed++; console.error(`  ✗ ${name} warf:`, e); }";
export const SECTION_NEU = "  try { await fn(); } catch (e) { if (e && e.code === 'ENOENT' && /[\\/](native|android|windows)[\\/]/.test(String(e.path || ''))) { globalThis.__appTeilAusgelassen = (globalThis.__appTeilAusgelassen || 0) + 1; console.log(`  (Rest des Abschnitts nur in der Pro-App: ${String(e.path).replace(/^.*?[\\/](?=(native|android|windows)[\\/])/, '')} fehlt in BookLedger Basic – ehrlich ausgelassen, nicht grün gezählt)`); } else { failed++; console.error(`  ✗ ${name} warf:`, e); } }";

/**
 * Schreibt den Text einer Datei um. Gibt den Text unverändert zurück, wenn die Datei nicht auf der Whitelist steht.
 * @param {string} relpath  Pfad relativ zur Repo-Wurzel, mit „/"
 * @param {string} text
 */
export function basicUmschreiben(relpath, text) {
  if (!wirdUmgeschrieben(relpath)) return text;
  if (relpath === BRUECKE) return String(text).split('\n').map((z) => (/^\s*var EIGEN = "|return \{ fehler: "Die Maske von |return stopp\("/.test(z) ? z.replace(/BookLedgerPro/g, BASIC_NAME) : z)).join('\n');
  if (relpath === '.github/workflows/ci.yml') return CI_REGELN.reduce((t, [a, b]) => t.split(a).join(b), String(text));
  const zeilen = String(text).split('\n').map((z) => {
    // Vertragswerte maskieren, damit 1. und 4. sie nicht anfassen
    for (const re of SCHUETZEN) z = z.replace(re, (m, g) => 'von' + g + MASKE);
    // 5. Trennblatt und neue Schlüssel (Fassung 4) – auch in Knoten-Zeilen der Proben (`_readSpore(...trennblatt...)`)
    z = z.replace(/trennblatt-bookledgerpro\.pdf/g, 'trennblatt-bookledgerbasic.pdf');
    z = z.replace(/\bblpr_(seite_putzen|texterkennung|lesbare_kopie|stapel)/g, 'blpb_$1');
    // Der Knopf im Angebotsplaner heißt auch hier „An BookLedgerPro“ (Kopie der App, unverändert); die Probe lässt ihn aus. Der gemeinsame Anfang passt auf beide Namen.
    if (relpath === 'tests/smoke_abrufe.mjs') z = z.replace('|An BookLedgerPro/i', '|An BookLedger/i');
    // Der Gerätename in dieser Probe ist ein Name, kein Pfad (die Pfad-Regel sähe „BookLedgerPro/“ im Muster).
    if (relpath === 'tests/smoke_portemonnaie.mjs') z = z.replace('/BookLedgerPro/.test(', `/${BASIC_NAME}/.test(`);
    const knoten = knotenZeile(relpath, z);
    // 1. Adressen und Pfade (nicht in Knoten-Zeilen der Proben)
    if (!knoten) for (const [re, zu] of URL_REGELN) z = z.replace(re, zu);
    // 2. Datenbank-Endung (auch hinter „_", z. B. blpr_bookledgerpro), mit Ausnahmen
    if (!endungBleibt(z)) z = z.replace(/(?<![A-Za-z0-9-])(?<!blpr_portemonnaie_)bookledgerpro(?![A-Za-z0-9])/g, DB_ENDUNG_BASIC);
    // Explizite Datenbankwechsel können auch Namen mit Bindestrich verwenden.
    // Tresorfächer wie eingang-bookledgerpro bleiben Vertragswerte.
    z = z.replace(/(setActiveDbName\(\s*['"][^'"]*[-_])bookledgerpro(?=['"])/g, '$1' + DB_ENDUNG_BASIC);
    // 3. Vorrat des Service-Workers (nur als Präfix in Anführungszeichen/Backticks)
    z = z.replace(/(['"`])blpr-/g, '$1' + VORRAT_BASIC);
    // 4. Name (nach den Adressen — die tragen kein „BookLedgerPro" mehr; nicht in Knoten-Zeilen der Proben)
    if (relpath === 'manifest.webmanifest') {
      z = z.replace(/"name": "BookLedgerPro"/, `"name": "${BASIC_NAME}"`).replace(/"short_name": "BookLedger"/, `"short_name": "${BASIC_KURZ}"`);
    }
    if (!knoten) z = z.replace(/BookLedgerPro/g, BASIC_NAME);
    if (relpath === 'tests/run.mjs' && z === SECTION_ALT) z = SECTION_NEU;
    return z.split(MASKE).join('BookLedgerPro');
  });
  return zeilen.join('\n');
}
