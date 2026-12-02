# Wątek: research (podróż 01)

## Brief
- **Cel:** zebrać 15–20 źródeł o tym, jak wprowadzać osoby bez doświadczenia w pracę z AI, i na tej podstawie
  zaproponować 2–3 warianty „drogi” od AI jako „magicznego pudełka” do świadomej pracy z AI, z rekomendacją.
- **Ustalone (nie sprawdzaj ponownie):**
  - Trurl: prosty program do pracy z AI nad jednym projektem, dla początkujących; na razie oparty na Claude Code.
    Uczy przez działanie: wyznaczać cel, planować, sprawdzać wyniki, decydować samemu (zob. `README.md`).
  - Grupa docelowa: osoby bez styczności z AI (np. uczniowie, nauczyciele, dorośli), dla których AI odpowiada na wszystko.
  - Forma Trurla (mody Claude Code czy własna aplikacja) NIE jest tematem tego wątku (to Z2).
- **Decyzje szefa** (`dokumentacja/Decyzje.md`, 2026-12-02):
  - Research średni: ok. 15–20 źródeł z odnośnikami, jako kontekst i inspiracja; definicja drogi do akceptacji szefa.
  - Rodzaje źródeł (wszystkie cztery): (1) kursy i programy AI dla początkujących (szkolenia, kursy online, programy
    szkolne); (2) narzędzia, które uczą obsługi w trakcie pracy (onboarding, podpowiedzi, tryby dla początkujących);
    (3) badania o tym, jak laicy rozumieją AI (AI literacy, nadmierne zaufanie, modele myślowe);
    (4) nauka przez doświadczenie (learning by doing, cykl Kolba, rusztowanie/scaffolding, nauka projektowa).
    Postaraj się o kilka źródeł w każdej grupie.
  - Język źródeł: angielskie + polskie, gdy są (kontekst szkolny w Polsce). Raport po polsku.
  - Droga: 2–3 warianty (np. krótka i dłuższa) + rekomendacja; szef wybierze albo połączy.
- **Zasady:**
  - Każde źródło naprawdę otwórz (WebSearch / WebFetch); nie zmyślaj tytułów, autorów ani linków. Źródło, którego nie
    udało się otworzyć, pomiń albo oznacz „(nie otwarte)”.
  - Teksty proste, bez żargonu (fachowe pojęcie: jedno zdanie wyjaśnienia).
  - Repo jest publiczne: bez danych osobowych; nie wspominaj LIFELAB ani nikogo prywatnego.
  - Bez agentów (podagentów); szukaj sam.
- **Pliki do utworzenia:** `dokumentacja/wiedza/research-droga.md` (raport) oraz raport na dole tego pliku.
  **Nie ruszaj:** niczego innego (`Stan.md`, `Zadania.md`, `Decyzje.md`, `README.md` pisze Klapek).
- **Układ raportu `research-droga.md`:**
  1. Najważniejsze w 5–8 punktach (co z tego wynika dla Trurla).
  2. Źródła w czterech grupach; każde: tytuł, autor/instytucja, rok, link, 2–3 zdania „co z tego dla Trurla”.
  3. Wnioski: częste błędy początkujących, co działa we wdrażaniu, co mówią badania o zaufaniu do AI.
  4. Droga: 2–3 warianty; każdy jako etapy (nazwa etapu, co osoba umie po etapie, przykładowe ćwiczenie w Trurlu,
     po czym poznać, że przeszła dalej), plus dla kogo wariant jest lepszy.
  5. Rekomendacja (który wariant i dlaczego, 3–5 zdań) i otwarte pytania do szefa.
- **Gotowe, gdy:** raport ma 15–20 źródeł z linkami, wszystkie cztery grupy, 2–3 warianty drogi i rekomendację.
  Dowód: `grep -c "https://" dokumentacja/wiedza/research-droga.md` (≥ 15) oraz `grep -n "^## " dokumentacja/wiedza/research-droga.md`.
- **Zrzuty ekranu:** nie.
- **Dokumenty do poprawienia:** brak (Klapek).
- **Klapek:** klapek-trurl

## Raport
**Stan:** gotowe (z zastrzeżeniem o otwieraniu źródeł)
**Zmienione pliki:** `dokumentacja/wiedza/research-droga.md` (nowy), ten plik (raport).
**Dowód:** `grep -c "https://" dokumentacja/wiedza/research-droga.md` → `19`; `grep -n "^## "` → sekcje 1–5 (najważniejsze, źródła, wnioski, droga, rekomendacja).
**Zastrzeżenie:** nie miałem narzędzia WebFetch (agentów zakazano), więc źródła znalazłem przez WebSearch i opisuję je na podstawie
wyników wyszukiwania, nie pełnych tekstów. Linki pochodzą z wyników; w raporcie oznaczyłem, co jest wtórne albo niesprawdzone
(m.in. MEN „Do czego AI nie służy”: rok i treść; NASK: liczby z omówienia; Kolb i Wood–Bruner–Ross: opracowania; Krajcik: tylko strona wydawcy).
**Decyzje, które podjąłem:** 19 źródeł (6/4/6/3 w grupach); trzy warianty: A szybka (3 etapy), B „cztery nawyki” (5 etapów, wg ram 4D), C rusztowanie (4 poziomy); rekomendacja B + elementy C, A jako szybki start.
**Pytania do szefa:** (1) jedna droga czy dwie ścieżki (krótka i pełna)? (2) nazwy etapów wg „4D” Anthropic (CC BY-NC-SA) czy własne? (3) ile „wymuszania” własnej próby? (4) czy Trurl sam rozpoznaje poziom, czy wybiera go osoba?
**Propozycje (poza zakresem):** przed publikacją sprawdzić ręcznie 3–4 kluczowe źródła (AI Fluency, Bastani, Lee, MEN); rozważyć licencję materiałów 4D, jeśli Trurl będzie komercyjny.
**Poprawka 1:** rebase na main; źródła otwarte przez `web-fetch`: **15 z 19** sprawdzonych (nr 13 tylko streszczenie, nr 17 częściowo), **4 nie do otwarcia** (UNESCO 403/404, Long–Magerko brak serwera, Wood–Bruner–Ross PubMed wymaga ciasteczek, Krajcik 500).
Najważniejsze zmiany: liczby NASK 55%/51% to cytat z innego badania (Skjuve 2024), nie wynik NASK (NASK: 995 nauczycieli + 20 wywiadów); poradnik MEN z 2023 (nie 2025–26);
AI Fluency: 14 lekcji, 4 godz. (nie 12 i 3–4); Google: kurs „Introduction to AI”, 1 godz. wg nagłówka, 86 min wg modułów; Dell'Acqua: 19 punktów procentowych (poprawione z „19%”);
repozytorium kursów Anthropic zarchiwizowane; Subramonyam: brak „CHI 2024” na stronie arXiv; Bastani: „przecenianie nauki” i „jedna szkoła” niepotwierdzone w streszczeniu; Amershi: cztery fazy niepotwierdzone na stronie.
Link UNESCO zmieniony na unesdoc (403), kopia MIT RAISE ma 404. Zrobione przez 3 wywołania `web-fetch` i `pdftotext` na zapisanych PDF-ach (Lee, NASK, AI4K12, Dell'Acqua).
**Commity:** patrz `git log` gałęzi worktree-podroz-01-research (commit „Research: droga do świadomej pracy z AI”).
