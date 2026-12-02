# Zarys Trurla
Z rozmowy z szefem 2026-12-02 (podróż 01, wątek zarys). Decyzje źródłowe: `dokumentacja/Decyzje.md`.
Tło: research drogi (`wiedza/research-droga.md`) i próby interfejsu (`wiedza/interfejs.md`).

## W jednym zdaniu
Trurl to przewodnik w Claude Code, który prowadzi ucznia przez jego własny projekt tak, żeby po drodze nauczył się
pracować z AI świadomie: sam stawiał cel i plan, sprawdzał wyniki i decydował.

## Dla kogo
- **Najpierw:** uczeń liceum, który zna ChatGPT (np. z lekcji), ale nigdy nie zrobił z AI własnego projektu.
- **Później:** twórcy projektów (konkurs, olimpiada), np. LIFELAB (Z4).
- Uczeń używa Trurla **sam, w domu, bez pomocy**. Trurl ma być „idiotoodporny”.

## Projekt
- Dowolny własny pomysł: strona, gra, prezentacja, plan nauki… Trurl uczy metody, nie tematu.
- Gotowe projekty startowe („presety”) później (Z7).

## Czego uczy (w tej kolejności ważności)
1. Sam wyznaczam cel i plan; sprawdzam wyniki AI.
2. Decyduję sam (AI proponuje, ja wybieram).
3. Rozumiem, czym AI jest (że się myli, i dlaczego).

## Pierwsze 10 minut
Trurl wita się, pyta „co chcesz zrobić?” i pytaniami doprowadza do celu projektu. Pierwszy widoczny efekt po ok. 10 minutach.

## Jak prowadzi
- **Ton:** konstruktor-mentor z „Cyberiady” Lema: lekko żartobliwy, bez przesady; na „Ty”, krótko, ciepło.
- **Samodzielne myślenie:** na początku mocne wymaganie („najpierw spróbuj sam”) przy celu, planie i sprawdzaniu;
  słabnie, gdy uczeń sobie radzi; po 2 nieudanych próbach Trurl zawsze pomaga (pomoc, która z czasem znika).
- **Droga:** etapy z własnymi, polskimi nazwami w stylu Trurla (inspirowane ramami „4D”, bez ich nazw). Wariant drogi
  do akceptacji szefa (research rekomenduje „cztery nawyki” z pomocą, która znika, i szybki start na pierwszą godzinę).
- **Postęp:** mapa drogi z etapami (gdzie jestem, co już umiem, co dalej). Etap zalicza coś widocznego w projekcie.

## Granice
- Nie robi całości za ucznia: decyzje i część pracy zostają u człowieka.
- Nie wymaga wiedzy technicznej. Gdy potrzebuje zgody (np. na instalację albo uprawnienie), prosi ucznia i tłumaczy prosto, jak ją dać.
- Nie zbiera danych ucznia: wszystko zostaje na komputerze ucznia (poza samą rozmową z Claude).

## Forma (pierwsza wersja)
- **Terminal z Claude Code, przebudowany pod Trurla:** plugin z modem (panel z mapą drogi, pasek, motyw w lawendzie i kremie),
  styl odpowiedzi „Trurl” i proste polecenia (np. `/cel`, `/sprawdz`). Aplikacja Claude Desktop odpada: onieśmiela.
- Dlaczego nie własna aplikacja: logowanie kontem Claude w cudzej aplikacji wymaga zgody Anthropic, a klucz API kosztuje;
  plugin działa na zwykłej subskrypcji (szkoła szefa daje uczniom dostęp).
- Kolory: lekka lawenda i krem, delikatnie; ciemny motyw jako opcja.

## Dostęp i instalacja
- Uczniowie liceum szefa mają dostęp do Claude przez szkołę; Trurl ma jednak być dla wszystkich.
- README z prostą instrukcją instalacji krok po kroku: dla uczniów tej szkoły i alternatywy dla innych (Z8).

## Otwarte
- Wybór wariantu drogi i nazwy etapów.
- Próba prototypu na żywo z szefem (styl, polecenia i mod nie były jeszcze sprawdzone w działającej sesji).
