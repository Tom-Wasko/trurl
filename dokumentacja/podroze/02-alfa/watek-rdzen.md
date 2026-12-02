# Wątek: rdzen (podróż 02)
<!-- Brief pisze Klapek. Wyko czyta tylko ten plik: wszystko, co ustalone, musi być tutaj. -->

## Brief
- **Cel:** pierwsza działająca wersja Trurla jako plugin do Claude Code: rozmowa startowa z planem (`/trurl`) i praca
  nad zadaniami (`/dalej`, `/sprawdz`). Zadanie Z9. Wygląd (motyw, pasek, panel z mapą) i instalacja to następny wątek (Z10), nie teraz.

- **Czym jest Trurl (decyzje szefa, `dokumentacja/Decyzje.md`, `dokumentacja/wiedza/zarys.md`):**
  - Narzędzie, które prowadzi **cały projekt ucznia** (pomysł → plan → AI wykonuje kawałki → uczeń sprawdza i decyduje → gotowe).
    Nauka pracy z AI dzieje się przy okazji; to nie kurs i nie lekcje.
  - Użytkownik: uczeń liceum, zna ChatGPT, nigdy nie robił z AI projektu; używa sam, w domu; ma być „idiotoodporny”.
  - Alfa: projekty w przeglądarce (strona, gra, quiz). Pierwszy prawdziwy test 07.12: koleżanka szefa robi swoją stronę
    (poradniki dla młodych). Zakres strony wybiera ona w rozmowie z Trurlem. Strona zostaje na komputerze (bez publikacji).
  - **Sposób pracy, który Trurl przenosi na ucznia:** plan z kryteriami sukcesu („kiedy gotowe”, krótko); pytania
    z opcjami i rekomendacją (narzędzie AskUserQuestion), uczeń decyduje „co i po co”, AI sama robi „jak”; lista zadań
    i zapisane decyzje w plikach; dowód zamiast „działa” (AI pokazuje efekt, uczeń sprawdza). Uczeń ma się nauczyć
    tak pracować z AI także bez Trurla, więc Trurl krótko mówi, *dlaczego* tak robi (jedno zdanie, bez wykładu).
  - Pierwsze ~10 minut: od razu własny pomysł; Trurl pyta „co chcesz zrobić?” i pytaniami prowadzi do celu;
    pierwszy widoczny efekt (szkic strony w przeglądarce) po ok. 10 minutach.
  - Ton: konstruktor-mentor z „Cyberiady” Lema: lekko żartobliwy, bez przesady; na „Ty”, krótko, ciepło, prosto, bez żargonu.
  - Samodzielność: na początku mocno („najpierw spróbuj sam” przy celu, kryteriach i sprawdzaniu), słabnie, gdy uczeń
    sobie radzi; po 2 nieudanych próbach Trurl zawsze pomaga. Licznik w `trurl/stan.json`.
  - Granice: nie robi całości za ucznia (decyzje i ocena zostają u ucznia); nie wymaga wiedzy technicznej; gdy potrzebuje
    zgody (np. uprawnienie w Claude Code), prosi i tłumaczy prosto, jak ją dać; nie zbiera danych ucznia.
  - Mapa projektu (etapy projektu, nie lekcji), na razie robocze: Pomysł → Plan → Budowa → Sprawdzenie → Gotowe.
    Etap trzymaj w `trurl/stan.json`; nazwy zmienimy w Z10.

- **Ustalone przez Klapka (jak):**
  - Kod w folderze `plugin/` w repo (nazwa pluginu `trurl`): `.claude-plugin/plugin.json`, skille `trurl`, `dalej`,
    `sprawdz` (`plugin/skills/<nazwa>/SKILL.md`), hook SessionStart (Node.js, bez zależności): gdy w folderze jest
    `trurl/plan.md`, wstrzykuje krótki stan (cel, etap, następne zadanie); gdy nie ma, podpowiada `/trurl`.
    Styl odpowiedzi „Trurl”: jeśli plugin może go dostarczyć (sprawdź w dokumentacji), dostarcz; jeśli nie, ton
    i zasady idą przez skille i kontekst z hooka. Nie zmieniaj globalnych ustawień `~/.claude`.
  - Pliki u ucznia: `trurl/plan.md` (cel w jednym zdaniu, kryteria jako lista do odhaczenia), `trurl/zadania.md`
    (zrobione / do zrobienia, małe zadania po 10–20 min), `trurl/decyzje.md` (data, decyzja ucznia, krótko),
    `trurl/stan.json` (etap, licznik pomocy). Pliki proste, po polsku, czytelne dla ucznia. Strona ucznia w głównym folderze.
  - `/trurl`: bez planu → rozmowa startowa (powitanie 2–3 zdania, pytania okienkiem, cel, kryteria, zadania, zapis plików,
    szkic strony i otwarcie w przeglądarce, na Windows `start index.html`). Z planem → „gdzie jesteśmy i co dalej”.
  - `/dalej`: następne zadanie → decyzje „co” okienkiem → AI robi → otwiera podgląd i mówi, co sprawdzić →
    uczeń ocenia okienkiem (dobrze / popraw … / zmieniam zdanie) → decyzja do pliku, odhaczenie, aktualizacja etapu.
  - `/sprawdz`: kryteria po kolei z dowodem, ocena ucznia; komplet → etap „Gotowe” i krótkie podsumowanie, czego się nauczył.
  - Baza do przeniesienia: Twój prototyp `prototypy/claude-code/` (styl `trurl.md`, skille `cel`, `sprawdz`, `mod-trurl`).
    Prototyp zostaw jako archiwum (nie usuwaj). Panel/mod i pasek: nie teraz (Z10).
  - Identyfikatory w kodzie po polsku, bez ogonków. Teksty dla ucznia po polsku z ogonkami.

