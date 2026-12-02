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
<!-- Pisze wyko na końcu. -->
