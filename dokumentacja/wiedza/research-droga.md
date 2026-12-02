# Research: droga od „magicznego pudełka” do świadomej pracy z AI

Podróż 01, wątek research. Data: 2026-12-02. Raport po polsku; źródła głównie angielskie i dwa polskie.

**Uwaga o rzetelności:** źródła znalazłem wyszukiwarką (WebSearch). Nie miałem narzędzia do pobierania pełnych stron,
więc opisy opieram na streszczeniach i stronach wyników. Tam, gdzie to źródło wtórne albo czegoś nie potwierdziłem,
jest to zaznaczone. Liczby podaję tylko takie, które pojawiły się w wynikach.

## 1. Najważniejsze (co z tego wynika dla Trurla)
1. **AI się myli, a laik tego nie widzi.** Im bardziej ktoś ufa AI, tym mniej myśli krytycznie (Lee 2025), a AI brzmi
   przekonująco także wtedy, gdy się myli (Dell'Acqua 2023). Trurl musi uczyć *sprawdzania*, nie tylko pytania.
2. **Podawanie gotowych odpowiedzi szkodzi nauce.** Uczniowie z „gołym” czatem wypadli na egzaminie gorzej niż ci bez AI;
   wersja z podpowiedziami zamiast gotowca nie szkodziła (Bastani 2025). Trurl ma prowadzić, nie wyręczać.
3. **Wymuszanie myślenia działa, ale ludzie go nie lubią** (Buçinca 2021). Dawać małymi porcjami i z jasnym „po co”.
4. **Najtrudniejsze dla początkujących: powiedzieć, czego chcą, i przewidzieć, co AI zrobi** (Subramonyam 2024).
   Dobry pierwszy etap to nauka stawiania celu.
5. **Dobre kursy mają ten sam szkielet:** co to jest AI → jak z nim rozmawiać → jak ocenić wynik → odpowiedzialność
   (Elements of AI, Google AI Essentials, AI Fluency, UNESCO). Trurl może zamienić go na ćwiczenia na własnym projekcie.
6. **Uczenie przez działanie ma sprawdzone ramy:** cykl doświadczenie → refleksja → wniosek → próba (Kolb),
   wsparcie, które z czasem znika (rusztowanie), i prawdziwy projekt z produktem na końcu. To dokładnie idea Trurla.
7. **W Polsce szkoły szukają takiej pomocy** (raport NASK 2025, poradnik MEN), więc język i przykłady powinny być szkolne i proste.
8. **Claude Code ma już tryby „ucz mnie”** (style Explanatory i Learning). Część drogi da się na nich oprzeć (to Z2, tu tylko uwaga).

## 2. Źródła

### Grupa 1: kursy i programy dla początkujących
**1. Elements of AI** — Uniwersytet Helsiński i MinnaLearn, od 2018. https://elementsofai.com
Darmowy kurs „obalający mity” o AI, bez wymagań z matematyki i programowania, własne tempo (jeden opis: ok. 25 godz.),
dostępny w językach UE. *Dla Trurla:* dowód, że laików da się uczyć bez żargonu. Nie pracuje na własnym projekcie
osoby; tę lukę może wypełnić Trurl.

**2. Google AI Essentials** — Google, Coursera. https://www.coursera.org/learn/google-introduction-to-ai
Kurs dla osób bez doświadczenia (wg opisów poniżej 5 godz.): wstęp do AI, narzędzia do pracy, pisanie poleceń,
odpowiedzialne użycie. Płatny; część opinii: „za podstawowy”. *Dla Trurla:* przykład kursu „użytkowego”;
kolejność (rozumiem → używam → odpowiedzialność) pasuje do etapów drogi.

**3. AI Fluency: Framework & Foundations** — Anthropic (z prof. Rickiem Dakanem i Josephem Fellerem), 2025. https://www.anthropic.com/ai-fluency
Ramy „4D”: Delegation (co oddać AI, a co zrobić samemu), Description (jak jasno opisać), Discernment (jak ocenić wynik),
Diligence (odpowiedzialność). Kurs 12 lekcji, ok. 3–4 godz., materiały na licencji CC BY-NC-SA 4.0 (wolno niekomercyjnie, z podaniem źródła).
*Dla Trurla:* najlepszy gotowy szkielet „świadomej pracy”; cztery „D” można zamienić na cztery nawyki w programie.

**4. AI competency framework for students** — UNESCO (aut. Fengchun Miao), 2024. https://raise.mit.edu/ai-competency-framework-for-students (kopia; oryginał w repozytorium UNESCO)
12 kompetencji w czterech obszarach (nastawienie skupione na człowieku, etyka, techniki i zastosowania, projektowanie systemów AI)
na trzech poziomach: rozumiem, stosuję, tworzę. *Dla Trurla:* gotowy podział na poziomy; pomaga opisać, „co osoba umie po etapie”.

**5. Five Big Ideas in AI** — AI4K12 (AAAI i CSTA). https://ai4k12.org/wp-content/uploads/AI4K12_Five_Big_Ideas_Poster_v2.pdf
Pięć wielkich idei dla szkół: postrzeganie, reprezentacja i rozumowanie, uczenie się, naturalna interakcja, wpływ na społeczeństwo.
*Dla Trurla:* co w szkołach uznaje się za „podstawy”. Trurl nie musi uczyć wszystkiego; wystarczą „uczenie się z danych” i „wpływ na społeczeństwo”.

**6. Do czego AI nie służy. Przewodnik dla nauczycieli** — Ministerstwo Edukacji (2. wydanie; rok do sprawdzenia). https://www.gov.pl/web/ai/do-czego-ai-nie-sluzy-przewodnik-dla-nauczycieli
Polski poradnik o ograniczeniach modeli językowych (wg wyników wyszukiwania; treści w całości nie czytałem). *Dla Trurla:* polski kontekst szkolny
i język, którym mówi się o AI w szkołach; warto dobrać do niego słownictwo.

### Grupa 2: narzędzia uczące obsługi w trakcie pracy
**7. Output styles (Explanatory i Learning)** — dokumentacja Claude Code, Anthropic. https://code.claude.com/docs/en/output-styles
Styl Explanatory dodaje wyjaśnienia „Insight” w trakcie pracy; styl Learning dodatkowo prosi osobę o napisanie części kodu.
Przełączanie przez `/config`. *Dla Trurla:* gotowy mechanizm „AI uczy, nie tylko robi”. (Szczegóły techniczne: Z2.)

**8. Guidelines for Human-AI Interaction** — Amershi i in., Microsoft Research, CHI 2019. https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/
18 zasad projektowania programów z AI w czterech fazach: na początku, w trakcie, gdy AI się myli, z czasem. Sprawdzone na 20 popularnych produktach.
*Dla Trurla:* lista kontrolna do projektu ekranów: jasno mówić, co AI umie i jak się myli, łatwo poprawiać błędy. Autorzy zaznaczają, że to nie sztywna lista.

**9. Interaktywny kurs pisania poleceń** — Anthropic (repozytorium „courses”). https://github.com/anthropics/courses
Ćwiczenia w notatnikach; wg opisów wymagają klucza API, więc nie są dla laika. *Dla Trurla:* przykład nauki przez ćwiczenia z natychmiastowym efektem,
ale też bariery wejścia: Trurl nie powinien wymagać od początkującego takich kroków.

**10. Bridging the Gulf of Envisioning** — Subramonyam, Pea, Pondoc, Agrawala, Seifert, CHI 2024. https://arxiv.org/abs/2309.14459
„Przepaść wyobraźni”: trudność w powiedzeniu AI, czego się chce, i w przewidzeniu, co zrobi (trzy luki: cel, instrukcja, możliwości; nazwy różnią się między wersjami).
*Dla Trurla:* wskazuje, **gdzie** początkujący się gubią; program powinien pomagać w stawianiu celu (pytania prowadzące, przykłady).

### Grupa 3: badania o tym, jak laicy rozumieją AI i mu ufają
**11. What is AI Literacy? Competencies and Design Considerations** — Duri Long, Brian Magerko (Georgia Tech), CHI 2020. https://aiunplugged.lmc.gatech.edu/wp-content/uploads/sites/36/2020/08/CHI-2020-AI-Literacy-Paper-Camera-Ready.pdf
Definicja „AI literacy” (rozumienie i krytyczna ocena AI) z listą kompetencji i zaleceń projektowych; wyróżnienie na CHI. *Dla Trurla:* podstawa nazwania celu programu.

**12. The Impact of Generative AI on Critical Thinking** — Lee i in. (Microsoft Research i współautorzy), CHI 2025. https://advait.org/files/lee_2025_ai_critical_thinking_survey.pdf
Ankieta 319 pracowników, 936 przykładów. Większa ufność w AI wiązała się z mniejszym myśleniem krytycznym, większa pewność siebie z większym. Dane z samooceny, nie z pomiaru.
*Dla Trurla:* argument za budowaniem pewności siebie człowieka i nawyku weryfikacji.

**13. Generative AI Without Guardrails Can Harm Learning** — Bastani i in., PNAS 2025 (wersja wstępna: SSRN). https://papers.ssrn.com/abstract=4895486
Eksperyment w jednym tureckim liceum, prawie 1000 uczniów. W ćwiczeniach AI pomagało, ale po jego odebraniu grupa z „gołym” czatem wypadła o 17% gorzej niż kontrolna;
wersja „korepetytor” (podpowiedzi zamiast gotowca) wypadła tak jak kontrolna. Uczniowie przeceniali, ile się nauczyli. Jedna szkoła, matematyka.
*Dla Trurla:* mocny powód, by **nie dawać gotowców** tam, gdzie celem jest nauka.

**14. To Trust or to Think** — Buçinca, Malaya, Gajos, CSCW 2021. https://arxiv.org/abs/2102.09692
199 osób. „Wymuszacze myślenia” (np. najpierw własna odpowiedź, potem podpowiedź AI) zmniejszały ślepe poleganie na AI lepiej niż same wyjaśnienia,
ale ludzie oceniali je najgorzej, a zyskali głównie ci, którzy lubią myśleć. *Dla Trurla:* zachęcać do własnej próby przed odpowiedzią AI, z umiarem.

**15. Navigating the Jagged Technological Frontier** — Dell'Acqua i in., 2023 (później w *Organization Science*). https://papers.ssrn.com/abstract=4573321
758 konsultantów BCG. Przy zadaniach „w zasięgu” AI byli szybsi i lepsi; przy zadaniu spoza zasięgu o 19% rzadziej mieli poprawny wynik, a ich uzasadnienia brzmiały przekonująco.
Jedna firma, model GPT-4 z 2023 r. *Dla Trurla:* obraz „poszarpanej granicy” (AI raz świetne, raz nie) jest prostym wytłumaczeniem, czemu trzeba **testować**, a nie zakładać.

**16. Generatywna sztuczna inteligencja w polskiej szkole** — NASK (red. Jacek Pyżalski), 2025. https://cyberprofilaktyka.pl/publikacje/Raport-generatywnaAI.pdf
Badanie nauczycieli klas 4–8: główne motywacje to oszczędność czasu (55%) i ciekawość (51%) (liczby z omówienia w wynikach wyszukiwania, nie z pełnego raportu).
*Dla Trurla:* polski odbiorca zaczyna od „oszczędzę czas”, więc droga musi szybko pokazać też korzyść.

### Grupa 4: nauka przez doświadczenie
**17. Kolb: cykl uczenia się z doświadczenia** (1984); omówienie: Simply Psychology. https://www.simplypsychology.org/learning-kolb.html
Cztery kroki: doświadczenie → refleksja → wniosek → próba; uczący się wraca do początku z nową wiedzą. Model bywa krytykowany jako uproszczony. (Źródło wtórne, nie sama książka.)
*Dla Trurla:* gotowy rytm ćwiczenia: zrób, przyjrzyj się, wyciągnij zasadę, spróbuj inaczej.

**18. The Role of Tutoring in Problem Solving** — Wood, Bruner, Ross, *Journal of Child Psychology and Psychiatry*, 1976. https://pubmed.ncbi.nlm.nih.gov/932126/
Początek pojęcia „rusztowania” (scaffolding): tymczasowa pomoc, która upraszcza zadanie, utrzymuje cel i z czasem znika. Pełnego tekstu nie czytałem; cechy rusztowania pochodzą z opracowań.
*Dla Trurla:* Trurl ma pomagać więcej na początku i **z czasem się wycofywać**; to sedno drogi.

**19. Project-based learning** — Krajcik i Blumenfeld, w: *Cambridge Handbook of the Learning Sciences*, 2006. https://www.cambridge.org/core/books/cambridge-handbook-of-the-learning-sciences/projectbased-learning/355AA45D92D7FCD5D312FD1C343FDBB2
Rozdział o nauce przez prawdziwy projekt. Widziałem tylko stronę wydawcy, treści nie czytałem. *Dla Trurla:* uzasadnienie zasady „jeden projekt od początku do końca”.

Razem: **19 źródeł** (grupa 1: 6, grupa 2: 4, grupa 3: 6, grupa 4: 3).

## 3. Wnioski

**Częste błędy początkujących**
- Traktowanie odpowiedzi jak prawdy, brak sprawdzania (Lee, Dell'Acqua).
- Niejasny cel i polecenia „na hasło” (Subramonyam).
- Przecenianie, ile się nauczyli, bo AI zrobiło za nich (Bastani).
- Oddawanie AI także tego, co powinni zrobić sami (ramy AI Fluency: Delegation).
- Używanie AI tam, gdzie jest słabe, bo jego granica możliwości jest nierówna (Dell'Acqua).

**Co działa we wdrażaniu**
- Krótkie, praktyczne ćwiczenia na własnym przykładzie, nie sam wykład (Kolb, nauka projektowa).
- Prosty wspólny szkielet: cel → polecenie → ocena → odpowiedzialność (AI Fluency, UNESCO).
- Wsparcie, które z czasem znika, i „najpierw spróbuj sam” (rusztowanie, Buçinca, Bastani).
- Tryb, w którym AI tłumaczy i podpowiada, zamiast tylko robić (Claude Code Learning/Explanatory; „korepetytor” u Bastani).
- Szczerość programu o tym, kiedy AI bywa w błędzie (Amershi).

**Co mówią badania o zaufaniu do AI**
- Większe zaufanie do AI wiąże się z mniejszym myśleniem krytycznym; większa wiara w siebie z większym (Lee; dane z samooceny).
- Przekonujący ton to nie dowód poprawności (Dell'Acqua).
- Wymuszone myślenie pomaga, lecz jest niepopularne (Buçinca).
- Ograniczenia: wiele badań dotyczy dorosłych, jednej szkoły albo jednego modelu z 2023 r.; modele się zmieniają.

## 4. Droga: trzy warianty

W każdym wariancie osoba pracuje nad **jednym swoim projektem** (np. plan lekcji, ulotka, mała gra), a Trurl prowadzi ją przez kroki.
„Po czym poznać” to rzecz widoczna w projekcie.

### Wariant A: „Szybka droga” (3 etapy, ok. 1–2 godz.)
| Etap | Co osoba umie po etapie | Ćwiczenie w Trurlu | Po czym poznać, że idzie dalej |
|---|---|---|---|
| 1. Cel | Powiedzieć w 2–3 zdaniach, co chce osiągnąć i dla kogo | Trurl zadaje pytania, osoba zapisuje cel projektu | Cel ma „dla kogo” i „po czym poznam, że gotowe” |
| 2. Zrób i sprawdź | Poprosić AI o wynik i wskazać w nim co najmniej 2 rzeczy do sprawdzenia | AI robi pierwszą wersję; Trurl prosi o listę „co sprawdzę” | Osoba sprawdziła minimum 2 fakty lub fragmenty |
| 3. Decyzja | Zdecydować, co zostaje, a co poprawia, i powiedzieć dlaczego | Osoba wybiera wersję i zapisuje uzasadnienie | Jest zapisana decyzja z powodem, nie samo „może być” |

**Lepszy dla:** osób z małą ilością czasu (jedna lekcja, pokaz), pierwszego kontaktu. **Ryzyko:** płytkie nawyki, brak ćwiczenia z błędami AI.

### Wariant B: „Cztery nawyki” (5 etapów, ok. 4–6 godz., kilka sesji)
Oparty na ramach 4D (AI Fluency) i cyklu Kolba.
| Etap | Co osoba umie po etapie | Ćwiczenie w Trurlu | Po czym poznać |
|---|---|---|---|
| 1. Poznaję AI | Wyjaśnić własnymi słowami, że AI może się mylić i dlaczego | Krótki test „AI mówi pewnie, ale…”: osoba znajduje błąd w odpowiedzi | Sama wskazała błąd i jego przyczynę |
| 2. Cel i podział pracy | Wybrać, co zrobi AI, a co ona sama | Dzieli projekt na części: „AI / ja / razem” | Każda część ma uzasadnienie |
| 3. Opis | Dać AI jasne polecenie z celem, odbiorcą i formą | Pisanie polecenia, porównanie dwóch wersji i ich wyników | Druga wersja daje lepszy wynik i wie dlaczego |
| 4. Ocena | Sprawdzić wynik: fakty, sens, przydatność | Lista „co sprawdzę”, sprawdzanie w innym źródle | Poprawiła co najmniej jeden błąd, którego AI nie zauważyło |
| 5. Odpowiedzialność | Powiedzieć, gdzie i jak użyła AI, i wziąć odpowiedzialność za wynik | Dopisanie „jak powstało” do projektu | Projekt ma notatkę o użyciu AI i podpis autora |

**Lepszy dla:** uczniów i dorosłych, którzy chcą się naprawdę nauczyć; szkoły (pasuje do poziomów UNESCO). **Ryzyko:** wymaga czasu i motywacji; część osób odpadnie przy etapach 3–4.

### Wariant C: „Odchodzący pomocnik” (rusztowanie, 4 poziomy samodzielności, tygodnie)
Ta sama treść co B, ale **zmienia się to, ile Trurl robi za osobę**: najpierw prowadzi krok po kroku, potem tylko pyta, na końcu milczy i podsumowuje.
| Poziom | Co osoba umie po poziomie | Ćwiczenie w Trurlu | Po czym poznać |
|---|---|---|---|
| 1. Prowadzę za rękę | Przejść cały projekt, wiedząc, jaki jest kolejny krok | Trurl podaje szablon kroków i przykłady | Projekt ukończony, osoba nazywa etapy |
| 2. Podpowiadam | Samodzielnie ułożyć plan i polecenia | Trurl pyta „co dalej?” zamiast podawać plan | Plan jest jej, nie szablonu |
| 3. Pytam | Ocenić wynik bez listy; Trurl zadaje tylko pytania kontrolne („skąd to wiesz?”) | „Najpierw spróbuj sam, potem AI” (Buçinca) | Znajduje błędy, zanim zapyta Trurla |
| 4. Obserwuję | Poprowadzić nowy projekt samodzielnie i uzasadnić decyzje | Nowy projekt bez podpowiedzi; Trurl tylko podsumowuje | Podsumowanie decyzji napisane przez osobę |

**Lepszy dla:** długiego użycia (klasa przez semestr, osoby wracające do Trurla); najwierniejszy ideałowi „świadomej pracy”.
**Ryzyko:** najtrudniejszy w budowie (Trurl musi rozpoznać poziom), długo do pierwszego efektu.

## 5. Rekomendacja i pytania

**Rekomendacja: wariant B jako rdzeń, z elementami C (stopniowe wycofywanie się Trurla) w następnych wersjach, a wariant A jako „szybki start” na pierwszą godzinę.**
B ma jasny szkielet (cztery nawyki, zbieżne z kursem Anthropic i UNESCO), a każdy etap daje coś widocznego w projekcie
i odpowiada na najczęstsze błędy z badań: brak sprawdzania i niejasny cel. Rusztowanie z C odpowiada na wniosek, że gotowe odpowiedzi szkodzą nauce (Bastani),
a „najpierw spróbuj sam” ogranicza ślepe zaufanie (Buçinca); wprowadzać je stopniowo, bo bywa niepopularne.
A (to pierwsze trzy etapy B w skrócie) pozwala nauczycielom zacząć od razu.

**Pytania do szefa**
1. Czy droga ma być jedna (B ze skrótem A), czy dwie osobne ścieżki (krótka i pełna)?
2. Czy nazwy etapów oprzeć na czterech „D” z kursu Anthropic (licencja CC BY-NC-SA, niekomercyjnie, z podaniem źródła), czy dać własne, polskie?
3. Ile „wymuszania” (np. najpierw własna próba) akceptujesz, skoro ludzie tego nie lubią?
4. Czy Trurl ma w pierwszej wersji sam rozpoznawać poziom osoby (wariant C), czy wystarczy wybór osoby („jestem początkujący” / „chcę szybciej”)?