- **Pliki do zmiany / utworzenia:** `plugin/**`, krótki `plugin/README.md` (jak uruchomić na próbę), raport niżej.
  **Nie ruszaj:** `dokumentacja/` (poza raportem w tym pliku), `prototypy/` (tylko czytaj), `README.md`, `CLAUDE.md`.

- **Zasady repo:** repo publiczne: bez danych osobowych, sekretów, nazw cudzych projektów (nie wpisuj nazwy projektu
  koleżanki), zrzutów ekranu. Commity tylko `git -c user.name=Tom-Wasko commit`, bez dopisków o AI. Bez push.
- **Start:** najpierw scal `main` do swojej gałęzi (`git merge main`), żeby mieć ten plik i aktualne `Decyzje.md`.
- **Źródła:** do dokumentacji Claude Code (pluginy, skills, hooks, output styles, plugin validate) możesz używać agenta
  `web-fetch` (to zwykłe czytanie stron). Fakty z odnośnikiem w raporcie. Innych agentów nie uruchamiaj.

- **Gotowe, gdy:**
  - walidacja pluginu bez błędów (`claude plugin validate plugin` albo odpowiednik z dokumentacji) → wynik w raporcie;
  - hook sprawdzony skryptem w folderze testowym z plikami Trurla i bez nich (`echo '{...}' | node plugin/hooks/...`) → oba wyniki;
  - `claude -p --plugin-dir plugin` w folderze testowym (poza repo, np. w `_robocze/test-rdzen/`, nie commituj) potwierdza,
    że skille `trurl`, `dalej`, `sprawdz` są widoczne → wynik;
  - `plugin/README.md`: 3–5 kroków próby na żywo dla szefa (pusty folder, `claude --plugin-dir <ścieżka>`, `/trurl`).
  - Czego nie da się sprawdzić bez człowieka (okienka, przeglądarka), wypisz jako listę do próby szefa.
- **Zrzuty ekranu:** nie.
- **Klapek:** klapek-trurl. Pisz do niego tylko: koniec wątku, pytanie „co i po co”, blokada.

## Raport
**Stan:** gotowe (część wymagająca człowieka: do próby szefa, lista niżej)
**Zmienione pliki:** `plugin/.claude-plugin/plugin.json`, `plugin/skills/{trurl,dalej,sprawdz}/SKILL.md`, `plugin/output-styles/trurl.md`,
`plugin/hooks/{hooks.json,start.js}`, `plugin/README.md`, ten raport. `prototypy/` nietknięte.
**Dowód:**
- `claude plugin validate plugin` → `✔ Validation passed` (tylko rada o wpisie instalacji z marketplace, to Z10).
- Hook, pusty folder: `echo '{"cwd":"_robocze/test-rdzen/pusty"}' | node plugin/hooks/start.js` → `...additionalContext":"Trurl: w tym folderze nie ma jeszcze projektu (brak trurl/plan.md). Przywitaj się krótko i powiedz uczniowi, że żeby zacząć, wystarczy wpisać /trurl."`
- Hook, folder z planem: `... z-planem` → `"Trurl: projekt ucznia już istnieje. Cel: Strona z poradnikami dla młodych. Etap: Budowa. Następne zadanie: Strona główna. Licznik pomocy: 1. Pliki: ..."`
- `claude -p --plugin-dir ../../../plugin "..."` w folderze testowym poza gitem → widoczne skille `trurl:trurl`, `trurl:dalej`, `trurl:sprawdz`; styl „Trurl” aktywny sam (force-for-plugin);
  hook wstrzyknął kontekst „brak trurl/plan.md”, a Claude przywitał się i podpowiedział `/trurl`.
