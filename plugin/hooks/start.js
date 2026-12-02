// Hook SessionStart: gdy w folderze ucznia jest trurl/plan.md, wstrzykuje krótki stan; gdy nie ma, podpowiada /trurl.
// Wejście: JSON na stdin (pole cwd). Wyjście: JSON z additionalContext. Bez zależności.
const fs = require('fs');
const path = require('path');

function czytaj(p) {
  try { return fs.readFileSync(p, 'utf8'); } catch (e) { return null; }
}

function pierwszaLinia(tekst, wzor) {
  const m = tekst.match(wzor);
  return m ? m[1].trim() : null;
}

function kontekst(kat) {
  const plan = czytaj(path.join(kat, 'trurl', 'plan.md'));
  if (plan === null) {
    return 'Trurl: w tym folderze nie ma jeszcze projektu (brak trurl/plan.md). ' +
      'Przywitaj się krótko i powiedz uczniowi, że żeby zacząć, wystarczy wpisać słowo trurl (bez ukośnika).';
  }
  let etap = 'Pomysł', pomoc = 0;
  try {
    const s = JSON.parse(czytaj(path.join(kat, 'trurl', 'stan.json')) || '{}');
    if (s.etap) etap = s.etap;
    if (typeof s.pomoc === 'number') pomoc = s.pomoc;
  } catch (e) { /* uszkodzony plik: zostają wartości domyślne */ }
  const cel = pierwszaLinia(plan, /^#*\s*Cel[:\s]*\n+(.+)$/im) || pierwszaLinia(plan, /^Cel:\s*(.+)$/im) || '(cel nie zapisany)';
  const celBezKropki = cel.replace(/[.\s]+$/, '');
  const zadania = czytaj(path.join(kat, 'trurl', 'zadania.md')) || '';
  const nast = pierwszaLinia(zadania, /^\s*[-*]\s*\[ \]\s*(.+)$/m) || 'brak zadań do zrobienia';
  return 'Trurl: projekt ucznia już istnieje. Cel: ' + celBezKropki + '. Etap: ' + etap + '. Następne zadanie: ' + nast +
    '. Licznik pomocy: ' + pomoc + '. Pliki: trurl/plan.md, trurl/zadania.md, trurl/decyzje.md, trurl/stan.json. ' +
    'Przywitaj się krótko i powiedz, że wystarczy wpisać słowo: dalej (kolejne zadanie), sprawdz (sprawdzenie kryteriów) albo trurl (gdzie jesteśmy). Bez ukośnika.';
}

let wej = '';
process.stdin.on('data', d => (wej += d));
process.stdin.on('end', () => {
  let dane = {};
  try { dane = JSON.parse(wej); } catch (e) { /* brak wejścia */ }
  const kat = dane.cwd || process.cwd();
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: kontekst(kat) }
  }) + '\n');
});
