# Wątek: interfejs (podróż 01)

## Brief
- **Cel:** sprawdzić, jak Trurl może wyglądać i działać: co da się zmienić w samym Claude Code, a co wymaga własnej
  aplikacji zbudowanej na Claude Code (Agent SDK). Zrobić małe prototypy w kolorach Trurla i porównanie dla szefa,
  żeby mógł wybrać formę (wybór to osobne zadanie Z3, nie tutaj).
- **Ustalone (nie sprawdzaj ponownie):**
  - Trurl: prosty program do pracy z AI nad jednym projektem, dla początkujących (`README.md`).
  - Pierwszy odbiorca: uczeń liceum, który zna ChatGPT, ale nie robił z AI własnego projektu. Używa Trurla **sam, w domu,
    bez pomocy**; ma być „idiotoodporny”. Projekt: dowolny własny pomysł (strona, gra, prezentacja, plan nauki…).
  - Trurl ma uczyć (priorytet): 1) wyznaczać cel i plan oraz sprawdzać wyniki AI, 2) decydować samemu, 3) rozumieć, czym AI jest.
  - Research (`dokumentacja/wiedza/research-droga.md`, przeczytaj sekcje 1, 4, 5): rekomendowana droga to etapy
    „cztery nawyki” (cel i podział pracy, opis, ocena, odpowiedzialność) + pomoc, która z czasem znika. Claude Code ma style
    odpowiedzi Explanatory i Learning (sekcja 2, źródło 7).
  - Na razie tylko Claude Code (inne AI odłożone).
- **Decyzje szefa** (`dokumentacja/Decyzje.md`): forma (mody i wygląd Claude Code albo własny interfejs) do wyboru po researchu
  i próbach; szef chce poeksperymentować z edycją panelu Claude Code, a gdy to niemożliwe, własny interfejs.
  Kolory: lekka lawenda i krem, delikatny styl; ciemny motyw jako opcja. Teksty proste, bez żargonu.
- **Co sprawdzić (z dokumentacji, z odnośnikami):**
  1. Claude Code: motywy i kolory, pasek stanu (statusline), style odpowiedzi (output styles), polecenia (slash commands, skills),
     hooki, pluginy i „mody” (panele, paski, powiadomienia: skill `plugin-authoring` opisuje, co da się zrobić), ustawienia projektu
     (`.claude/settings.json`, `CLAUDE.md`), aplikacja desktop i rozszerzenie VS Code (czy są prostsze dla laika niż terminal),
     artefakty (strony na claude.ai) jako możliwy „panel” Trurla.
  2. Własna aplikacja: Claude Agent SDK (TypeScript/Python): co trzeba, by zrobić prostą aplikację okienkową albo stronę lokalną,
     jak działa logowanie (czy uczeń z subskrypcją Claude może jej użyć bez klucza API: sprawdź w dokumentacji i warunkach),
     koszt i trudność utrzymania.
  3. Dla każdej drogi: jak instaluje się to u początkującego (ile kroków), co widzi na start, czy da się pokazać etap drogi i postęp.
- **Prototypy (małe, działające):** w folderze `prototypy/` (każdy z krótkim `README.md`: co to, jak uruchomić, co pokazuje):
  - `prototypy/claude-code/`: przykładowy folder projektu z własnym `.claude/` (np. styl odpowiedzi „Trurl” po polsku,
    który prowadzi przez etapy; pasek stanu z bieżącym etapem w lawendzie i kremie; 1–2 polecenia typu „/cel”, „/sprawdz”;
    mod lub panel, jeśli się da). **Wszystko tylko na poziomie tego folderu: nie zmieniaj globalnych ustawień** (`~/.claude/`).
  - `prototypy/aplikacja/`: najmniejszy szkic aplikacji na Agent SDK (np. lokalna strona albo okno z czatem i paskiem etapów)
    w lawendzie i kremie. Wystarczy, że się uruchamia i odpowiada; bez dopracowania. Gdy wymaga klucza API, którego nie ma,
    zrób sam interfejs z odpowiedziami na niby i opisz, czego brakuje.
