# Zarys Trurla
Z rozmowy z szefem 2026-12-02 (podróż 01, wątek zarys). Decyzje źródłowe: `dokumentacja/Decyzje.md`.
Tło: research drogi (`wiedza/research-droga.md`) i próby interfejsu (`wiedza/interfejs.md`).

## W jednym zdaniu
Trurl to narzędzie w Claude Code, które prowadzi cały projekt ucznia: od pomysłu przez plan i pracę AI aż do gotowego
efektu. Przy okazji uczeń uczy się pracować z AI tak, jak pracuje szef, i umie to potem także bez Trurla.

## Dla kogo
- **Najpierw:** uczeń liceum, który zna ChatGPT (np. z lekcji), ale nigdy nie zrobił z AI własnego projektu.
- **Później:** twórcy projektów (konkurs, olimpiada).
- Uczeń używa Trurla **sam, w domu, bez pomocy**. Trurl ma być „idiotoodporny”.

## Projekt
- Dowolny własny pomysł; w alfie projekty w przeglądarce (strona, gra, quiz). Trurl uczy metody, nie tematu.
- Gotowe projekty startowe („presety”) później (Z7).

## Jak pracuje (sposób szefa, przenoszony na ucznia)
- **Plan z kryteriami sukcesu:** przed pracą cel i kilka krótkich kryteriów „kiedy gotowe”; na końcu odhaczanie z dowodem.
- **Pytania z opcjami:** Trurl pyta okienkiem z opcjami i rekomendacją; uczeń decyduje „co i po co”, AI sama robi „jak”.
- **Lista zadań i zapisane decyzje:** projekt ma swoje pliki (zadania, decyzje), więc AI nie zapomina, a uczeń widzi postęp.
- **Dowód zamiast „działa”:** AI pokazuje efekt (podgląd w przeglądarce), uczeń sam sprawdza, zanim zaliczy.

## Czego uczeń się uczy przy okazji (w tej kolejności ważności)
1. Sam wyznaczam cel i plan; sprawdzam wyniki AI.
2. Decyduję sam (AI proponuje, ja wybieram).
3. Rozumiem, czym AI jest (że się myli, i dlaczego).

## Pierwsze 10 minut
Trurl wita się, pyta „co chcesz zrobić?” i pytaniami doprowadza do celu projektu. Pierwszy widoczny efekt po ok. 10 minutach.

## Jak prowadzi
- **Ton:** konstruktor-mentor z „Cyberiady” Lema: lekko żartobliwy, bez przesady; na „Ty”, krótko, rzeczowo, jak do dorosłego partnera (bez zdrobnień).
- **Samodzielne myślenie:** na początku mocne wymaganie („najpierw spróbuj sam”) przy celu, planie i sprawdzaniu;
  słabnie, gdy uczeń sobie radzi; po 2 nieudanych próbach Trurl zawsze pomaga (pomoc, która z czasem znika).
- **Mapa projektu, nie lekcji:** etapy projektu ucznia (pomysł → plan → budowa → sprawdzenie → gotowe) z własnymi,
  zwykłymi nazwami: Pomysł → Plan → Budowa → Sprawdzenie → Gotowe. Nawyki pracy z AI są wplecione w pracę, bez lekcji. Research (`research-droga.md`) to tło.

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

## Alfa (do 2026-12-07)
- Pierwszy prawdziwy projekt: strona dla koleżanki. Ona pracuje na swoim komputerze (konto szkolne) i na początku sama instaluje Trurla, szef obok; zakres strony wybiera
  ona w rozmowie z Trurlem; strona zostaje na komputerze (publikacja po alfie).
- Zakres: rozmowa startowa i plan, praca nad zadaniami (najpierw); wygląd Trurla i łatwa instalacja (potem).
