// Prototyp aplikacji Trurl: lokalna strona z czatem i paskiem etapów.
// Bez zależności (tylko Node.js 18+). Domyślnie odpowiedzi „na niby".
// Tryb prawdziwy (niesprawdzony): TRURL_PRAWDZIWY=1 oraz zainstalowany @anthropic-ai/claude-agent-sdk i ANTHROPIC_API_KEY.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ETAPY = ['Poznaję AI', 'Cel i podział pracy', 'Opis', 'Ocena', 'Odpowiedzialność'];
const NANIBY = [
  'Cześć! Jestem Trurl. Zacznijmy od celu: co chcesz zrobić w swoim projekcie?',
  'Dobrze. A dla kogo to jest? Pomyśl o jednej konkretnej osobie.',
  'Świetnie. Po czym poznasz, że projekt jest gotowy? Napisz jedno zdanie.\nNastępny krok: zapisz cel w 2–3 zdaniach.',
];
let etap = 1, licznik = 0;

async function odpowiedz(tekst) {
  if (process.env.TRURL_PRAWDZIWY === '1') {
    const { query } = await import('@anthropic-ai/claude-agent-sdk');
    let wynik = '';
    for await (const m of query({ prompt: tekst, options: { allowedTools: [] } })) {
      if (m.type === 'result' && m.result) wynik = m.result;
    }
    return wynik || '(brak odpowiedzi)';
  }
  return NANIBY[licznik++ % NANIBY.length];
}

http.createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/api/czat') {
    let ciało = '';
    req.on('data', d => (ciało += d));
    req.on('end', async () => {
      try {
        const { tekst } = JSON.parse(ciało);
        const o = await odpowiedz(String(tekst || ''));
        if (licznik % 3 === 0 && licznik > 0 && etap < ETAPY.length) etap++;
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ odpowiedz: o, etap, etapy: ETAPY }));
      } catch (e) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ blad: String(e.message || e) }));
      }
    });
    return;
  }
  if (req.url === '/api/stan') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ etap, etapy: ETAPY }));
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(fs.readFileSync(path.join(__dirname, 'publiczne', 'index.html')));
}).listen(PORT, () => console.log('Trurl działa: http://localhost:' + PORT));