- **Wynik:** `dokumentacja/wiedza/interfejs.md`: (1) co da się zmienić w Claude Code, tabela; (2) własna aplikacja: co trzeba;
  (3) porównanie wariantów (np. A „Claude Code + dodatki”, B „własna aplikacja”, C „mieszany”, jeśli ma sens): łatwość dla
  początkującego, wygląd, co pokaże drogę i postęp, praca do zrobienia, koszty, ryzyka; (4) rekomendacja (3–5 zdań) i pytania do szefa.
  Teksty proste, każde ustalenie z odnośnikiem do dokumentacji.
- **Zasady:**
  - Strony czytaj agentem `web-fetch` (zastępuje WebFetch, to zwykłe czytanie strony; wolno). Innych agentów nie uruchamiaj.
    Nie zmyślaj możliwości: czego nie potwierdzisz w dokumentacji albo próbą, oznacz „niesprawdzone”.
  - Repo publiczne: bez danych osobowych, sekretów i kluczy; nie wspominaj LIFELAB.
  - Identyfikatory w kodzie po polsku, bez ogonków.
- **Pliki do utworzenia:** `prototypy/**`, `dokumentacja/wiedza/interfejs.md`, raport na dole tego pliku.
  **Nie ruszaj:** `dokumentacja/` poza `wiedza/interfejs.md` i tym plikiem; `README.md`, `CLAUDE.md`; globalnych ustawień Claude Code.
- **Gotowe, gdy:** jest `interfejs.md` z porównaniem i rekomendacją; oba prototypy mają README i dają się uruchomić.
  Dowód: komendy uruchomienia prototypów i ich wynik (ostatnie linie), `grep -c "https://" dokumentacja/wiedza/interfejs.md`.
- **Zrzuty ekranu:** tak, jeśli umiesz je zrobić (np. prototyp aplikacji w przeglądarce): 2–4, do `_robocze/interfejs/` (poza gitem).
- **Dokumenty do poprawienia:** brak (Klapek).
- **Klapek:** klapek-trurl

## Raport
<!-- Pisze wyko na końcu. -->
**Stan:** gotowe (z zastrzeżeniem: styl, polecenia i mod z prototypu Claude Code niesprawdzone w żywej sesji)
**Zmienione pliki:** `dokumentacja/wiedza/interfejs.md`, `prototypy/claude-code/**` (README, `.claude/` ze stylem, paskiem, 2 poleceniami, `mod-trurl/`),
`prototypy/aplikacja/**` (README, `serwer.js`, `publiczne/index.html`), ten plik. Zrzut: `_robocze/interfejs/aplikacja.png` (poza gitem).
**Dowód:**
- `echo '{"workspace":{"project_dir":"."}}' | node .claude/pasek.js` → `Trurl ● ● ○ ○ ○ Etap 2/5: Cel i podział pracy` (kolory ANSI lawenda/krem)
- `node prototypy/aplikacja/serwer.js` + żądania: `/api/stan` → `{"etap":1,"etapy":[...]}`, `/api/czat` → `{"odpowiedz":"Cześć! Jestem Trurl. Zacznijmy od celu...","etap":1,...}`; strona wyrenderowana w Edge headless (zrzut).
- `grep -c "https://" dokumentacja/wiedza/interfejs.md` → `26`
**Decyzje, które podjąłem:** pasek stanu w Node (działa wszędzie tam, gdzie jest Node; dla ucznia bez Node trzeba będzie inny skrypt); mod bez własnych kolorów
(nazwy kolorów motywu niepotwierdzone); aplikacja bez zależności, z trybem SDK tylko w kodzie; dokumentację czytałem 5 agentami `web-fetch`.
**Najważniejsze ustalenie:** aplikacja na Agent SDK nie może logować uczniów kontem claude.ai bez zgody Anthropic (overview i legal-and-compliance), więc B wymaga klucza API.
Własny motyw leży w `~/.claude/themes/`, mody nie ładują się z folderu projektu, a w Desktop i VS Code nie znaleziono paska stanu.
**Pytania do szefa:** 5 pytań na końcu `interfejs.md` (kto płaci / subskrypcja czy API, ile wyglądu, czy wolno instalować dodatki, okno czy terminal, zgoda Anthropic).
**Propozycje (poza zakresem):** zapytać Anthropic o zgodę na logowanie kontem; przetestować mod i styl w żywej sesji (szef przy komputerze, `claude --plugin-dir`);
sprawdzić, czy pasek stanu działa w Desktop; skrypt paska bez Node (PowerShell/bash) dla początkujących.
**Commity:** patrz `git log` na gałęzi `worktree-podroz-01-interfejs`.
