// Pasek i słowa na folderze próbnym w trzech etapach. Uruchom: node testy/pasek.mjs
// (Node potrzebny tylko do tego testu, uczniowi nie.)
import { mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'
import { PLIKI, naTekst, pasek, polecenia, projekt, rozpoznaj, odcien } from '../plugin/hooks/stan.mjs'

const FOLDER = join(dirname(fileURLToPath(import.meta.url)), '..', '_robocze', 'pasek')
const plan = '# Plan projektu\n\n## Cel\nStrona z poradnikami dla młodych.\n\n## Kiedy gotowe\n- [ ] strona główna\n- [ ] dwa poradniki\n'
const PRZYPADKI = [
  ['Plan', '## Do zrobienia\n- [ ] a\n- [ ] b\n- [ ] c\n', /Plan \(2\/5\) · zadania 0\/3/],
  ['Budowa', '## Do zrobienia\n- [ ] c\n## Zrobione\n- [x] a\n- [x] b\n', /Budowa \(3\/5\) · zadania 2\/3/],
  ['Gotowe', '## Zrobione\n- [x] a\n- [x] b\n- [x] c\n', /Gotowe \(5\/5\) · zadania 3\/3/],
]

const wczytaj = sciezka => (existsSync(join(FOLDER, sciezka)) ? readFileSync(join(FOLDER, sciezka), 'utf8') : null)
const zFolderu = () => projekt({ plan: wczytaj(PLIKI.plan), zadania: wczytaj(PLIKI.zadania), stan: wczytaj(PLIKI.stan) })

rmSync(FOLDER, { recursive: true, force: true })
mkdirSync(join(FOLDER, 'trurl'), { recursive: true })
console.log(naTekst(pasek(zFolderu())))
assert.match(naTekst(pasek(zFolderu())), /wpisz: trurl/)

for (const [etap, zadania, wzor] of PRZYPADKI) {
  writeFileSync(join(FOLDER, PLIKI.plan), plan)
  writeFileSync(join(FOLDER, PLIKI.zadania), zadania)
  writeFileSync(join(FOLDER, PLIKI.stan), JSON.stringify({ etap, pomoc: 0 }))
  const linia = naTekst(pasek(zFolderu(), 100))
  console.log(linia)
  assert.match(linia, wzor)
  assert.ok(linia.length <= 100, 'pasek za długi')
}

assert.deepEqual(rozpoznaj(' Dalej! '), { skill: 'dalej' })
assert.deepEqual(rozpoznaj('/mapa'), { akcja: 'mapa' })
assert.equal(rozpoznaj('dalej to popraw'), null)
assert.equal(rozpoznaj('constructor'), null)
assert.equal(odcien('custom:trurl:lawenda-jasna'), 'jasny')
assert.equal(odcien('custom:trurl:lawenda-ciemna'), 'ciemny')
rmSync(FOLDER, { recursive: true, force: true })
const wBudowie = projekt({ plan, zadania: PRZYPADKI[1][1], stan: JSON.stringify({ etap: 'Budowa', pomoc: 0 }) })
console.log(naTekst(polecenia(null)))
assert.match(naTekst(polecenia(null)), /trurl zacznij projekt/)
console.log(naTekst(polecenia(wBudowie, 120)))
assert.match(naTekst(polecenia(wBudowie, 120)), /dalej następne zadanie.*sprawdz.*mapa/)
console.log(naTekst(polecenia(wBudowie, 50)))
assert.ok(naTekst(polecenia(wBudowie, 50)).length <= 50, 'lista poleceń za długa')
console.log('OK: pasek w trzech etapach, lista poleceń i słowa')
