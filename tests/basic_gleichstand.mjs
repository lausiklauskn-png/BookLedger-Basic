// tests/basic_gleichstand.mjs — BookLedger Basic ist eine Kopie von BookLedgerPro: jede kopierte Datei muss zum Pin in
// HERKUNFT-PRO.json passen (keine Handänderungen), und die Umschreibe-Regeln müssen gegriffen haben.
//   node tests/basic_gleichstand.mjs        (ohne Browser)   Rückgabe 0 grün · 1 ROT
import { createHash } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BASIC_LOGO, BASIC_EIGEN, TRENNBLATT_BASIC, TRENNBLATT_PRO, SECTION_ALT, SECTION_NEU, basicUmschreiben, wirdUmgeschrieben, nichtKopieren, REGELN_FASSUNG, DB_ENDUNG_BASIC, VORRAT_BASIC, BASIC_NAME, CI_REGELN } from '../tools/basic-regeln.mjs';

const WURZEL = resolve(dirname(fileURLToPath(import.meta.url)), '..');
let gruen = 0, rot = 0;
const ok = (n, b, i) => { if (b) { gruen++; console.log('  ✓ ' + n); } else { rot++; console.log('  ✗ ROT: ' + n + (i !== undefined ? ' → ' + String(i).slice(0, 300) : '')); } };
const sha = (b) => createHash('sha256').update(b).digest('hex');
const lies = (p) => readFileSync(join(WURZEL, p), 'utf8');

console.log('— Pin: HERKUNFT-PRO.json gegen den Baum');
const H = JSON.parse(lies('HERKUNFT-PRO.json'));
ok('Pin trägt Pro-Commit (40 hex), Datum, Regel-Fassung ' + REGELN_FASSUNG, /^[0-9a-f]{40}$/.test(H.proCommit) && /^\d{4}-\d{2}-\d{2}$/.test(H.nachgezogenAm) && H.regeln === REGELN_FASSUNG, JSON.stringify([H.proCommit, H.nachgezogenAm, H.regeln]));
const fehlt = [], anders = [];
for (const d of H.dateien) {
  const p = join(WURZEL, d.pfad);
  if (!existsSync(p)) { fehlt.push(d.pfad); continue; }
  if (sha(readFileSync(p)) !== d.sha256) anders.push(d.pfad);
}
ok(`alle ${H.dateien.length} kopierten Dateien sind da`, fehlt.length === 0, fehlt.slice(0, 10).join(', '));
ok('keine kopierte Datei ist von Hand verändert (SHA-256 wie gepinnt)', anders.length === 0, anders.slice(0, 10).join(', '));
const baum = sha(H.dateien.slice().sort((a, b) => (a.pfad < b.pfad ? -1 : 1)).map((d) => d.pfad + '\0' + d.sha256 + '\n').join(''));
ok('Baum-Hash stimmt mit der Liste überein', baum === H.baumHash);

