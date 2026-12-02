# Wątek: wyglad (podróż 02)
<!-- Brief pisze Klapek. Wyko czyta tylko ten plik: wszystko, co ustalone, musi być tutaj. -->

## Brief
- **Cel:** Trurl na alfę 07.12 ma pełny wygląd (pasek z etapem, panel z mapą projektu, motyw lawenda/krem jasny i ciemny)
  i instaluje się od zera na obcym komputerze z Windows. Koleżanka szefa (licealistka, konto Claude ze szkoły) na początku
  spotkania 07.12 sama przejdzie instalację z README na swoim komputerze, potem robi z Trurlem swoją stronę. Instrukcja musi
  być odporna na błędy: jeśli się zatnie, alfa przepada.
- **Ustalone (nie sprawdzaj ponownie):**
  - Trurl to plugin Claude Code w `plugin/` (manifest `plugin/.claude-plugin/plugin.json`, nazwa `trurl`). Skille `trurl`,
    `dalej`, `sprawdz`; styl `output-styles/trurl.md` (force-for-plugin); hooki `hooks/start.js` (SessionStart, stan projektu)
    i `hooks/polecenie.js` (UserPromptSubmit: same słowa `trurl`/`dalej`/`sprawdz` bez ukośnika uruchamiają skill). Opis: `plugin/README.md`.
  - Pliki ucznia w jego folderze: `trurl/plan.md` (cel, kryteria z `- [ ]`/`- [x]`), `trurl/zadania.md` (zadania z `- [ ]`/`- [x]`),
    `trurl/decyzje.md`, `trurl/stan.json` (`{"etap": "...", "pomoc": n}`), strona ucznia `index.html` w głównym folderze.
    Etapy (zwykłe nazwy, decyzja szefa): Pomysł → Plan → Budowa → Sprawdzenie → Gotowe. Format plików sprawdź w `plugin/skills/trurl/SKILL.md`.
  - Prototyp z podróży 01 jako baza: `prototypy/claude-code/.claude/pasek.js` (pasek, 256 kolorów ANSI, sprawdzony skryptem)
    i `prototypy/claude-code/mod-trurl/` (mod z panelem etapów, niesprawdzony w działaniu). Wiedza o możliwościach:
    `dokumentacja/wiedza/interfejs.md` (mody wymagają Claude Code 2.1.287+, motyw modu w terminalu może działać tylko jako akcenty).
  - Test automatyczny rdzenia: `python -X utf8 testy/symulacja.py` (10 tur `claude -p --plugin-dir plugin`, ostatnio 7/7). Trwa kilka minut.
  - Repo `Tom-Wasko/trurl` jest publiczne na GitHubie.
- **Decyzje szefa** (`dokumentacja/Decyzje.md`): na 07.12 cały wygląd: pasek z etapem, panel z mapą projektu, motyw lawenda/krem,
  ciemny motyw. Kolory delikatne (lekka lawenda i krem). Instalacja w kilku krokach: marketplace w repo i instrukcja.
  Teksty proste, bez żargonu; obsługa instynktowna („jak Apple, po prostu działa”). Uczeń nic nie umie technicznie.
