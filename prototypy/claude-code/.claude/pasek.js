// Pasek stanu Trurla: pokazuje etap drogi w lawendzie i kremie.
// Claude Code podaje dane sesji jako JSON na stdin; etap czytamy z .trurl/etap.txt.
const fs = require('fs');
const ETAPY = ['Poznaję AI', 'Cel i podział pracy', 'Opis', 'Ocena', 'Odpowiedzialność'];
const LAW = '\x1b[38;5;183m', KREM = '\x1b[38;5;230m', SZARY = '\x1b[38;5;245m', R = '\x1b[0m';
let wej = '';
process.stdin.on('data', d => (wej += d));
process.stdin.on('end', () => {
  let dane = {};
  try { dane = JSON.parse(wej); } catch (e) {}
  const kat = (dane.workspace && dane.workspace.project_dir) || process.cwd();
  let n = 1;
  try { n = parseInt(fs.readFileSync(kat + '/.trurl/etap.txt', 'utf8'), 10) || 1; } catch (e) {}
  n = Math.min(Math.max(n, 1), ETAPY.length);
  const kropki = ETAPY.map((_, i) => (i < n ? LAW + '●' : SZARY + '○') + R).join(' ');
  console.log(`${LAW}Trurl${R} ${kropki} ${KREM}Etap ${n}/${ETAPY.length}: ${ETAPY[n - 1]}${R}`);
});
