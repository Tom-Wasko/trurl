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
**Stan:** gotowe w tym, co da się sprawdzić bez interaktywnej sesji i bez sieci. Przed 07.12 potrzebne: scalenie i push do `main`
(bez tego `Tom-Wasko/trurl` nie jest jeszcze marketplace), próba na żywo (niżej) i najlepiej instalacja z README na czystym Windows.

**Zmienione pliki:**
- Nowe: `plugin/hooks/register.tsx` (mod: słowa, stan dla Claude, pasek, panel), `plugin/hooks/stan.mjs`, `stan.d.mts`,
  `plugin/types/index.d.ts`, `plugin/themes/lawenda-jasna.json`, `lawenda-ciemna.json`, `plugin/testy/mod.test.tsx`,
  `testy/pasek.mjs`, `.claude-plugin/marketplace.json`.
- Zmienione: `plugin/hooks/hooks.json`, `plugin/.claude-plugin/plugin.json` (0.2.0), `README.md`, `plugin/README.md`.
- Usunięte: `plugin/hooks/start.js`, `polecenie.js` (zastąpione modem).

**Dowód:**
- `node testy/pasek.mjs` →
  `Trurl ●●○○○ Plan (2/5) · zadania 0/3 · Strona z poradnikami dla młodych`
  `Trurl ●●●○○ Budowa (3/5) · zadania 2/3 · …` / `Trurl ●●●●● Gotowe (5/5) · zadania 3/3 · …` / `OK: pasek w trzech etapach i słowa`
- `claude plugin test plugin` → `7 pass, 0 fail`
- `claude plugin validate plugin` → `✔ Validation passed`; `claude plugin validate .` (marketplace) → `✔ Validation passed`
- `python -X utf8 testy/symulacja.py` → `7/7 sprawdzeń`, `kod 0` (przebieg przed ostatnią poprawką, która zmienia tylko
  komunikat mapy w wąskim oknie; po niej powtórzone testy moda, pasek i walidacja).
- Instalacja w osobnym `CLAUDE_CONFIG_DIR` w worktree (ustawienia szefa nietknięte), marketplace ze ścieżki lokalnej:
  `claude plugin marketplace add <worktree>` → `Successfully added marketplace: trurl`;
  `claude plugin install trurl@trurl` → `Successfully installed plugin: trurl@trurl`;
  `claude plugin details` → `trurl 0.2.0`, skille `dalej, sprawdz, trurl`;
  `claude -p "/mapa"` → `Mapa projektu / Nie ma tu jeszcze projektu. / Wpisz słowo trurl, żeby zacząć.`;
  `claude -p "mapa"` w folderze z plikami `trurl/` → mod przechwycił słowo i odczytał pliki (bez logowania i bez modelu).

**Niesprawdzone (nie da się bez interaktywnej sesji / sieci):** rysowanie paska i panelu na ekranie; czy `motyw` otwiera listę `/theme`;
czy kolory paska i mapy przechodzą na jasne po wybraniu motywu pluginu (kod zgaduje z nazwy motywu, domyślnie ciemne);
instalacja z GitHuba; kroki README z instalacją Claude Code, Git (`winget`), logowaniem i zmianą tła okna; macOS.
Nazwy ekranów logowania i zaufania do folderu w README są opisowe (dokumentacja nie podaje wszystkich).

**Decyzje, które podjąłem:**
- **Node niepotrzebny:** oba hooki w Node przeniesione do modu, który działa w procesie Claude Code. Natywna instalacja nie daje Node.
  Koszt: wymagane Claude Code 2.1.287+ (README każe sprawdzić wersję i ewentualnie `claude update`).