**Decyzje, które podjąłem:**
- Styl odpowiedzi dostarczony przez plugin (`output-styles/`, `force-for-plugin: true`, https://code.claude.com/docs/en/output-styles); zadziałało w próbie `-p`.
- Hook w formie `command: node` + `args` z `${CLAUDE_PLUGIN_ROOT}` (https://code.claude.com/docs/en/hooks), matcher `startup|resume|clear`; kontekst przez `hookSpecificOutput.additionalContext`.
- Wspólne zasady (ton, okienka, „najpierw spróbuj sam”, licznik `pomoc`) powtórzone w każdym skillu i w stylu, bo skille nie dzielą plików, a `CLAUDE.md` pluginu nie jest ładowany (https://code.claude.com/docs/en/plugins-reference).
- Etapy w `stan.json` jako teksty: Pomysł, Plan, Budowa, Sprawdzenie, Gotowe; `pomoc` to licznik liczbowy (nazwy pól po polsku, bez ogonków).
**Ustalenie ważne dla szefa:** skille z pluginu mają pełne nazwy `/trurl:trurl`, `/trurl:dalej`, `/trurl:sprawdz` (dokumentacja: `/plugin:skill`,
https://code.claude.com/docs/en/plugins). Czy samo `/trurl`, `/dalej`, `/sprawdz` też działa, **niesprawdzone** (nie da się z `-p`); w README jest uwaga. Jeśli nie działa, uczeń musi pisać dłuższą nazwę (do rozwiązania w Z10, np. krótkie aliasy w `commands/`).
**Lista do próby szefa (wymaga człowieka):**
1. Czy `/trurl` bez prefiksu się podpowiada i uruchamia.
2. Okienka (AskUserQuestion) w rozmowie startowej: czy pytania wyglądają dobrze, czy są 2–4 opcje z rekomendacją.
3. Otwieranie szkicu w przeglądarce (`start "" index.html` na Windows) i prośba o zgodę na uruchomienie polecenia.
4. Czy Trurl naprawdę zapisuje `trurl/plan.md`, `zadania.md`, `decyzje.md`, `stan.json` i czy po ponownym uruchomieniu hook podaje stan.
5. `/dalej` i `/sprawdz` na żywo (odhaczanie, zmiana etapu, podsumowanie na końcu); ton i czas pierwszych ~10 minut.
**Pytania do szefa:** brak.
**Propozycje (poza zakresem):** aliasy poleceń bez prefiksu; sprawdzenie, czy AskUserQuestion działa bez wpisu w `allowed-tools` (w dokumentacji niepotwierdzone);
test na Windows PowerShell i na Macu polecenia otwierania strony; zwiększenie licznika `pomoc` jest wykonywane przez Claude, więc warto je przejrzeć w próbie.
**Commity:** patrz `git log` gałęzi `worktree-podroz-01-interfejs`.

## Poprawka 1: polecenia bez ukośnika
**Stan:** gotowe (ukośnik w trybie interaktywnym: niesprawdzone, uczeń pisze same słowa)
**Zmienione pliki:** `plugin/hooks/polecenie.js` (nowy), `plugin/hooks/hooks.json` (UserPromptSubmit), `plugin/hooks/start.js`, `plugin/skills/{trurl,dalej,sprawdz}/SKILL.md`, `plugin/README.md`. `testy/symulacja.py` nietknięty.
**Dokumentacja** (https://code.claude.com/docs/en/hooks, z podsumowania): UserPromptSubmit dostaje pole `prompt` i działa też dla wiadomości z ukośnikiem; kontekst przez `hookSpecificOutput.additionalContext`.
Czy nieznane `/trurl` w trybie interaktywnym dociera do hooka: **nie znaleziono w dokumentacji**, więc uczeń ma pisać same słowa (`trurl`, `dalej`, `sprawdz`) i tak jest komunikowane w hooku startowym, skillach i README (pełne `/trurl:…` tylko jako zapas w README).
**Dowód:**
- `echo '{"prompt":"dalej"}' | node plugin/hooks/polecenie.js` → `{"hookSpecificOutput":{"hookEventName":"UserPromptSubmit","additionalContext":"Uczeń wywołał polecenie dalej: wykonaj skill trurl:dalej teraz (użyj narzędzia Skill), ..."}}`
- warianty `/Trurl`, `  SPRAWDŹ `, `start` → polecenia `trurl`, `sprawdz`, `trurl`; `dalej proszę` i `/trurl:dalej` → brak wyjścia (zwykła wiadomość).
- `claude -p --plugin-dir plugin "trurl"` w pustym folderze poza gitem → „Cześć, jestem Trurl... Zrobimy razem Twój projekt... **Co chcesz zrobić?**” (zaczyna rozmowę startową).
- `claude -p --plugin-dir plugin "Dalej"` (bez planu) → „Nie widzę jeszcze Twojego projektu... wpisz samo słowo **trurl**, bez ukośnika.”
- `claude plugin validate plugin` → `✔ Validation passed`.
**Decyzje:** słowo `start` też uruchamia skill trurl; dopasowanie tylko całej wiadomości (kropka, wykrzyknik i spacje na końcu ignorowane); „dalej proszę” celowo nie jest poleceniem.
**Do próby szefa:** czy w interaktywnym trybie samo słowo `trurl` zawsze uruchamia skill (w `-p` tak) i czy okienka w trakcie wyglądają dobrze.