- **Do zrobienia:**
  1. **Pasek** (statusline): etap, postęp zadań X/Y, krótki cel; czyta pliki ucznia. Sprawdź w dokumentacji, czy plugin może
     dostarczyć pasek sam; jeśli nie, wybierz najprostszą drogę dla ucznia (np. pasek jako element modu, albo skill/hook, który
     za zgodą ucznia wpisuje `statusLine` do ustawień projektu w jego folderze). Nie zmieniaj `~/.claude` szefa.
  2. **Panel z mapą projektu** (mod): 5 etapów z zaznaczonym bieżącym, lista zadań z odhaczeniem, kryteria „kiedy gotowe”;
     odświeża się, gdy pliki `trurl/` się zmieniają. Otwiera się sam albo jednym słowem (np. `mapa`, bez ukośnika;
     dopisz słowo w `hooks/polecenie.js`, jeśli tak trzeba).
  3. **Motyw** lawenda/krem, jasny i ciemny; przełączanie prostym słowem albo ustawieniem, opisane w README.
  4. **Marketplace w repo:** `.claude-plugin/marketplace.json` w głównym folderze repo, instalacja
     `/plugin marketplace add Tom-Wasko/trurl` + `/plugin install trurl@...` (sprawdź dokładną składnię w dokumentacji).
     Po instalacji uczeń w nowym folderze pisze `claude`, potem `trurl`.
  5. **Zależność od Node.js:** hooki są w JS uruchamianym przez `node`; instalacja natywna Claude Code nie daje Node. Ustal
     z dokumentacji, czy u ucznia bez Node hooki zadziałają. Preferowane: Trurl nie wymaga niczego poza Claude Code
     (np. logika w module modu, który działa w procesie Claude Code, albo inna droga z dokumentacji). Jeśli się nie da,
     README prowadzi przez instalację Node krok po kroku. Decyzję i powód wpisz w raporcie.
  6. **README.md w głównym folderze repo** (Z8): sekcja „Instalacja od zera (Windows)”: instalacja Claude Code (PowerShell,
     oficjalna komenda), logowanie kontem Claude (szkolnym; zaznacz, że plan darmowy nie wystarcza, inne drogi krótko),
     instalacja Trurla, pierwszy start w nowym folderze. Każdy krok: co wpisać, co powinno się pokazać, co zrobić, gdy się nie pokazało.
     Krótko też macOS. Bez żargonu. `plugin/README.md` zaktualizuj (co jest w środku, testy).
- **Źródła:** dokumentację Claude Code (mody, statusline, plugin marketplace, hooki) czytaj przez agenta `web-fetch`
  (np. https://code.claude.com/docs/en/plugins , .../plugin-marketplaces , .../statusline , .../plugins/mods/overview ,
  .../plugins/mods/create , .../plugins/mods/interface , .../hooks). W raporcie odnośniki do tego, na czym się oparłeś.
- **Pliki do zmiany / utworzenia:** nowe pliki w `plugin/` (mod, pasek, motyw), `plugin/hooks/hooks.json` i `polecenie.js`
  (tylko nowe słowa), `plugin/.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `README.md`, `plugin/README.md`, `testy/`.
- **Nie ruszaj:** `plugin/skills/*/SKILL.md` i `plugin/output-styles/trurl.md` (równolegle zmienia je Klapek: ton i pytania).
  Jeśli skill musi o czymś wiedzieć (np. pasek/panel), opisz w raporcie, co dopisać; Klapek dopisze. `dokumentacja/` (poza raportem tutaj),
  `prototypy/` (zostaje jako archiwum), `CLAUDE.md`.
- **Gotowe, gdy:**
  - `claude plugin validate plugin` (i marketplace, jeśli jest walidacja) bez błędów;
  - pasek: skrypt uruchomiony na folderze testowym z plikami `trurl/` w trzech etapach zwraca linię z etapem i X/Y (wynik w raporcie);
  - panel i motyw: kod według dokumentacji + to, co da się sprawdzić bez interaktywnej sesji (składnia, test modułu, jeśli jest sposób);
    w raporcie dokładny przepis próby dla szefa (5–8 kroków, jasny i ciemny motyw);
  - `python -X utf8 testy/symulacja.py` → 7/7 po zmianach (rdzeń nie zepsuty);
  - README: instalacja od zera, sprawdzona tyle, ile się da (np. `claude plugin marketplace add` na ścieżce lokalnej w folderze tymczasowym,
    bez zmiany globalnych ustawień szefa: jeśli to wymaga globalnej zmiany, nie rób, opisz w raporcie).
- **Zrzuty ekranu:** nie.
- **Repo publiczne:** bez danych osobowych, bez e-maili, bez nazwy projektu koleżanki. Commity: `git -c user.name=Tom-Wasko commit`,
  bez dopisków o AI. Bez push.
- **Dokumenty do poprawienia:** `README.md`, `plugin/README.md`.
- **Klapek:** klapek-trurl

## Raport
<!-- Pisze wyko na końcu. -->
**Stan:** gotowe | częściowo | zablokowane
**Zmienione pliki:**
**Dowód:** `<komenda>` → `<ostatnie linie wyniku>`
**Decyzje, które podjąłem:**
**Pytania do szefa:**
**Propozycje (poza zakresem):**
**Commity:**
