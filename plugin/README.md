# Plugin Trurl (wersja robocza 0.1)

Trurl prowadzi projekt ucznia (strona, gra, quiz w przeglądarce) od pomysłu do gotowego efektu.
Uczeń wpisuje same słowa, **bez ukośnika**: `trurl` (start albo „gdzie jesteśmy”), `dalej`, `sprawdz`.
Wygląd (motyw, pasek, panel) i łatwa instalacja to następny etap. Wymaga Claude Code i konta z dostępem do niego.

## Co jest w środku
- `.claude-plugin/plugin.json`: manifest.
- `skills/trurl`, `skills/dalej`, `skills/sprawdz`: właściwa praca Trurla.
- `output-styles/trurl.md`: styl odpowiedzi „Trurl” (włącza się sam, `force-for-plugin`).
- `hooks/start.js`: na starcie sesji czyta `trurl/` ucznia i podaje Claude krótki stan (albo podpowiada słowo `trurl`).
- `hooks/polecenie.js`: gdy cała wiadomość ucznia to `trurl`, `start`, `dalej`, `sprawdz` (z ukośnikiem lub bez, dowolna wielkość liter),
  każe Claude wykonać odpowiedni skill. Powód: samo `/trurl` nie jest poleceniem (pełna nazwa skilla z pluginu to `/trurl:trurl`).

## Próba na żywo (4 kroki)
1. Utwórz pusty folder, np. `mkdir probatrurl`, i wejdź do niego: `cd probatrurl`.
2. Uruchom Claude Code z pluginem, podając pełną ścieżkę do folderu `plugin` z tego repo: `claude --plugin-dir <ścieżka>/plugin`.
3. Wpisz `trurl` (bez ukośnika) i odpowiadaj na pytania.
4. Po pierwszym szkicu wpisz `dalej`, a na końcu `sprawdz`. Zamknij i uruchom ponownie: Trurl powinien wiedzieć, gdzie skończyliście.

Zapas, gdyby słowa nie zadziałały: pełne nazwy `/trurl:trurl`, `/trurl:dalej`, `/trurl:sprawdz`.

## Walidacja i testy hooków
- `claude plugin validate plugin`
- `echo '{"cwd":"<folder>"}' | node plugin/hooks/start.js`
- `echo '{"prompt":"dalej"}' | node plugin/hooks/polecenie.js`