console.log('— Regeln haben gegriffen');
const db = lies('src/core/db.js');
ok(`DB-Endung der App ist „${DB_ENDUNG_BASIC}"`, new RegExp(`DB_SUFFIX = '${DB_ENDUNG_BASIC}'`).test(db), db.match(/DB_SUFFIX = '[^']*'/)?.[0]);
ok('Datenvertrag mit den WorkFlohs bleibt `bookledgerpro` (VORGANG_QUELLE)', /VORGANG_QUELLE = 'bookledgerpro'/.test(lies('src/domain/vorgang.js')));
ok('Austausch-Format bleibt `bookledgerpro-austausch`', /AUSTAUSCH_FORMAT = 'bookledgerpro-austausch'/.test(lies('src/domain/connect.js')));
const sw = lies('sw.js');
ok(`Service-Worker-Vorrat heißt „${VORRAT_BASIC}…" — nie „blpr-"`, sw.includes(`"${VORRAT_BASIC}"`) && sw.includes(`\`${VORRAT_BASIC}shell-`) && !/['"`]blpr-/.test(sw), sw.match(/VORRAT_PRAEFIX = .*/)?.[0]);
ok('geteilte Dateien und Apps liegen im Basic-Vorrat', lies('src/domain/workflowPdf.js').includes(`'${VORRAT_BASIC}geteilt'`) && new RegExp(`'${VORRAT_BASIC}apps(?:-\\d+)?'`).test(lies('src/domain/eingebettet.js')));
const idx = lies('index.html');
ok(`Titel und Beschreibung sagen „${BASIC_NAME}"`, idx.includes(`<title>${BASIC_NAME}</title>`) && idx.includes(`content="${BASIC_NAME} — `));
ok('Adressen zeigen auf …/BookLedger-Basic/', idx.includes('https://lausiklauskn-png.github.io/BookLedger-Basic/') && !idx.includes('github.io/BookLedgerPro/'));
ok('SBKIM-Schublade bleibt die des Knotens (bookledgerpro-sbkim) — derselbe Knoten wie das Pro-PWA', idx.includes('window.SBKIM_DB_SUFFIX="bookledgerpro-sbkim"'));
const man = JSON.parse(lies('manifest.webmanifest'));
ok(`Manifest: name „${BASIC_NAME}", start_url/scope ./ (Kennung = eigene Pages-Adresse)`, man.name === BASIC_NAME && man.start_url === './' && man.scope === './' && !man.id, JSON.stringify([man.name, man.short_name, man.id]));
ok('sbkim/ und src/sbkim/ werden nicht umgeschrieben (eigene Identität, bis Klaus neu signiert)', !wirdUmgeschrieben('src/sbkim/signal.js') && !wirdUmgeschrieben('sbkim/siegel-inhalt.js') && lies('src/sbkim/signal.js').includes("node: 'BookLedgerPro'"));
ok('die Apps unter apps/ und assets/wfpdf/ bleiben byte-1:1 (nicht umgeschrieben)', ['apps/calculate/assets/app.js', 'apps/calculate/index.html', 'apps/needs/index.html', 'apps/blp-thema.css', 'assets/wfpdf/scanner.js'].every((p) => !wirdUmgeschrieben(p)));
{ const b = lies('apps/blp-bruecke.js'), zeilen = b.split('\n').filter((z) => z.includes(BASIC_NAME));   // Regel 8: genau vier Sätze an den Nutzer (Angebotsplaner zwei, Bauauftrag zwei)
  ok('Brücke: nur die vier Sätze an den Nutzer nennen BookLedger Basic, der Vertrag (?uebernahme= an BookLedgerPro) bleibt', zeilen.length === 4 && zeilen.every((z) => /Es geht nichts hinaus|return stopp\("/.test(z) && !z.includes('BookLedgerPro')) && b.includes('BookLedgerPro/?uebernahme=')); }

console.log('— Regeln selbst (rein)');
ok('Pro-Verbund behält seine Appkennungen und Schreiberbestätigung', basicUmschreiben('src/x.js', "const APPS = ['familienakte', 'bookledgerpro'];\nif (e.schreiber !== 'bookledgerpro' || m.ziel !== 'bookledgerpro') throw Error();") === "const APPS = ['familienakte', 'bookledgerpro'];\nif (e.schreiber !== 'bookledgerpro' || m.ziel !== 'bookledgerpro') throw Error();");
ok('Mandantenprobe wechselt auch bei Bindestrich in die Basic-Datenbank', basicUmschreiben('tests/x.mjs', "db.setActiveDbName('anderer-bookledgerpro');") === "db.setActiveDbName('anderer-bookledgerbasic');");
const probe = basicUmschreiben('src/x.js', "const DB_SUFFIX = 'bookledgerpro';\nexport const VORGANG_QUELLE = 'bookledgerpro';\nconst q = { quelle: 'bookledgerpro' };\nconst c = 'blpr-geteilt';\nconst u = 'https://lausiklauskn-png.github.io/BookLedgerPro/?x';\nconst n = 'BookLedgerPro';\n");
ok('Regeln: Endung, Vertrag bleibt, Vorrat, Adresse, Name', probe === "const DB_SUFFIX = 'bookledgerbasic';\nexport const VORGANG_QUELLE = 'bookledgerpro';\nconst q = { quelle: 'bookledgerpro' };\nconst c = 'blpb-geteilt';\nconst u = 'https://lausiklauskn-png.github.io/BookLedger-Basic/?x';\nconst n = 'BookLedger Basic';\n", probe);
ok('Regeln sind idempotent (zweimal = einmal)', basicUmschreiben('src/x.js', probe) === probe);
ok('Vertrag mit Workflow PDF bleibt: von=BookLedgerPro (Kopie und Probe)', lies('src/domain/workflowPdf.js').includes("von = 'BookLedgerPro'") && basicUmschreiben('src/x.js', "a('?scan=1&von=BookLedgerPro'); b({ von = 'BookLedgerPro' })") === "a('?scan=1&von=BookLedgerPro'); b({ von = 'BookLedgerPro' })");
ok('Datenbank-Namen auch hinter „_" umgeschrieben (blpr_bookledgerpro → blpr_bookledgerbasic), Pfade auch als Regex', basicUmschreiben('tests/x.mjs', "x === 'blpr_a1_bookledgerpro' && /BookLedgerPro\\/main\\/x/.test(y) && z === '/BookLedgerPro/'") === "x === 'blpr_a1_bookledgerbasic' && /BookLedger-Basic\\/main\\/x/.test(y) && z === '/BookLedger-Basic/'");
ok('Knoten-Zeilen in Proben bleiben Pro (sig.node, spore, endpoint)', basicUmschreiben('tests/x.mjs', "ok('node', sig.node === 'BookLedgerPro');\nok('x', spore.endpoint === 'https://lausiklauskn-png.github.io/BookLedgerPro/');") === "ok('node', sig.node === 'BookLedgerPro');\nok('x', spore.endpoint === 'https://lausiklauskn-png.github.io/BookLedgerPro/');");
ok('außerhalb der Whitelist bleibt alles', basicUmschreiben('docs/x.md', 'BookLedgerPro bookledgerpro blpr-') === 'BookLedgerPro bookledgerpro blpr-');

ok('Native Pro-Teile kommen nicht in die PWA (android/, native/, tools/native/, signing/, capacitor.config.json, package.json, Briefe)',
  ['android/app/build.gradle', 'native/blp-native.js', 'tools/native/prepare-web.mjs', 'tools/signing/cli.mjs', 'signing/android-certificate.json',
   'capacitor.config.json', 'package.json', 'package-lock.json', '.github/workflows/android.yml', 'BRIEF_SITZUNG_X.md'].every(nichtKopieren)
  && ['index.html', 'src/main.js', 'tests/run.mjs', '.github/workflows/ci.yml', 'docs/design/X.md'].every((p) => !nichtKopieren(p)));
ok('…und keine solche Datei steht im Pin', !H.dateien.some((d) => nichtKopieren(d.pfad)), H.dateien.filter((d) => nichtKopieren(d.pfad)).map((d) => d.pfad).join(', '));
// Fassung 2: eigenes Logo (weißes Feld) — Basic-eigen, nicht im Pin, nicht aus Pro überschrieben.
ok('Basic-Logo: alle Symbole Basic-eigen und nicht im Pin', BASIC_LOGO.every((p) => BASIC_EIGEN.has(p) && existsSync(join(WURZEL, p))) && !H.dateien.some((d) => BASIC_LOGO.includes(d.pfad)));
{ const png = readFileSync(join(WURZEL, 'assets/icons/maskable-512.png'));
  ok('Basic-Logo ist das weiße (nicht die grüne Pro-Kachel): maskable-512 als PNG, ≠ Pro-Vorlage', png.slice(1, 4).toString() === 'PNG' && createHash('sha256').update(png).digest('hex') !== 'ac1e64785d37c5f0a8562b3fcfa6e09add1a34f241ddf2e81fae2ea8b19cded0'); }

// Fassung 4 (09.12.2026): Lesekern + „Stapel prüfen“
console.log('— Fassung 4: Trennblatt und Schlüssel von „Stapel prüfen“');
{ const pdf = readFileSync(join(WURZEL, TRENNBLATT_BASIC)).toString('latin1');
  ok('Trennblatt Basic-eigen, nicht im Pin; das Pro-Blatt fehlt', BASIC_EIGEN.has(TRENNBLATT_BASIC) && !H.dateien.some((d) => d.pfad === TRENNBLATT_BASIC || d.pfad === TRENNBLATT_PRO) && !existsSync(join(WURZEL, TRENNBLATT_PRO)) && nichtKopieren(TRENNBLATT_PRO));
  const u16 = (t) => 'FEFF' + [...t].map((c) => c.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')).join('');   // pdf-lib schreibt Info-Texte als UTF-16-Hex
  ok('Trennblatt trägt „BookLedger Basic“ (Erzeuger), nicht „BookLedgerPro“, und den QR-Text FA-TRENNBLATT-1 (nie ändern)', pdf.includes('/Producer <' + u16('BookLedger Basic') + '>') && !pdf.includes(u16('BookLedgerPro').slice(4)) && /Trennblatt – BookLedger Basic/.test(lies('tools/trennblatt-erzeugen.mjs')) && /TRENNBLATT_INHALT = ['"]FA-TRENNBLATT-1['"]/.test(lies('src/vendor/stapelkern/erkennung.js')));
  ok('App und Proben holen das Basic-Blatt', lies('src/ui/stapelPruefen.js').includes("'assets/" + TRENNBLATT_BASIC.slice(7) + "'") && lies('tests/smoke_stapel.mjs').includes(TRENNBLATT_BASIC) && !/trennblatt-bookledgerpro/.test(lies('src/ui/stapelPruefen.js') + lies('tests/run.mjs') + lies('tools/trennblatt-erzeugen.mjs'))); }
{ const neu = lies('assets/lesekern-anschluss.js') + lies('src/ui/stapelPruefen.js');
  ok('neue Schlüssel des Lesekerns und von „Stapel prüfen“ heißen blpb_ (nie blpr_)', /'blpb_seite_putzen_v1'/.test(neu) && /'blpb_texterkennung_v1'/.test(neu) && /'blpb_lesbare_kopie_v1'/.test(neu) && /'blpb_stapel_abgelegt_v1'/.test(neu) && !/blpr_(seite_putzen|texterkennung|lesbare_kopie|stapel)/.test(neu));
  ok('ältere Schlüssel bleiben blpr_ (Einstellungen der Nutzer)', basicUmschreiben('src/x.js', "localStorage.getItem('blpr_thema')") === "localStorage.getItem('blpr_thema')"); }
{ // Seit 0.1.34 heißt der Vorrat nach dem Inhalt (`inhalt` im Pin); ältere Namen mit gleichem Inhalt ziehen um, auch sie nur im Basic-Präfix
  const sw = lies('sw.js'), inhalt = String(JSON.parse(lies('assets/lesekern-herkunft.json')).inhalt || ''), vorher = (/const LESEKERN_VORHER = \[([^\]]*)\]/.exec(sw) || [])[1] ?? null;
  ok('Lesekern-Vorrat im Basic-Präfix, nach dem Inhalt des Pins benannt', /^[0-9a-f]{12}/.test(inhalt) && sw.includes(`const LESEKERN_VORRAT = 'blpb-lesekern-${inhalt.slice(0, 12)}';`));
  ok('ältere Lesekern-Vorräte: nur die von Basic', vorher !== null && !/blpr-/.test(sw.match(/LESEKERN_VORHER = [^;]*/)[0]) && (vorher.match(/'[^']*'/g) || []).every((x) => /^'blpb-lesekern-[0-9a-f]{7,12}'$/.test(x))); }
ok('run.mjs: fehlende App-Dateien (native/, android/, windows/) beenden einen Abschnitt benannt, jeder andere Fehler bleibt rot', lies('tests/run.mjs').split('\n').includes(SECTION_NEU) && !lies('tests/run.mjs').split('\n').includes(SECTION_ALT));
ok('Gradle-Wiederholung der Android-CI (tools/ci/) bleibt draußen', nichtKopieren('tools/ci/gradle-mit-wiederholung.sh') && !existsSync(join(WURZEL, 'tools/ci')));

// Fassung 5 (22.12.2026): Browser-Proben in der CI ohne den Ordner windows/
{ const ci = lies('.github/workflows/ci.yml');
  ok('Zufallsvergleich der KI-Maske braucht keine package.json (die hat nur Pro)', !lies('tests/vergleich_maske.mjs').includes('package.json'));
  ok('CI holt Playwright ohne windows/, jede Regel hat gegriffen', CI_REGELN.every(([alt, neu]) => !ci.includes(alt) && ci.includes(neu)) && !/--prefix windows|windows\/node_modules/.test(ci));
  const fehlt = [...ci.matchAll(/node ((?:tests|tools)\/[\w.-]+\.mjs)/g)].map((m) => m[1]).filter((f) => !existsSync(join(WURZEL, f)));
  ok('jede Datei, die die CI aufruft, ist da', !fehlt.length, fehlt.join(', ')); }

console.log(`\n${gruen} grün · ${rot} ROT`);
process.exit(rot ? 1 : 0);
