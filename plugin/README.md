# Plugin Trurl (wersja 0.2)

Trurl prowadzi projekt ucznia (strona, gra, quiz w przeglądarce) od pomysłu do gotowego efektu.
Uczeń wpisuje same słowa, **bez ukośnika**: `trurl`, `dalej`, `sprawdz`, `mapa`, `motyw`.

Instalacja dla ucznia: [README w głównym folderze](../README.md). Skrót:

    /plugin install trurl --marketplace Tom-Wasko/trurl

Wymaga Claude Code 2.1.287 lub nowszego (mody) i konta z dostępem do niego. **Nie wymaga Node.js.**

## Co jest w środku
- `.claude-plugin/plugin.json`: manifest; lista marketplace jest w `../.claude-plugin/marketplace.json`.
- `skills/trurl`, `skills/dalej`, `skills/sprawdz`: właściwa praca Trurla.
- `output-styles/trurl.md`: styl odpowiedzi „Trurl” (włącza się sam, `force-for-plugin`).
- `hooks/register.tsx`: mod, działa w środku Claude Code:
  - słowa bez ukośnika (`trurl`, `start`, `dalej`, `sprawdz` uruchamiają skill; `mapa` otwiera panel; `motyw` otwiera `/theme`),
  - przy pierwszej wiadomości i przy słowach-poleceniach podaje Claude stan projektu z folderu `trurl/`,
  - pasek na dole: etap, zadania X/Y, cel,
  - panel „Mapa projektu” (też `/mapa`): 5 etapów, zadania, „kiedy gotowe”; sprawdza pliki co 1,5 s.
- `hooks/stan.mjs`: czytanie plików ucznia, teksty i kolory (czyste funkcje); `stan.d.mts`, `types/index.d.ts`: typy.
- `themes/`: motywy „Trurl lawenda jasna” i „Trurl lawenda ciemna”.

## Próba na żywo bez instalacji
1. Utwórz pusty folder i wejdź do niego.
2. `claude --plugin-dir <pełna ścieżka>/plugin`
3. Wpisz `trurl` i odpowiadaj na pytania; potem `mapa`, `motyw`, `dalej`, `sprawdz`.

Zapas, gdyby słowa nie zadziałały: pełne nazwy `/trurl:trurl`, `/trurl:dalej`, `/trurl:sprawdz`.

## Testy
| Polecenie (z głównego folderu repo) | Co sprawdza |
| --- | --- |
| `claude plugin validate plugin` i `claude plugin validate .` | plugin i marketplace |
| `claude plugin test plugin` | mod: panel, pasek, słowa (`testy/mod.test.tsx` w pluginie) |
| `node testy/pasek.mjs` | linia paska w trzech etapach (Node potrzebny tylko tu) |
| `python -X utf8 testy/symulacja.py` | 10 tur rozmowy z uczniem, kilka minut |
