# Interfejs Trurla: co da się zmienić w Claude Code, a co wymaga własnej aplikacji

Podróż 01, wątek interfejs. Data: 2026-12-02. Wybór formy to osobne zadanie (Z3); tu są fakty, próby i porównanie.

**Skąd wiadomo:** strony dokumentacji czytał agent `web-fetch`; przy każdym ustaleniu jest odnośnik. Gdy strona była bardzo długa
i agent czytał tylko jej początek, a resztę znał z podsumowania, oznaczam to jako „z podsumowania”. Czego nie potwierdzono: **niesprawdzone**.
Wersja Claude Code na komputerze, na którym robiłem próby: 2.1.334.

## 1. Co da się zmienić w Claude Code (tabela)

Kolumna „Na poziomie projektu” mówi, czy zmianę można dać uczniowi w folderze projektu (`.claude/`), bez ruszania jego ustawień globalnych.

| Co | Co można zrobić | Na poziomie projektu? | Źródło |
|---|---|---|---|
| **Styl odpowiedzi** (output style) | Wbudowane: Default, Proactive, Concise, Explanatory, Learning. Własny to plik Markdown z nagłówkiem (`name`, `description`, `keep-coding-instructions`). Wybór: `"outputStyle"` w ustawieniach. Po zmianie pliku trzeba zrestartować Claude Code. | **Tak**: `.claude/output-styles/` | https://code.claude.com/docs/en/output-styles |
| **Pasek stanu** (statusline) | Własny skrypt dostaje dane sesji jako JSON i wypisuje linię tekstu (kolory kodami ANSI). Klucz `statusLine` w ustawieniach. Pokazuje np. etap, jeśli skrypt go zna. Kolorów RGB dokumentacja nie opisuje. | **Tak** (ustawienia projektu) | https://code.claude.com/docs/en/statusline |
| **Motyw kolorów** | Wbudowane: dark, light, wersje dla daltonistów i ANSI. **Własny motyw**: plik JSON z kolorami (`#rrggbb`), ale leży w `~/.claude/themes/`, czyli w katalogu użytkownika. W dokumentacji nie ma motywów w folderze projektu. | **Nie** (tylko przez instalację u ucznia) | https://code.claude.com/docs/en/terminal-config |
| **Własne polecenia** (`/cel`, `/sprawdz`) | Plik `.claude/skills/<nazwa>/SKILL.md`; starsze `.claude/commands/` też działa. Wywołanie: `/nazwa`. Claude może też sam załadować skill. | **Tak** | https://code.claude.com/docs/en/skills |
| **Hooki** | Skrypty uruchamiane przy zdarzeniach (start sesji, wysłanie wiadomości, użycie narzędzia…). Mogą dodać kontekst, pokazać komunikat albo zablokować akcję. | **Tak** (`.claude/settings.json`) | https://code.claude.com/docs/en/hooks (część z podsumowania) |
| **CLAUDE.md** | Instrukcje dla Claude w folderze projektu. To kontekst, nie wymuszona konfiguracja. Nie ustawia stylu ani paska. | **Tak** | https://code.claude.com/docs/en/memory |
| **Ustawienia projektu** | `.claude/settings.json`: uprawnienia, hooki, pluginy, zmienne; klucze wyglądu (`spinnerVerbs`, `spinnerTipsOverride`, `language` itd.) mają zakres „any file”. | **Tak** | https://code.claude.com/docs/en/settings , https://code.claude.com/docs/en/settings-reference |
| **Pluginy** | Paczka: polecenia (skills), agenci, hooki, serwery MCP, mody. Instalacja przez `/plugin` (zakładka Discover) z „marketplace”, albo `--plugin-dir` do prób. | Częściowo (włączane w ustawieniach projektu, instaluje się u ucznia) | https://code.claude.com/docs/en/plugins |
| **Mody** (panele, paski, toasty, własne polecenia, motyw) | Plugin z modułem JavaScript, który działa w procesie Claude Code: panel boczny (`$.ui.open`), pasek nad promptem, toasty, polecenia, `$.theme.set`. Wymaga Claude Code 2.1.287+. Mod ma pełne uprawnienia użytkownika, bez piaskownicy. Status (beta?) niepotwierdzony; dużo dopisków „requires v…”, więc interfejs może się zmieniać. | **Nie**: ładuje się jako plugin albo z `~/.claude/` (z `--plugin-dir` na próbę); z folderu projektu nie znaleziono | https://code.claude.com/docs/en/plugins/mods/overview , https://code.claude.com/docs/en/plugins/mods/create , https://code.claude.com/docs/en/plugins/mods/interface (z podsumowania) |
| **Aplikacja Desktop** (zakładka Code) | Okno z listą sesji, własnym podglądem zmian, panelami Plan i Zadania, wskaźnikiem kontekstu. Czyta ustawienia projektu (tryb uprawnień). Styl i pasek stanu: nie znaleziono w opisie. Mody działają (wyjątki: WSL, SSH). Wymaga płatnej subskrypcji. | Częściowo | https://code.claude.com/docs/en/desktop (część z podsumowania) |
| **Rozszerzenie VS Code** | Domyślnie okno czatu (nie terminal). Style odpowiedzi działają, w tym własny z projektu; ustawienia i hooki projektu są czytane; mody od v2.1.299. Pasek stanu: nie znaleziono. | **Tak** (styl, hooki, CLAUDE.md) | https://code.claude.com/docs/en/vs-code (część z podsumowania) |
| **Artefakty** (strony na claude.ai jako „panel”) | Strona publikowana na claude.ai, którą można otworzyć obok pracy. Nie jest częścią sesji Claude Code: nie widzi jej stanu, o ile ktoś go tam nie przekaże. | Nie dotyczy | **niesprawdzone w dokumentacji Claude Code**; opis narzędzia artefaktów dostępny w sesji (nie jest stroną publiczną) |