- **Pasek** rysuje mod (`StatusLine`), bez wpisów do jakichkolwiek ustawień.
- **Motyw:** dwa motywy w pluginie. Mod nie może sam ich ustawić (próba: `config.set` przyjmuje tylko motywy wbudowane),
  więc słowo `motyw` otwiera `/theme`, a uczeń wybiera. Słów `jasny`/`ciemny` nie dodałem (mogłyby łapać odpowiedzi ucznia).
  Tła terminala Claude Code nie zmienia: README mówi, jak ustawić jasne w Windows.
- **Panel** otwiera się sam, gdy jest projekt (bez prośby mieści się dopiero w szerokim oknie) i słowem `mapa`; w wąskim `/mapa` daje mapę tekstem.
- **Git:** dodanie marketplace z GitHuba wymaga Git, którego instalacja Claude Code nie zapewnia. README ma krok z Git i drogę zapasową przez ZIP.

**Do dopisania przez Klapka w `skills/trurl/SKILL.md`** (opcjonalnie, jedno zdanie): „Słowa `mapa` (mapa projektu) i `motyw` (kolory)
obsługuje sam plugin; gdy przydadzą się uczniowi, podpowiedz je.” Pasek i mapa czytają `plan.md`, `zadania.md`, `stan.json`
w obecnym formacie i obecne nazwy etapów: przy zmianie formatu trzeba zmienić też `hooks/stan.mjs`.

**Przepis próby dla szefa** (po scaleniu; `<repo>` = folder z repo):
1. Nowy pusty folder, szerokie okno (cały ekran): `claude --plugin-dir <repo>/plugin`.
2. Na dole powinna być linia `Trurl · żeby zacząć, wpisz: trurl`.
3. Wpisz `trurl`, przejdź pytania do zapisania planu: pasek pokazuje etap i zadania, po prawej otwiera się mapa.
4. Wpisz `mapa` (otwiera panel; zamknięcie Esc). Zwęź okno i wpisz `mapa`, potem `/mapa`: mapa tekstem.
5. Wpisz `motyw`, wybierz **Trurl lawenda ciemna**: sprawdź kolory napisów, paska i mapy.
6. Ustaw jasne tło okna (README, „Wygląd”), wpisz `motyw`, wybierz **Trurl lawenda jasna**: pasek i mapa powinny być kremowe.
7. Wpisz `dalej`, odhacz zadanie: pasek i mapa zmieniają się w kilka sekund.
8. Przywróć swój motyw przez `/theme` i swoje tło okna (wybór motywu zapisuje się w Twoich ustawieniach).

**Pytania do szefa:**
- Czy szkolne konto Claude koleżanki na pewno ma Claude Code? Dokumentacja wymienia Pro, Max, Team, Enterprise i Console,
  plan darmowy nie wystarcza, o kontach edukacyjnych nie pisze. Warto, żeby przed 07.12 sprawdziła logowanie.

**Propozycje (poza zakresem):** próba instalacji na czystym Windows przed 07.12; plik LICENSE i ikona pluginu (walidator zgłasza
brak tylko pod kątem katalogu pluginów); sprawdzenie wyglądu w aplikacji desktopowej.

**Sprzątanie i błędy narzędzi:** usunięcie `_robocze/wyglad/` zostało odrzucone przez uprawnienia, folder został (poza gitem;
osobna konfiguracja do próby instalacji i logi), zniknie razem z worktree. Zapis postępu do dziennika po commitach zwracał `not found`.

**Źródła:** https://code.claude.com/docs/en/setup , /quickstart , /troubleshoot-install , /authentication , /plugin-marketplaces ,
/discover-plugins , /plugins-reference , /plugins/components , /plugins/mods/overview , /terminal-config ;
https://git-scm.com/install/windows ;
https://docs.github.com/en/repositories/working-with-files/using-files/downloading-source-code-archives

**Commity** (gałąź `worktree-podroz-02-wyglad`): `c88d87a` Z10 mod, motywy, marketplace; `77353d4` Z8 README;
`b1e4b44` Z10 mapa w wąskim oknie; oraz commit z tym raportem.
