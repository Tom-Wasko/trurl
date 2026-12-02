# Prototyp: własna aplikacja (lokalna strona)

Najmniejszy szkic: strona z czatem i paskiem etapów w lawendzie i kremie (jasny i ciemny motyw według ustawień systemu).

## Jak uruchomić
Potrzebny Node.js 18+. Bez instalowania czegokolwiek:
```
cd prototypy/aplikacja
node serwer.js
```
Otwórz http://localhost:3000.

## Co pokazuje
Pasek 5 etapów drogi (aktualny wyróżniony), okno rozmowy, pole pisania. Odpowiedzi są **na niby** (3 zdania w kółko),
a etap przesuwa się co 3 odpowiedzi, żeby pokazać pasek.

## Tryb prawdziwy (niesprawdzony)
Kod w `serwer.js` wywołuje Agent SDK, gdy ustawisz `TRURL_PRAWDZIWY=1`, zainstalujesz `npm i @anthropic-ai/claude-agent-sdk`
i ustawisz `ANTHROPIC_API_KEY`. **Nie uruchomiony**: nie mam klucza API, a z sesji w tle nie ma sieci. Brakuje też: pamięci
rozmowy między wiadomościami, strumieniowania odpowiedzi, prowadzenia etapami (styl „Trurl”) i prawdziwego wykrywania etapu.
