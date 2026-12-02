# Research: droga od „magicznego pudełka” do świadomej pracy z AI

Podróż 01, wątek research. Data: 2026-12-02. Raport po polsku; źródła głównie angielskie i dwa polskie.

**Uwaga o rzetelności (poprawka 1, 2026-12-02):** źródła najpierw znalazłem wyszukiwarką, potem otwierałem je przez
agenta `web-fetch`. **Otwarte i sprawdzone: 15 z 19** (nr 1, 2, 3, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17; przy nr 13 tylko streszczenie, przy nr 17 część strony).
**Nie udało się otworzyć: 4** (nr 4, 11, 18, 19: błędy 404, 403, 500 albo strona bez treści). Ich opis pochodzi z wyników wyszukiwania i jest oznaczony „(nie otwarte)”.
Poprawki względem pierwszej wersji: liczby NASK (55% i 51%) okazały się cytatem z innego badania, a nie wynikiem NASK; poradnik MEN pochodzi z 2023 r.;
repozytorium kursów Anthropic jest zarchiwizowane; stan stron z 2026-12-02.

## 1. Najważniejsze (co z tego wynika dla Trurla)
1. **AI się myli, a laik tego nie widzi.** Im bardziej ktoś ufa AI, tym mniej myśli krytycznie (Lee 2025), a AI brzmi
   przekonująco także wtedy, gdy się myli (Dell'Acqua 2023). Trurl musi uczyć *sprawdzania*, nie tylko pytania.
2. **Podawanie gotowych odpowiedzi szkodzi nauce.** Uczniowie z „gołym” czatem wypadli na egzaminie gorzej niż ci bez AI;
   wersja z podpowiedziami zamiast gotowca w dużej mierze łagodziła szkody (Bastani 2025). Trurl ma prowadzić, nie wyręczać.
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
*(otwarte)* Darmowy kurs „Introduction to AI”, „bez skomplikowanej matematyki i programowania”, we własnym tempie (strona nie podaje liczby godzin).
Współpraca MinnaLearn i uniwersytetu zaczęła się wiosną 2018. Wersje w językach UE (strona cytuje o tym ministra, listy języków nie podaje). *Dla Trurla:* dowód, że laików da się uczyć bez żargonu. Nie pracuje na własnym projekcie
osoby; tę lukę może wypełnić Trurl.

**2. Introduction to AI (część Google AI Essentials)** — Google Career Certificates, Coursera. https://www.coursera.org/learn/google-introduction-to-ai
*(otwarte)* Kurs dla początkujących, 4 moduły: wprowadzenie, jak działa AI, AI w pracy, powtórka. Nagłówek podaje „1 godzina”, a czasy modułów
sumują się do 86 minut. Zapis bezpłatny, certyfikat płatny; ocena 4,8 (ok. 13,7 tys. opinii); 17 wersji językowych. (Cały zestaw AI Essentials z pisaniem poleceń i odpowiedzialnym użyciem: wg wyników wyszukiwania, tej strony nie otwierałem.)
*Dla Trurla:* przykład kursu „użytkowego”; kolejność (rozumiem → używam → odpowiedzialność) pasuje do etapów drogi.

**3. AI Fluency: Framework & Foundations** — Anthropic (Rick Dakan, Ringling College of Art and Design, i Joseph Feller, University College Cork), 2025. https://academy.claude.com/courses/ai-fluency-framework-foundations
*(otwarte)* Ramy „4D”: Delegation (co oddać AI, a co zrobić samemu), Description (jak jasno opisać), Discernment (jak ocenić wynik),
Diligence (odpowiedzialność). Kurs: 14 lekcji, 4 godziny, quiz i odznaka (wcześniejsze opisy mówiły o 12 lekcjach i 3–4 godz.; strona kursu podaje 14 i 4). Materiały na licencji CC BY-NC-SA 4.0 (wolno niekomercyjnie, z podaniem źródła; bez zmian na tej samej licencji).
*Dla Trurla:* najlepszy gotowy szkielet „świadomej pracy”; cztery „D” można zamienić na cztery nawyki w programie.

**4. AI competency framework for students** — UNESCO (aut. Fengchun Miao), 2024. https://unesdoc.unesco.org/ark:/48223/pf0000391105 *(nie otwarte: błąd 403; kopia na raise.mit.edu zwraca 404)*
Wg wyników wyszukiwania: 12 kompetencji w czterech obszarach (nastawienie skupione na człowieku, etyka, techniki i zastosowania, projektowanie systemów AI)
na trzech poziomach: rozumiem, stosuję, tworzę. *Dla Trurla:* gotowy podział na poziomy; pomaga opisać, „co osoba umie po etapie”.

**5. Five Big Ideas in AI** — AI4K12 (AAAI i CSTA), plakat v2 z grudnia 2023. https://ai4k12.org/wp-content/uploads/AI4K12_Five_Big_Ideas_Poster_v2.pdf
*(otwarte)* Pięć wielkich idei dla szkół: postrzeganie, reprezentacja i rozumowanie, uczenie się, naturalna interakcja, wpływ na społeczeństwo.
*Dla Trurla:* co w szkołach uznaje się za „podstawy”. Trurl nie musi uczyć wszystkiego; wystarczą „uczenie się z danych” i „wpływ na społeczeństwo”.

**6. Do czego AI nie służy. Przewodnik dla nauczycieli** — Ministerstwo Edukacji i Nauki (grupa robocza „AI w edukacji”), strona z 11.12.2023. https://www.gov.pl/web/ai/do-czego-ai-nie-sluzy-przewodnik-dla-nauczycieli
*(otwarta strona poradnika; samego pliku PDF nie czytałem)* Polski poradnik po „Chat GPT w szkole. Szanse i zagrożenia” (lipiec 2023). Według strony omawia kreatywność dużych modeli językowych, kwestie etyczne,
wskazówki dla nauczycieli i zagrożenia wdrażania AI w szkole; wspomina „model 4K” (kreatywność, komunikacja, krytyczne myślenie, kooperacja). Treści: CC BY-SA 4.0.
*Dla Trurla:* polski kontekst szkolny i słownictwo; „4K” to polski odpowiednik rozmowy o umiejętnościach przyszłości, warto dobrać do niego język.

### Grupa 2: narzędzia uczące obsługi w trakcie pracy
**7. Output styles (Explanatory i Learning)** — dokumentacja Claude Code, Anthropic. https://code.claude.com/docs/en/output-styles
*(otwarte)* Poza stylem domyślnym są cztery: Proactive, Concise, Explanatory, Learning. Explanatory dodaje krótkie bloki „Insight” wyjaśniające wybory;
Learning robi to samo i prosi osobę o napisanie fragmentów kodu (znacznik `TODO(human)`). Przełączanie: `/output-style <styl>` albo `/config` → Output style,
albo pole `outputStyle` w ustawieniach; strona podaje wymaganie nowszej wersji Claude Code. *Dla Trurla:* gotowy mechanizm „AI uczy, nie tylko robi”. (Szczegóły techniczne: Z2.)

**8. Guidelines for Human-AI Interaction** — Amershi i in., Microsoft Research, CHI 2019. https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/
*(otwarte)* 13 autorów (m.in. Saleema Amershi, Eric Horvitz), maj 2019, wyróżnienie na CHI. 18 zasad projektowania programów z AI, sprawdzonych na 20 popularnych produktach z 49 projektantami.
Podział na cztery fazy (na początku, w trakcie, gdy AI się myli, z czasem) pochodzi z wyników wyszukiwania; strona publikacji go nie podaje.
*Dla Trurla:* lista kontrolna do projektu ekranów: jasno mówić, co AI umie i jak się myli, łatwo poprawiać błędy. Autorzy zaznaczają, że to nie sztywna lista.

**9. Kursy Anthropic (repozytorium „courses”)** — Anthropic. https://github.com/anthropics/courses
*(otwarte)* Pięć kursów, m.in. interaktywny kurs pisania poleceń; repozytorium zarchiwizowane (tylko do odczytu od 15.09.2026). Kursy używają SDK Claude i uczą zdobycia klucza API,
więc nie są dla laika i wiążą się z kosztami API (strona zaleca tani model, by ograniczyć koszty). *Dla Trurla:* przykład nauki przez ćwiczenia z natychmiastowym efektem,
ale też bariery wejścia: Trurl nie powinien wymagać od początkującego takich kroków.

**10. Bridging the Gulf of Envisioning** — Subramonyam, Pea, Pondoc, Agrawala, Seifert, CHI 2024. https://arxiv.org/abs/2309.14459
*(otwarte, arXiv: wersje z 09.2023 i 03.2024; strona nie wymienia CHI 2024, informacja o CHI pochodzi z wyników wyszukiwania)*
„Przepaść wyobraźni”: trzy rozbieżności, w których gubi się użytkownik: czy model w ogóle potrafi wykonać zadanie, jak go poinstruować i jak ocenić, czy wynik spełnia cel.
*Dla Trurla:* wskazuje, **gdzie** początkujący się gubią; program powinien pomagać w stawianiu celu (pytania prowadzące, przykłady).

### Grupa 3: badania o tym, jak laicy rozumieją AI i mu ufają
**11. What is AI Literacy? Competencies and Design Considerations** — Duri Long, Brian Magerko (Georgia Tech), CHI 2020. https://aiunplugged.lmc.gatech.edu/wp-content/uploads/sites/36/2020/08/CHI-2020-AI-Literacy-Paper-Camera-Ready.pdf
*(nie otwarte: serwer PDF nie odpowiedział; opis z wyników wyszukiwania)* Definicja „AI literacy” (rozumienie i krytyczna ocena AI) z listą kompetencji i zaleceń projektowych; wyróżnienie na CHI. *Dla Trurla:* podstawa nazwania celu programu.

**12. The Impact of Generative AI on Critical Thinking** — Hao-Ping Lee (Carnegie Mellon) z zespołem Microsoft Research Cambridge (Sarkar, Tankelevitch, Drosos, Rintel i in.), CHI 2025. https://advait.org/files/lee_2025_ai_critical_thinking_survey.pdf
*(otwarte, pełny tekst)* Ankieta 319 pracowników umysłowych, 936 przykładów. Większa ufność w AI wiązała się z mniejszym myśleniem krytycznym, większa pewność siebie z większym. Dane z samooceny, nie z pomiaru.
*Dla Trurla:* argument za budowaniem pewności siebie człowieka i nawyku weryfikacji.

**13. Generative AI Without Guardrails Can Harm Learning** — Bastani i in., PNAS 2025 (wersja wstępna: SSRN). https://papers.ssrn.com/abstract=4895486
*(otwarte tylko streszczenie, przez RePEc; PNAS 2025, tom 122(26); autorzy: H. Bastani, O. Bastani, A. Sungu, H. Ge, Ö. Kabakçı, R. Mariman. Link SSRN zwraca 403)*
Eksperyment z liceistami na matematyce, prawie 1000 uczniów. Po odebraniu dostępu grupa z „gołym” czatem miała o 17% niższe oceny niż ci, którzy nigdy go nie mieli;
zabezpieczenia wersji „korepetytor” (podpowiedzi zamiast gotowca) w dużej mierze to złagodziły. Że uczniowie przeceniali swoją naukę i że chodziło o jedną szkołę w Turcji, podają
wyniki wyszukiwania, nie streszczenie. Zbadano matematykę.
*Dla Trurla:* mocny powód, by **nie dawać gotowców** tam, gdzie celem jest nauka.

**14. To Trust or to Think** — Buçinca, Malaya, Gajos, CSCW 2021. https://arxiv.org/abs/2102.09692
*(otwarte, arXiv, luty 2021; konferencja CSCW 2021 wg wyników wyszukiwania i DOI)* 199 osób. „Wymuszacze myślenia” (np. najpierw własna odpowiedź, potem podpowiedź AI) zmniejszały ślepe poleganie na AI lepiej niż same wyjaśnienia,
ale ludzie oceniali je najgorzej, a zyskali głównie ci, którzy lubią myśleć. *Dla Trurla:* zachęcać do własnej próby przed odpowiedzią AI, z umiarem.

**15. Navigating the Jagged Technological Frontier** — Dell'Acqua, McFowland, Mollick, Lifshitz-Assaf, Kellogg, Rajendran, Krayer, Candelon, Lakhani (Harvard Business School, Wharton, MIT Sloan, Warwick, BCG), roboczy raport HBS 24-013, 2023. https://papers.ssrn.com/abstract=4573321 (czytałem kopię PDF na mitsloan.mit.edu)
*(otwarte, pełny tekst)* 758 konsultantów BCG (ok. 7% konsultantów na tym poziomie). Przy 18 zadaniach „w zasięgu” AI byli o 12,2% skuteczniejsi i o 25,1% szybsi, z lepszą jakością (ponad 40%);
przy zadaniu spoza zasięgu o **19 punktów procentowych** rzadziej mieli poprawny wynik (84,5% w grupie bez AI; 60% i 70% w grupach z AI), a jakość ich uzasadnień oceniano wyżej. (Uwaga: wersja robocza, nie po recenzji; późniejsza wersja w *Organization Science* wg wyników wyszukiwania.)
Jedna firma, model GPT-4 z 2023 r. *Dla Trurla:* obraz „poszarpanej granicy” (AI raz świetne, raz nie) jest prostym wytłumaczeniem, czemu trzeba **testować**, a nie zakładać.

**16. Generatywna sztuczna inteligencja w polskiej szkole** — NASK (red. Jacek Pyżalski), 2025. https://cyberprofilaktyka.pl/publikacje/Raport-generatywnaAI.pdf
*(otwarte, pełny tekst)* NASK – Państwowy Instytut Badawczy, red. nauk. Jacek Pyżalski (UAM), 2025. Wywiady z 20 nauczycielami intensywnie używającymi AI w szkołach podstawowych
oraz badanie ankietowe na reprezentatywnej próbie 995 nauczycieli klas 4–8. Autorzy podkreślają, że temat jest nowy, a badania mają charakter wstępny. Z wywiadów: barierą bywa brak dostępu do narzędzi
i niepewność co do wpływu AI na nauczanie. Ankieta: ok. 55–57% nauczycieli nie używało generatywnej AI prywatnie (kobiety 57%, mężczyźni 55%).
**Poprawka:** „55% oszczędność czasu i 51% ciekawość”, które podałem wcześniej jako wynik NASK, to w raporcie cytat z innego badania (Skjuve i in. 2024, wcześni użytkownicy ChatGPT), a nie wyniki nauczycieli.
*Dla Trurla:* polski nauczyciel często dopiero zaczyna i potrzebuje prostego wejścia oraz jasnej informacji o ograniczeniach AI.

### Grupa 4: nauka przez doświadczenie
**17. Kolb: cykl uczenia się z doświadczenia** (książka 1984; Inwentarz Stylów Uczenia się 1976); omówienie: Saul McLeod, Simply Psychology. https://www.simplypsychology.org/learning-kolb.html
*(otwarte, źródło wtórne; druga połowa strony przeczytana tylko w streszczeniu)* Cztery kroki: konkretne doświadczenie → refleksja → pojęcia → aktywne próby; uczący się wraca do początku z nową wiedzą.
Krytyka na stronie: cykl zbyt liniowy, pomija kontekst społeczny i kulturowy, słabe dowody na „style uczenia się”.
*Dla Trurla:* gotowy rytm ćwiczenia: zrób, przyjrzyj się, wyciągnij zasadę, spróbuj inaczej.

**18. The Role of Tutoring in Problem Solving** — Wood, Bruner, Ross, *Journal of Child Psychology and Psychiatry*, 1976. https://pubmed.ncbi.nlm.nih.gov/932126/
*(nie otwarte: PubMed wymaga ciasteczek; potwierdzono tylko cytowanie: tom 17, s. 89–100, 1976, na stronie historycznej buffalo.edu o rusztowaniu)*
Początek pojęcia „rusztowania” (scaffolding): tymczasowa pomoc dorosłego. Wg opracowania: pozyskanie zainteresowania, ograniczenie wyborów, utrzymanie celu, podkreślenie kluczowych elementów, kontrola frustracji, pokazanie sposobu działania. Cechy z opracowań, nie z samego artykułu.
*Dla Trurla:* Trurl ma pomagać więcej na początku i **z czasem się wycofywać**; to sedno drogi.

**19. Project-based learning** — Krajcik i Blumenfeld, w: *Cambridge Handbook of the Learning Sciences*, 2006. https://www.cambridge.org/core/books/cambridge-handbook-of-the-learning-sciences/projectbased-learning/355AA45D92D7FCD5D312FD1C343FDBB2
*(nie otwarte: serwer wydawcy zwrócił błąd 500; opis z wyników wyszukiwania)* Rozdział o nauce przez prawdziwy projekt. *Dla Trurla:* uzasadnienie zasady „jeden projekt od początku do końca”.

Razem: **19 źródeł** (grupa 1: 6, grupa 2: 4, grupa 3: 6, grupa 4: 3).

## 3. Wnioski

**Częste błędy początkujących**
- Traktowanie odpowiedzi jak prawdy, brak sprawdzania (Lee, Dell'Acqua).
- Niejasny cel i polecenia „na hasło” (Subramonyam).
- Poleganie na AI zamiast własnej nauki: po odebraniu AI wyniki spadają (Bastani; przecenianie własnej nauki tylko wg wyników wyszukiwania).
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
- Ograniczenia: wiele badań dotyczy dorosłych, jednej firmy, jednego przedmiotu albo jednego modelu z 2023 r.; modele się zmieniają.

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
