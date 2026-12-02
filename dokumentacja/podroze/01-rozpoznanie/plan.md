# Podróż 01: rozpoznanie
Start: 2026-12-02 · tryb: komp · gałąź: `main`
Zadania: Z1, Z6, Z2, Z3, Z9 · zamknięta 2026-12-02 (zgoda szefa)

## Cel
Zebrać wiedzę o podobnych pomysłach i zdefiniować „drogę” od magicznego pudełka do świadomej pracy z AI (Z1),
a równolegle w rozmowie z szefem spisać zarys Trurla (Z6). Oba wyniki zasilą Z2 (próby interfejsu) i Z3 (wybór formy).

## Kryteria sukcesu (zatwierdzone przez szefa)
- [x] Raport: 15–20 źródeł z odnośnikami
- [x] 2–3 warianty drogi + rekomendacja
- [x] Strona raportu do czytania na telefonie
- [x] Zarys Trurla spisany i zatwierdzony
- [x] Droga zaakceptowana przez szefa (zastąpiona mapą projektu)
- [x] Porównanie: Claude Code a własna aplikacja
- [x] Dwa prototypy w lawendzie i kremie
- [x] `/trurl` prowadzi rozmowę i zapisuje plan
- [x] `/dalej` robi zadanie z podglądem i decyzją
- [x] Próba szefa na żywo

## Wątki
| Wątek | Kto | Plik | Stan |
|---|---|---|---|
| research | wyko | `watek-research.md` | scalony (15/19 źródeł sprawdzonych) |
| interfejs | wyko | `watek-interfejs.md` | scalony; prototyp Claude Code do próby na żywo |
| zarys | Klapek | `watek-zarys.md` | gotowy: `wiedza/zarys.md` |
| rdzen | wyko (kontynuacja interfejsu) | `watek-rdzen.md` | scalony z poprawką 1; test symulacji 7/7; próba szefa |

## Podsumowanie
- **Zrobione:** Z1 research (19 źródeł, 15 sprawdzonych, strona do czytania), Z2 próby interfejsu (porównanie i dwa
  prototypy), Z6 zarys (`wiedza/zarys.md`), Z3 forma i plan pierwszej wersji (plugin Claude Code),
  Z9 prototyp rdzenia: plugin `plugin/` (słowa `trurl`, `dalej`, `sprawdz`, styl Trurla, hooki), test `testy/symulacja.py` 7/7.
- **Zmiana kursu:** warianty drogi z researchu zbyt dydaktyczne: Trurl to narzędzie prowadzące projekt ucznia,
  nauka przy okazji; zamiast drogi mapa projektu (Pomysł → Plan → Budowa → Sprawdzenie → Gotowe).
- **Próba szefa:** „naprawdę spoko”; uwaga: pytania mają często tylko 2 odpowiedzi (rekomendacja albo „napisz sam”) → Z11.
- **Odłożone do 02 (alfa):** Z10 wygląd i instalacja, Z11 poprawki z próby, Z4 próba z koleżanką (07.12).
- **Koszt:** ok. 7,1 mln tokenów ważonych.
