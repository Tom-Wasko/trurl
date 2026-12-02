# Prototyp: Claude Code + dodatki

Folder projektu z własnym `.claude/`. Nic nie zmienia globalnych ustawień (`~/.claude/`).

## Co jest w środku
- `.claude/settings.json`: włącza styl „Trurl”, pasek stanu i własne słowa przy czekaniu.
- `.claude/output-styles/trurl.md`: styl odpowiedzi po polsku, który prowadzi przez 5 etapów i pyta zamiast wyręczać.
- `.claude/pasek.js`: pasek stanu z etapem (lawenda i krem). Etap bierze z `.trurl/etap.txt`.
- `.claude/skills/cel`, `.claude/skills/sprawdz`: polecenia `/cel` i `/sprawdz`.
- `mod-trurl/`: mod (plugin) z poleceniem `/trurl`, który otwiera panel z listą etapów. Wymaga Claude Code 2.1.287+.

## Jak uruchomić
1. W terminalu: `cd prototypy/claude-code`, potem `claude` (do paska potrzebny jest Node.js).
2. Zaufaj folderowi. Styl „Trurl” i pasek włączą się z `.claude/settings.json`.
3. Napisz `/cel` albo `/sprawdz`. Etap zmienisz, wpisując liczbę 1–5 w `.trurl/etap.txt`.
4. Mod: `claude --plugin-dir ./mod-trurl`, potem `/trurl`.

## Test paska bez Claude Code
`echo '{}' | node .claude/pasek.js`

## Co sprawdzone, a co nie
- Pasek: sprawdzony skryptem (polecenie wyżej).
- Styl, polecenia, wygląd w prawdziwej sesji i mod: **niesprawdzone w działaniu** (sesja w tle nie ma interaktywnego terminala).
  Zapisane według dokumentacji, odnośniki w `dokumentacja/wiedza/interfejs.md`.
- Kolory paska to 256-kolorowy ANSI (dokumentacja opisuje kody ANSI; kolorów RGB nie opisuje).
