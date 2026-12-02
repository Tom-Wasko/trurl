// Czyste funkcje: czytanie plików ucznia i składanie tekstów. Bez Claude Code i bez Node,
// więc ten sam plik działa w modzie i w teście (testy/pasek.mjs).

export const ETAPY = ['Pomysł', 'Plan', 'Budowa', 'Sprawdzenie', 'Gotowe']

export const PLIKI = {
  plan: 'trurl/plan.md',
  zadania: 'trurl/zadania.md',
  stan: 'trurl/stan.json',
}

// Linie z kratką: "- [ ] tekst" albo "- [x] tekst".
export function pozycje(tekst) {
  const wynik = []
  for (const linia of String(tekst || '').split(/\r?\n/)) {
    const m = linia.match(/^\s*[-*]\s*\[([ xX])\]\s*(.+?)\s*$/)
    if (m) wynik.push({ tekst: m[2], gotowe: m[1] !== ' ' })
  }
  return wynik
}

// Treść sekcji "## Nazwa" do następnego nagłówka.
function sekcja(tekst, nazwa) {
  const linie = String(tekst || '').split(/\r?\n/)
  const start = linie.findIndex(l => new RegExp('^#+\\s*' + nazwa, 'i').test(l.trim()))
  if (start < 0) return ''
  const reszta = linie.slice(start + 1)
  const koniec = reszta.findIndex(l => /^#+\s/.test(l))
  return (koniec < 0 ? reszta : reszta.slice(0, koniec)).join('\n')
}

export function czytajCel(plan) {
  const zSekcji = sekcja(plan, 'Cel\\b').split('\n').map(l => l.trim()).find(Boolean)
  const zLinii = String(plan || '').match(/^Cel:\s*(.+)$/im)?.[1]
  return String(zSekcji || zLinii || '').trim().replace(/\.$/, '')
}

export function czytajKryteria(plan) {
  return pozycje(sekcja(plan, 'Kiedy gotowe'))
}

export function czytajStan(json) {
  try {
    const s = JSON.parse(String(json || '').replace(/^﻿/, ''))
    return { etap: typeof s.etap === 'string' ? s.etap : 'Pomysł', pomoc: Number(s.pomoc) || 0 }
  } catch {
    return { etap: 'Pomysł', pomoc: 0 }
  }
}

// Z trzech tekstów (brak pliku = null) robi obraz projektu; null, gdy projektu nie ma.
export function projekt({ plan, zadania, stan }) {
  if (plan == null) return null
  const { etap, pomoc } = czytajStan(stan)
  return {
    cel: czytajCel(plan),
    kryteria: czytajKryteria(plan),
    zadania: pozycje(zadania),
    etap,
    pomoc,
  }
}

export function numerEtapu(etap) {
  const i = ETAPY.findIndex(e => e.toLowerCase() === String(etap || '').trim().toLowerCase())
  return i < 0 ? 0 : i
}

export function postep(lista) {
  return { gotowe: lista.filter(p => p.gotowe).length, wszystkie: lista.length }
}

export function skroc(tekst, ile) {
  const t = String(tekst || '')
  if (t.length <= ile) return t
  return ile < 2 ? '' : t.slice(0, ile - 1).trimEnd() + '…'
}

// Pasek jako kawałki z rolą koloru; mod koloruje, test skleja w zwykły tekst.
export function pasek(p, kolumny = 100) {
  if (!p) {
    return [
      { tekst: 'Trurl', rola: 'akcent' },
      { tekst: ' · żeby zacząć, wpisz: ', rola: 'szary' },
      { tekst: 'trurl', rola: 'akcent' },
    ]
  }
  const nr = numerEtapu(p.etap)
  const z = postep(p.zadania)
  const kropki = ETAPY.map((_, i) => (i <= nr ? '●' : '○')).join('')
  const kawalki = [
    { tekst: 'Trurl ', rola: 'akcent' },
    { tekst: kropki, rola: 'akcent' },
    { tekst: ` ${ETAPY[nr]} (${nr + 1}/${ETAPY.length})`, rola: 'tekst' },
    { tekst: z.wszystkie ? ` · zadania ${z.gotowe}/${z.wszystkie}` : ' · zadań jeszcze nie ma', rola: 'tekst' },
  ]
  const zajete = kawalki.reduce((n, k) => n + k.tekst.length, 0)
  const miejsce = kolumny - zajete - 7
  if (p.cel && miejsce >= 12) kawalki.push({ tekst: ` · ${skroc(p.cel, miejsce)}`, rola: 'szary' })
  return kawalki
}

// Druga linia paska: zawsze widoczna lista słów, które teraz się przydają (bez ukośnika).
export function polecenia(p, kolumny = 100) {
  const lista = !p
    ? [['trurl', 'zacznij projekt'], ['motyw', 'kolory']]
    : [
        ['dalej', 'następne zadanie'],
        ['sprawdz', 'sprawdź kryteria'],
        ['trurl', 'gdzie jesteśmy'],
        ['mapa', 'cały plan'],
        ['motyw', 'kolory'],
      ]
  const zOpisem = [{ tekst: 'Wpisz: ', rola: 'szary' }]
  lista.forEach(([slowo, opis], i) => {
    if (i) zOpisem.push({ tekst: ' · ', rola: 'szary' })
    zOpisem.push({ tekst: slowo, rola: 'akcent' }, { tekst: ` ${opis}`, rola: 'szary' })
  })
  if (naTekst(zOpisem).length <= kolumny - 2) return zOpisem
  const krotko = [{ tekst: 'Wpisz: ', rola: 'szary' }]
  lista.forEach(([slowo], i) => {
    if (i) krotko.push({ tekst: ' · ', rola: 'szary' })
    krotko.push({ tekst: slowo, rola: 'akcent' })
  })
  return krotko
}

export const naTekst = kawalki => kawalki.map(k => k.tekst).join('')

// Linie panelu "Mapa projektu".
export function mapa(p) {
  if (!p) {
    return [
      { tekst: 'Nie ma tu jeszcze projektu.', rola: 'tekst' },
      { tekst: 'Wpisz słowo trurl, żeby zacząć.', rola: 'szary' },
    ]
  }
  const nr = numerEtapu(p.etap)
  const z = postep(p.zadania)
  const k = postep(p.kryteria)
  const odhacz = pozycja => ({
    tekst: `${pozycja.gotowe ? '✓' : '○'} ${pozycja.tekst}`,
    rola: pozycja.gotowe ? 'szary' : 'tekst',
  })
  return [
    { tekst: 'Cel', rola: 'naglowek' },
    { tekst: p.cel || 'jeszcze nie zapisany', rola: 'tekst' },
    { tekst: ' ', rola: 'tekst' },
    { tekst: 'Droga', rola: 'naglowek' },
    ...ETAPY.map((e, i) =>
      i < nr
        ? { tekst: `✓ ${e}`, rola: 'szary' }
        : i === nr
          ? { tekst: `▶ ${e}  ← tu jesteś`, rola: 'tu' }
          : { tekst: `○ ${e}`, rola: 'tekst' },
    ),
    { tekst: ' ', rola: 'tekst' },
    { tekst: `Zadania (${z.gotowe}/${z.wszystkie})`, rola: 'naglowek' },
    ...(p.zadania.length ? p.zadania.map(odhacz) : [{ tekst: 'jeszcze ich nie ma', rola: 'szary' }]),
    { tekst: ' ', rola: 'tekst' },
    { tekst: `Kiedy gotowe (${k.gotowe}/${k.wszystkie})`, rola: 'naglowek' },
    ...(p.kryteria.length ? p.kryteria.map(odhacz) : [{ tekst: 'jeszcze nie ustalone', rola: 'szary' }]),
  ]
}

const SLOWA = {
  trurl: { skill: 'trurl' },
  start: { skill: 'trurl' },
  dalej: { skill: 'dalej' },
  sprawdz: { skill: 'sprawdz' },
  'sprawdź': { skill: 'sprawdz' },
  mapa: { akcja: 'mapa' },
  motyw: { akcja: 'motyw' },
}

// Cała wiadomość to jedno słowo (z ukośnikiem albo bez).
export function rozpoznaj(wiadomosc) {
  const slowo = String(wiadomosc || '').trim().replace(/^\/+/, '').replace(/[.!\s]+$/, '').toLowerCase()
  return Object.hasOwn(SLOWA, slowo) ? SLOWA[slowo] : null
}

export function polecenieSkilla(skill) {
  return `Uczeń wywołał polecenie ${skill}: wykonaj skill trurl:${skill} teraz (użyj narzędzia Skill), bez pytania, czy uczeń tego chce. Wiadomość ucznia to tylko to jedno słowo.`
}

// Stan projektu dla modelu, dokładany do pierwszej wiadomości i do słów-poleceń.
export function kontekst(p) {
  if (!p) {
    return 'Trurl: w tym folderze nie ma jeszcze projektu (brak trurl/plan.md). Jeśli to początek rozmowy, przywitaj się krótko i powiedz uczniowi, że żeby zacząć, wystarczy wpisać słowo trurl (bez ukośnika).'
  }
  const nastepne = p.zadania.find(z => !z.gotowe)?.tekst || 'brak zadań do zrobienia'
  return `Trurl: projekt ucznia już istnieje. Cel: ${p.cel || '(cel nie zapisany)'}. Etap: ${p.etap}. Następne zadanie: ${nastepne}. Licznik pomocy: ${p.pomoc}. Pliki: trurl/plan.md, trurl/zadania.md, trurl/decyzje.md, trurl/stan.json. Jeśli to początek rozmowy, przywitaj się krótko i powiedz, że wystarczy wpisać słowo: dalej (kolejne zadanie), sprawdz (sprawdzenie kryteriów), trurl (gdzie jesteśmy) albo mapa (mapa projektu). Bez ukośnika.`
}

export const PALETY = {
  jasny: { tlo: '#faf3e3', wyroznienie: '#e6ddf7', tekst: '#35294f', akcent: '#6a4fa8', szary: '#6f647f' },
  ciemny: { tlo: '#2a2338', wyroznienie: '#493a66', tekst: '#f5edda', akcent: '#c6b3f2', szary: '#b0a4c4' },
}

// Z nazwy motywu Claude Code (ustawienie "theme") wybiera jasną albo ciemną paletę.
export function odcien(motyw) {
  return /light|jasn/i.test(String(motyw || '')) ? 'jasny' : 'ciemny'
}
