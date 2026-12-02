// Mod Trurla: słowa bez ukośnika, stan projektu dla modelu, pasek i panel z mapą.
// Działa w środku Claude Code, nie potrzebuje Node.js.
import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Widok } from '../types'
import { PALETY, PLIKI, kontekst, mapa, odcien, pasek, polecenia, polecenieSkilla, projekt, rozpoznaj } from './stan.mjs'

const PANEL = 'trurl-mapa'
const TYTUL = 'Mapa projektu'
const widok = atom({ plugin: 'trurl', key: 'widok' } as const, { projekt: null, odcien: 'ciemny' } as Widok, {
  shape: 'widok-1',
})

async function plik($: EngineInterface, sciezka: string): Promise<string | null> {
  try {
    return await $.fs.read(sciezka)
  } catch {
    return null
  }
}

async function czytajProjekt($: EngineInterface) {
  return projekt({
    plan: await plik($, PLIKI.plan),
    zadania: await plik($, PLIKI.zadania),
    stan: await plik($, PLIKI.stan),
  })
}

async function czytajOdcien($: EngineInterface) {
  try {
    return odcien((await $.config.list()).find(w => w.key === 'theme')?.value)
  } catch {
    return 'ciemny' as const
  }
}

// Odcisk ostatniego widoku: rysujemy od nowa tylko, gdy coś się zmieniło.
let ostatni = ''

async function odswiez($: EngineInterface) {
  const nowy: Widok = { projekt: await czytajProjekt($), odcien: await czytajOdcien($) }
  const odcisk = JSON.stringify(nowy)
  if (odcisk !== ostatni) {
    ostatni = odcisk
    await update($, widok, () => nowy)
  }
  return nowy
}

export const register: Register = on => {
  // Zmienne modułu: po przeładowaniu zaczynają od nowa i to wystarcza.
  let przywitany = false
  let bylProjekt = false

  on('session.start', async ($, e, next) => {
    przywitany = false
    ostatni = ''
    await $.command.register({ name: 'mapa', description: 'Trurl: mapa projektu' })
    if (e.isInteractive) {
      bylProjekt = (await odswiez($)).projekt !== null
      if (bylProjekt) void $.ui.open({ id: PANEL, title: TYTUL })
      $.clock.every(1500, () => {
        void odswiez($).then(w => {
          // Projekt właśnie powstał: pokaż mapę sam, raz.
          if (w.projekt && !bylProjekt) {
            bylProjekt = true
            void $.ui.open({ id: PANEL, title: TYTUL })
          }
        })
      })
    }
    return next(e)
  })

  on('command.run', { command: 'mapa' }, async $ => {
    const w = await odswiez($)
    const otwarte = await $.ui.open({ id: PANEL, title: TYTUL })
    return {
      text: otwarte.isPlaced
        ? 'Mapa projektu jest otwarta. Zamkniesz ją klawiszem Esc.'
        : ['Mapa projektu', ...mapa(w.projekt).map(l => l.tekst), '', 'Poszerz okno, żeby mieć mapę z boku.'].join('\n'),
    }
  })

  on('prompt.submit', async ($, e, next) => {
    if (e.command) return next(e)
    const slowo = rozpoznaj(e.text)

    if (slowo?.akcja === 'mapa') {
      await odswiez($)
      const otwarte = await $.ui.open({ id: PANEL, title: TYTUL })
      if (otwarte.isPlaced) return { drop: 'Mapa projektu jest otwarta.' }
      // Powód odrzucenia nie zachowuje nowych linii, więc mapę tekstem daje polecenie /mapa.
      return { drop: 'Okno jest za wąskie na panel. Poszerz okno albo wpisz /mapa, żeby zobaczyć mapę tutaj.' }
    }

    if (slowo?.akcja === 'motyw') {
      // Listę motywów można otworzyć dopiero, gdy ta wiadomość zostanie zamknięta.
      $.clock.after(100, () => {
        void $.command.run({ command: 'theme' })
      })
      return { drop: 'Otwieram listę motywów. Wybierz strzałkami Trurl lawenda jasna albo ciemna i naciśnij Enter.' }
    }

    const dodatki: string[] = []
    if (!przywitany || slowo?.skill) {
      przywitany = true
      dodatki.push(kontekst(await czytajProjekt($)))
    }
    if (slowo?.skill) dodatki.push(polecenieSkilla(slowo.skill))
    if (dodatki.length === 0) return next(e)
    return next({ ...e, context: [...(e.context ?? []), ...dodatki] })
  })

  on('ui.render', { component: 'StatusLine' }, async ($, e, next) => {
    const { Box, Text } = $.ui.resolve(e)
    const w = await read($, widok)
    const kolory = PALETY[w.odcien]
    // Pasek innych modów albo własna linia użytkownika zostaje nad naszą.
    const wczesniej = await next(e)
    return (
      <Box flexDirection="column">
        {wczesniej}
        <Box>
          <Text backgroundColor={kolory.tlo} color={kolory.tekst}>
            {' '}
            {pasek(w.projekt, e.props.columns - 4).map(k => (
              <Text bold={k.rola === 'akcent'} color={kolory[k.rola as 'akcent' | 'tekst' | 'szary']}>
                {k.tekst}
              </Text>
            ))}{' '}
          </Text>
        </Box>
        <Box>
          <Text>
            {' '}
            {polecenia(w.projekt, e.props.columns - 4).map(k => (
              <Text bold={k.rola === 'akcent'} color={kolory[k.rola as 'akcent' | 'tekst' | 'szary']}>
                {k.tekst}
              </Text>
            ))}
          </Text>
        </Box>
      </Box>
    )
  })

  on('ui.render', { component: 'Pane', requestId: PANEL }, async ($, e) => {
    const { Box, Text } = $.ui.resolve(e)
    const w = await read($, widok)
    const kolory = PALETY[w.odcien]
    return (
      <Box flexDirection="column" backgroundColor={kolory.tlo} paddingX={1} width={e.props.bodyColumns}>
        {mapa(w.projekt).map(l => (
          <Text
            wrap="wrap"
            bold={l.rola === 'naglowek' || l.rola === 'tu'}
            backgroundColor={l.rola === 'tu' ? kolory.wyroznienie : kolory.tlo}
            color={l.rola === 'naglowek' ? kolory.akcent : l.rola === 'szary' ? kolory.szary : kolory.tekst}
          >
            {l.tekst}
          </Text>
        ))}
        <Text color={kolory.szary} backgroundColor={kolory.tlo}>
          Słowa: dalej · sprawdz · motyw
        </Text>
      </Box>
    )
  })
}