**Co z tego wynika:** styl odpowiedzi, polecenia, hooki i pasek stanu da się dać uczniowi w jednym folderze, bez ingerencji
w jego ustawienia. Własne kolory całego okna (motyw) i panele (mody) wymagają **instalacji u ucznia** (plugin albo plik w `~/.claude/`).
Kolory w terminalu ustawia terminal ucznia, więc lawenda i krem w Claude Code to głównie akcenty (motyw, pasek), nie całe tło.
Motyw modu (`$.theme.set` z kolorami i tłem) według podsumowania działa w aplikacji Desktop, w terminalu zachowane są kolory terminala
(https://code.claude.com/docs/en/plugins/mods/interface; z podsumowania, niesprawdzone).

## 2. Własna aplikacja: co trzeba

**Czym jest Agent SDK.** Biblioteka, która uruchamia Claude Code „jako bibliotekę” wewnątrz naszej aplikacji
(https://code.claude.com/docs/en/agent-sdk/overview). Pakiety: `@anthropic-ai/claude-agent-sdk` (npm) i `claude-agent-sdk` (pip).
Wymagania: Node.js 18.14+ albo Python 3.10+; osobna instalacja Claude Code zwykle niepotrzebna, bo SDK ma go w środku
(https://code.claude.com/docs/en/agent-sdk/quickstart). SDK ładuje `.claude/` projektu (polecenia, pamięć) tak jak Claude Code
(https://code.claude.com/docs/en/agent-sdk/overview), więc **stylu, poleceń i CLAUDE.md z wariantu A nie trzeba pisać drugi raz**;
styl ustawia się w ustawieniach, nie w opcji `Options` (TypeScript reference, https://code.claude.com/docs/en/agent-sdk/typescript; z podsumowania).

**Co trzeba zbudować samemu:** stronę lub okno (w prototypie ok. 100 linii HTML i 50 linii serwera), połączenie przeglądarki z serwerem
(SDK działa w procesie, który utrzymujemy: „in a process you operate”, overview), pamięć rozmowy (Python: `ClaudeSDKClient` do czatów,
https://code.claude.com/docs/en/agent-sdk/python), strumieniowanie odpowiedzi (opcja częściowych wiadomości), zapis etapu i postępu.
Czat w przeglądarce nie ma gotowego przewodnika w przeczytanych stronach (niesprawdzone).

**Logowanie: to najważniejsze ustalenie.**
- Podstawowa droga to klucz API z Claude Console (`ANTHROPIC_API_KEY`), płatny za zużycie
  (https://code.claude.com/docs/en/agent-sdk/quickstart). Cennik nie był na przeczytanych stronach (https://www.anthropic.com/pricing, **niesprawdzony**).
- Dokumentacja: „Unless previously approved, Anthropic does not allow third party developers to offer claude.ai login or rate limits
  for their products, including agents built on the Claude Agent SDK” (https://code.claude.com/docs/en/agent-sdk/overview).
  Podobnie strona prawna: Anthropic nie zezwala na „Claude.ai login into their own applications” ani kierowanie próśb przez plany Free, Pro, Max
  (https://code.claude.com/docs/en/legal-and-compliance).
- Czyli **uczeń nie zaloguje się w naszej aplikacji swoim kontem z subskrypcją** (bez wcześniejszej zgody Anthropic). Zostaje klucz API
  (uczeń musiałby założyć konto Console i wpłacić środki) albo nasz własny klucz (my płacimy za każdego użytkownika, więc potrzebny limit kosztów:
  `maxBudgetUsd`, https://code.claude.com/docs/en/agent-sdk/typescript).
- Dozwolone jest, by użytkownik zalogował się „w niezmienionym programie Claude Code” własną subskrypcją
  (https://code.claude.com/docs/en/legal-and-compliance). Czy własną subskrypcją wolno uruchamiać prywatnie własny skrypt na SDK, dokumentacja
  nie mówi wprost: **niesprawdzone** (w warunkach dla konsumentów: zakaz automatycznego dostępu poza kluczem API, https://www.anthropic.com/legal/consumer-terms; wersja zależy od regionu).
- Nazwa: produkt nie może nazywać się „Claude Code” (overview). „Trurl” jest w porządku.

**Utrzymanie:** wersja SDK idzie za wersją Claude Code, a nowe funkcje wymagają konkretnych wersji (TypeScript reference); trzeba śledzić zmiany.
Aplikację trzeba też zainstalować u ucznia (Node/Python, ewentualnie pakiet jako program) albo hostować na serwerze (https://code.claude.com/docs/en/agent-sdk/hosting, nieczytane).

## 3. Instalacja i pierwszy kontakt początkującego

| Droga | Kroki u ucznia | Co widzi na start | Etap i postęp |
|---|---|---|---|
| Claude Code w terminalu | 1) zainstalować (jedna komenda; Windows: `irm https://claude.ai/install.ps1 \| iex`), 2) otworzyć terminal w folderze, wpisać `claude`, 3) zalogować się w przeglądarce. Wymaga płatnego konta Pro/Max/Team lub konta API; plan darmowy nie ma Claude Code. Node.js nie jest potrzebny przy instalacji natywnej. | Terminal, prośba o logowanie, wersja i folder nad promptem | Pasek stanu (nasz skrypt) i styl odpowiedzi; reszta tylko tekstem |
| Aplikacja Desktop (Code) | Pobrać aplikację, zalogować się, wybrać folder. Płatna subskrypcja. | Okno z sesjami, bez terminala | Panele Plan i Zadania, kontekst; nasz etap tylko przez styl odpowiedzi lub mod |
| VS Code + rozszerzenie | Zainstalować VS Code, rozszerzenie „Claude Code”, zalogować się. | Okno czatu obok plików | Styl odpowiedzi tak; pasek stanu nie znaleziono; mody od 2.1.299 |
| Własna aplikacja | Zainstalować Node/Python, pobrać Trurla, podać klucz API (lub my hostujemy) | To, co sami zrobimy: czat i pasek etapów | Dowolnie: pasek etapów, kolory, ekran „po co” |

Źródła: https://code.claude.com/docs/en/quickstart , https://code.claude.com/docs/en/setup , https://code.claude.com/docs/en/overview , https://code.claude.com/docs/en/desktop , https://code.claude.com/docs/en/vs-code (część z podsumowania; pytania o zaufanie folderu w tych stronach nie znaleziono).

## 4. Prototypy (w repozytorium)

- `prototypy/claude-code/`: folder projektu ze stylem „Trurl” (po polsku, prowadzi przez 5 etapów, pyta zamiast wyręczać), paskiem stanu z etapem
  w lawendzie i kremie, poleceniami `/cel` i `/sprawdz` oraz modem z panelem etapów. **Sprawdzone:** pasek (uruchomienie skryptu zwraca linię
  „Etap 2/5: Cel i podział pracy” z kolorami lawendy i kremu). **Niesprawdzone w działaniu:** styl, polecenia i mod, bo nie ma jak uruchomić interaktywnej sesji z tła.
- `prototypy/aplikacja/`: lokalna strona z czatem i paskiem etapów, odpowiedzi „na niby” (nie mam klucza API ani sieci). **Sprawdzone:** serwer startuje,
  `/api/stan` i `/api/czat` odpowiadają, strona wyrenderowana w przeglądarce (zrzut w `_robocze/interfejs/`, poza gitem). Tryb z prawdziwym SDK jest w kodzie, **niesprawdzony**.

## 5. Porównanie wariantów

| | **A. Claude Code + dodatki** | **B. Własna aplikacja** | **C. Mieszany** (A + nasza strona/artefakt obok) |
|---|---|---|---|
| **Łatwość dla początkującego** | Średnia: terminal jest obcy, ale Desktop i VS Code dają okno czatu. Instalacja 3 kroki + płatne konto | Najwyższa, jeśli my to zrobimy: jedno okno, własne słowa. Ale uczeń musi mieć klucz API albo my płacimy | Średnia: dwa miejsca naraz |
| **Wygląd (lawenda, krem)** | Ograniczony: akcenty (motyw, pasek), tło ustawia terminal; mody dają panele, motyw tła głównie w Desktop | Pełna swoboda (jasny i ciemny motyw, układ) | Strona obok w pełnych kolorach, czat w Claude Code |
| **Pokaże drogę i postęp** | Pasek stanu z etapem (działa w terminalu); w Desktop i VS Code paska nie znaleziono; mod z panelem (niesprawdzony) | Pasek etapów, ekrany „po co”, historia decyzji: najłatwiej | Postęp na stronie obok, czat w Claude Code |
| **Praca do zrobienia** | Mała: pliki w `.claude/` (prototyp ma ich kilka) | Duża: serwer, pamięć rozmowy, instalator, aktualizacje | Średnia do dużej: A + strona + wymiana stanu |
| **Koszt** | Subskrypcja ucznia (Pro/Max/Team); my nic | Klucz API: ktoś płaci za zużycie (uczeń albo my); SDK nie pozwala na logowanie kontem claude.ai bez zgody Anthropic | Jak A, plus utrzymanie strony |
| **Ryzyka** | Mody i motywy zależą od wersji i nie wchodzą do folderu projektu; różnice między terminalem, Desktop i VS Code; uczeń może wyłączyć styl | Koszt i zasady logowania (główne ryzyko); utrzymanie przy zmianach SDK; „idiotoodporna” instalacja jest trudna | Złożoność: dwa miejsca, ryzyko, że postęp na stronie rozjedzie się z sesją |

## 6. Rekomendacja i pytania

**Rekomendacja:** zacząć od **A** (Claude Code z `.claude/` projektu: styl Trurl, pasek etapu, polecenia `/cel` i `/sprawdz`), najlepiej pokazywane w aplikacji Desktop lub VS Code
dla osoby nieznającej terminala. Powód: jest tanie, sprawdza się od razu, nie ma problemu z logowaniem (uczeń używa własnej subskrypcji w programie Anthropic, co zasady dopuszczają)
i pozwala zweryfikować samą drogę, zanim zbudujemy aplikację. **B** ma najlepszy wygląd i pokaże postęp najwygodniej, ale tylko z kluczem API (koszt i zasady logowania), więc rozważać dopiero po decyzji, kto płaci,
albo po zapytaniu Anthropic o zgodę na logowanie kontem. Mody warto wypróbować osobno, bo dają panel, ale nie wchodzą do folderu projektu i interfejs może się zmieniać.

**Pytania do szefa**
1. Czy uczeń ma korzystać z własnej subskrypcji Claude (wtedy A), czy z klucza API, który ktoś opłaca (wtedy możliwe B)? Kto miałby płacić?
2. Czy zależy Ci na pełnym wyglądzie w lawendzie i kremie (wtedy B albo C), czy wystarczą akcenty w Claude Code?
3. Czy uczeń może coś instalować poza samym Claude Code (plugin, plik motywu w `~/.claude/`), czy folder projektu ma wystarczyć?
4. Czy wolisz dla początkującego okno (Desktop albo VS Code) zamiast terminala? To zmienia, na czym próbować pasek stanu, bo w oknach nie znaleziono paska.
5. Czy mamy zapytać Anthropic o zgodę na logowanie kontem claude.ai (nasze „previously approved”), jeśli B ma być na subskrypcjach?
