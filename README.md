# Trurl
Prosty program do pracy z AI nad jednym projektem, dla osób, które dopiero zaczynają.

Dla wielu ludzi AI to „magiczne pudełko”: zadajesz pytanie i dostajesz odpowiedź. Trurl ma to zmienić.
Uczy przez działanie, jak pracować z AI świadomie: wyznaczać cel, planować, sprawdzać wyniki i decydować samemu.

Nazwa pochodzi od Trurla, konstruktora z „Cyberiady” Stanisława Lema.

## Stan
Wersja próbna (alfa). Trurl działa jako dodatek do [Claude Code](https://code.claude.com/docs).

## Czego potrzebujesz
- Komputer z Windows 10 lub 11 i internet. Na instalację zarezerwuj około 20 minut.
- Konto Claude **z płatnym planem** (Pro, Max, Team albo Enterprise), na przykład konto ze szkoły.
  **Darmowe konto nie wystarczy.** Inna droga: konto programisty Claude Console z wykupionymi środkami.

## Instalacja od zera (Windows)
Wpisujesz polecenia w oknie **PowerShell**. Otworzysz je tak: naciśnij klawisz Windows, wpisz `powershell`, naciśnij Enter.
Każde polecenie skopiuj, wklej do okna (prawy przycisk myszy albo Ctrl+V) i naciśnij Enter.

### Krok 1. Zainstaluj Claude Code
```
irm https://claude.ai/install.ps1 | iex
```
**Powinno się pokazać:** przez chwilę może nic się nie dziać (trwa pobieranie), potem informacja o udanej instalacji.
**Zamknij okno PowerShell, otwórz nowe** i wpisz:
```
claude --version
```
Zobaczysz numer wersji z dopiskiem `(Claude Code)`. Numer musi być co najmniej `2.1.287`; jeśli jest niższy, wpisz `claude update`.

**Gdy się nie pokazało:**
- `claude` „nie jest rozpoznawane”: wklej poniższe dwie linie, zamknij okno, otwórz nowe i spróbuj jeszcze raz.
  ```
  $stare = [Environment]::GetEnvironmentVariable('PATH', 'User')
  [Environment]::SetEnvironmentVariable('PATH', "$stare;$env:USERPROFILE\.local\bin", 'User')
  ```
- `'irm' is not recognized`: to nie jest PowerShell, tylko „Wiersz polecenia”. Otwórz PowerShell.
- Inny błąd przy pobieraniu: sprawdź internet, poczekaj minutę i powtórz. Pomoc:
  [rozwiązywanie problemów z instalacją](https://code.claude.com/docs/en/troubleshoot-install).

### Krok 2. Zainstaluj Git
Git to darmowy program, którym Claude Code pobiera dodatki z internetu.
```
winget install --id Git.Git -e --source winget
```
**Powinno się pokazać:** pasek pobierania i informacja o udanej instalacji. Jeśli pojawi się pytanie o zgodę, wpisz `Y`
albo kliknij **Tak**. Potem **zamknij okno, otwórz nowe** i sprawdź:
```
git --version
```
**Gdy się nie pokazało:** pobierz instalator ze strony [git-scm.com/install/windows](https://git-scm.com/install/windows),
uruchom go i w każdym okienku zostaw to, co zaproponuje. Jeśli Gita nie da się zainstalować, użyj drogi
[bez Gita](#droga-zapasowa-bez-gita).

### Krok 3. Zaloguj się
```
claude
```
**Powinno się pokazać:** ekran powitalny Claude Code. Przy pierwszym uruchomieniu może zapytać o wygląd (wybierz dowolny)
i poprosi o logowanie. Wybierz logowanie kontem z subskrypcją Claude. Otworzy się przeglądarka: zaloguj się swoim kontem
i potwierdź. W oknie pojawi się `Login successful`; naciśnij Enter.
Gdy Claude pyta, czy ufasz temu folderowi, wybierz **Tak** (Yes).

**Gdy się nie pokazało:**
- Przeglądarka się nie otworzyła: naciśnij `c` (kopiuje adres), wklej adres do przeglądarki.
- Strona pokazała kod: wklej go w oknie przy napisie `Paste code here if prompted`.
- Zalogowało się nie to konto: wpisz w Claude Code `/login`.
- Komunikat o braku dostępu: to konto ma plan darmowy. Potrzebne jest konto z płatnym planem.

Wyjdź z Claude Code: wpisz `/exit`.

### Krok 4. Zainstaluj Trurla
W PowerShell (nie w Claude Code) wklej po kolei:
```
claude plugin marketplace add Tom-Wasko/trurl
```
**Powinno się pokazać:** `Successfully added marketplace: trurl`.
```
claude plugin install trurl@trurl
```
**Powinno się pokazać:** `Successfully installed plugin: trurl@trurl`.

**Gdy się nie pokazało:**
- `Command 'git' not found`: wróć do kroku 2 i otwórz nowe okno.
- Błąd o `SSH` albo `Permission denied (publickey)`: wpisz `$env:CLAUDE_CODE_PLUGIN_PREFER_HTTPS=1` i powtórz.
- `Marketplace file not found` albo inny błąd: sprawdź pisownię i internet. Nadal źle: droga [bez Gita](#droga-zapasowa-bez-gita).

### Krok 5. Pierwszy start
Zrób nowy folder na swój projekt i uruchom w nim Claude Code:
```
mkdir $HOME\moj-projekt
cd $HOME\moj-projekt
claude
```
Powiększ okno na cały ekran. Zapytane o zaufanie do folderu, wybierz **Tak**.
Wpisz jedno słowo i naciśnij Enter:
```
trurl
```
**Powinno się pokazać:** na dole linia `Trurl · żeby zacząć, wpisz: trurl`, a po wpisaniu słowa Trurl się przywita
i zacznie pytać o twój pomysł. Gdy Claude prosi o pozwolenie na zapisanie pliku, wybierz **Yes**.

**Gdy się nie pokazało:**
- Nie ma linii „Trurl” na dole: wpisz `/exit`, potem `claude update`, potem znowu `claude`.
- Trurl nie reaguje na słowo: wpisz `/trurl:trurl`.
- `claude plugin list` (w PowerShell) powinno pokazywać `trurl@trurl` z napisem `enabled`.

Następnym razem wystarczy: `cd $HOME\moj-projekt`, `claude`, a potem `dalej`.

## Słowa Trurla
Wpisujesz samo słowo, bez ukośnika.

| Słowo | Co robi |
| --- | --- |
| `trurl` | start projektu albo „gdzie jesteśmy” |
| `dalej` | następne zadanie |
| `sprawdz` | sprawdzenie, czy projekt jest gotowy |
| `mapa` | mapa projektu: etapy, zadania i „kiedy gotowe” (zamykasz klawiszem Esc; w wąskim oknie wpisz `/mapa`) |
| `motyw` | lista wyglądów |

Na dole okna widać pasek: etap, postęp zadań i cel. W szerokim oknie mapa otwiera się sama z boku.

## Wygląd: lawenda i krem
Wpisz `motyw`, wybierz strzałkami **Trurl lawenda ciemna** albo **Trurl lawenda jasna** i naciśnij Enter.
(To samo robi polecenie `/theme`.) Pasek i mapa zmieniają kolory razem z motywem.

Tło okna ustawia sam Windows, nie Trurl. **Ciemna** pasuje do zwykłego czarnego okna. Przy **jasnej** zmień też tło okna:
w PowerShell naciśnij Ctrl+, , wejdź w **Wartości domyślne → Wygląd → Schemat kolorów** i wybierz jasny, np. *One Half Light*.

## Droga zapasowa: bez Gita
1. Otwórz [github.com/Tom-Wasko/trurl](https://github.com/Tom-Wasko/trurl), kliknij zielony przycisk **Code**, potem **Download ZIP**.
2. W folderze Pobrane kliknij plik prawym przyciskiem, wybierz **Wyodrębnij wszystkie** i potwierdź.
3. W PowerShell wpisz:
   ```
   claude plugin marketplace add "$HOME\Downloads\trurl-main\trurl-main"
   claude plugin install trurl@trurl
   ```
   Jeśli pierwsze polecenie nie znajdzie pliku, usuń z niego jedno `\trurl-main`.
4. Nie usuwaj tego folderu. Dalej od [kroku 5](#krok-5-pierwszy-start).

## Aktualizacja Trurla
```
claude plugin marketplace update trurl
claude plugin update trurl@trurl
```

## macOS
1. Otwórz program **Terminal** i wklej: `curl -fsSL https://claude.ai/install.sh | bash`
2. Otwórz nowe okno, sprawdź `claude --version`. Gdy system poprosi o narzędzia programisty (potrzebne dla Git:
   `git --version`), zgódź się na instalację.
3. Dalej jak w Windows: kroki 3 i 4. Folder projektu: `mkdir ~/moj-projekt`, `cd ~/moj-projekt`, `claude`, `trurl`.

Trurl nie był jeszcze sprawdzany na macOS.

## Dla tworzących Trurla
Co jest w środku i jak testować: [plugin/README.md](plugin/README.md).
