// Hook UserPromptSubmit: uczeń wpisuje same słowa (trurl, dalej, sprawdz), bez ukośnika i nazwy pluginu.
// Gdy cała wiadomość to takie słowo (też z ukośnikiem, bez względu na wielkość liter), wstrzykuje polecenie wykonania skilla.
// Wejście: JSON na stdin (pole prompt). Wyjście: JSON z additionalContext albo nic. Bez zależności.
const POLECENIA = { trurl: 'trurl', start: 'trurl', dalej: 'dalej', sprawdz: 'sprawdz', 'sprawdź': 'sprawdz' };

function rozpoznaj(prompt) {
  const slowo = String(prompt || '').trim().replace(/^\/+/, '').replace(/[.!\s]+$/, '').toLowerCase();
  return POLECENIA[slowo] || null;
}

let wej = '';
process.stdin.on('data', d => (wej += d));
process.stdin.on('end', () => {
  let dane = {};
  try { dane = JSON.parse(wej); } catch (e) { /* brak wejścia */ }
  const skill = rozpoznaj(dane.prompt);
  if (!skill) return; // zwykła wiadomość: nic nie robimy
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'UserPromptSubmit',
      additionalContext: 'Uczeń wywołał polecenie ' + skill + ': wykonaj skill trurl:' + skill + ' teraz (użyj narzędzia Skill), ' +
        'bez pytania, czy uczeń tego chce. Wiadomość ucznia to tylko to jedno słowo.'
    }
  }) + '\n');
});
