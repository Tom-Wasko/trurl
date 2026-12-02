"""Automatyczna próba Trurla: symulowany uczeń wpisuje „trurl” i „dalej”.
Uruchom: python -X utf8 testy/symulacja.py  (folder próby: _robocze/symulacja, kasowany na starcie)."""
import json, shutil, subprocess, sys, pathlib

REPO = pathlib.Path(__file__).resolve().parent.parent
FOLDER = REPO / '_robocze' / 'symulacja'
PLUGIN = str(REPO / 'plugin')
UCZEN = [
    'trurl',
    'Chcę zrobić stronę z poradnikami dla młodych, jak załatwić sprawy dorosłego życia.',
    'Dla uczniów 15-20 lat. Najważniejsze: proste instrukcje krok po kroku. Klimat: jasny i przyjazny.',
    'Cel: strona, na której młody człowiek w 5 minut znajdzie prostą instrukcję jednej dorosłej sprawy.',
    'Gotowe, gdy: jest strona główna, są 2 poradniki krok po kroku, działa na telefonie, teksty są proste.',
    'Lista zadań pasuje, zapisz pliki i zrób szkic. Nie otwieraj przeglądarki.',
    'Szkic to dobry początek.',
    'dalej',
    'Nie mam własnego pomysłu. Biorę opcję, którą polecasz, bo wydaje się najbardziej przydatna. Zrób zadanie. Nie otwieraj przeglądarki, tylko powiedz, co sprawdzić.',
    'Tak, biorę opcję numer 1 (polecaną), bo jest najbardziej przydatna. Wykonaj zadanie teraz. Nie otwieraj przeglądarki, tylko powiedz, co sprawdzić.',
    'Sprawdziłem, jest dobrze, zaliczam.',
]

def tura(tekst, sesja):
    cmd = ['claude', '-p', tekst, '--plugin-dir', PLUGIN, '--output-format', 'json',
           '--permission-mode', 'acceptEdits', '--allowedTools', 'Read Write Edit Glob Grep']
    if sesja:
        cmd += ['--resume', sesja]
    w = subprocess.run(cmd, cwd=FOLDER, capture_output=True, text=True, encoding='utf-8', timeout=600)
    try:
        dane = json.loads(w.stdout)
    except json.JSONDecodeError:
        print('BŁĄD:', w.stdout[-500:], w.stderr[-500:]); sys.exit(1)
    return dane.get('session_id'), dane.get('result', '')

def main():
    shutil.rmtree(FOLDER, ignore_errors=True); FOLDER.mkdir(parents=True)
    log, sesja = [], None
    for i, tekst in enumerate(UCZEN, 1):
        sesja, odp = tura(tekst, sesja)
        log.append(f'## {i}. Uczeń\n{tekst}\n\n### Trurl\n{odp}\n')
        print(f'[{i}/{len(UCZEN)}] {tekst[:40]}… → {odp[:80]!r}')
    (FOLDER.parent / 'symulacja-rozmowa.md').write_text('\n'.join(log), encoding='utf-8')
    wynik = []
    for plik in ['trurl/plan.md', 'trurl/zadania.md', 'trurl/decyzje.md', 'trurl/stan.json', 'index.html']:
        wynik.append((plik, (FOLDER / plik).exists()))
    stan = json.loads((FOLDER / 'trurl/stan.json').read_text(encoding='utf-8')) if wynik[3][1] else {}
    zad = (FOLDER / 'trurl/zadania.md').read_text(encoding='utf-8') if wynik[1][1] else ''
    wynik.append(('etap Budowa lub dalej', stan.get('etap') in ('Budowa', 'Sprawdzenie', 'Gotowe')))
    wynik.append(('co najmniej 1 zadanie odhaczone', '- [x]' in zad.lower()))
    for nazwa, ok in wynik:
        print(('OK   ' if ok else 'BRAK ') + nazwa)
    print(f'{sum(ok for _, ok in wynik)}/{len(wynik)} sprawdzeń; rozmowa: _robocze/symulacja-rozmowa.md')
    sys.exit(0 if all(ok for _, ok in wynik) else 1)

if __name__ == '__main__':
    main()
