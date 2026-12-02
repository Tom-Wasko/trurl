// Test moda bez interaktywnej sesji: claude plugin test plugin
import { expect, test } from 'claude-code/testing'

const PLIKI: Record<string, string> = {
  'trurl/plan.md': '# Plan projektu\n## Cel\nStrona z poradnikami.\n## Kiedy gotowe\n- [x] strona główna\n- [ ] działa na telefonie\n',
  'trurl/zadania.md': '## Do zrobienia\n- [ ] poradnik drugi\n## Zrobione\n- [x] szkic\n',
  'trurl/stan.json': '{"etap": "Budowa", "pomoc": 1}',
}

// Haki testu zastępują silnik: pliki z pamięci, ustawienie motywu, panel.
function silnik(on: any, motyw: string, pliki = PLIKI, szerokie = true) {
  const dziennik = { otwarcia: 0, kontekst: [] as readonly string[] }
  on('fs.read', (_: unknown, e: any) => {
    const klucz = Object.keys(pliki).find(k => String(e.path).replace(/\\/g, '/').endsWith(k))
    if (!klucz) throw new Error('brak pliku')
    return { value: pliki[klucz] }
  })
  on('config.list', () => ({ value: [{ key: 'theme', value: motyw }] }))
  on('command.register', () => ({ value: { command: 'mapa' } }))
  on('ui.open', () => {
    dziennik.otwarcia++
    return { value: { isPlaced: szerokie } }
  })
  on('session.start', (_: unknown, e: any) => ({ cwd: e.cwd }))
  on('prompt.submit', (_: unknown, e: any) => {
    dziennik.kontekst = e.context ?? []
    return { text: e.text }
  })
  on('ui.render', (_: unknown, e: any) => {
    const { Box } = (_ as any).ui.resolve(e)
    return <Box />
  })
  return dziennik
}

const START = { cwd: '/', surface: 'terminal', isInteractive: true } as const
const PANEL = {
  plugin: 'trurl',
  component: 'Pane',
  requestId: 'trurl-mapa',
  surface: 'terminal',
  props: { title: 'Mapa projektu', isFocused: false, bodyColumns: 50, placement: 'dock', scroll: { offset: 0, bodyRows: 40 }, view: {} },
} as const
const PASEK = {
  plugin: 'trurl',
  component: 'StatusLine',
  surface: 'terminal',
  props: { text: null, isManaged: false, isWorking: false, maxRows: 5, columns: 100 },
} as const

test('panel pokazuje cel, bieżący etap, zadania i kryteria', async ($, on) => {
  const d = silnik(on, 'custom:trurl:lawenda-jasna')
  await $.session.start(START)
  expect(d.otwarcia).toBe(1)
  const ui = await $.ui.mount(PANEL)
  for (const wzor of [/Strona z poradnikami/, /▶ Budowa/, /✓ Plan/, /Zadania \(1\/2\)/, /○ poradnik drugi/, /Kiedy gotowe \(1\/2\)/]) {
    expect(await ui.find({ type: 'Text', text: wzor })).toBeDefined()
  }
  await ui.unmount()
})

test('pasek pokazuje etap i postęp zadań', async ($, on) => {
  silnik(on, 'dark')
  await $.session.start(START)
  const ui = await $.ui.mount(PASEK)
  expect(await ui.find({ type: 'Text', text: /Budowa \(3\/5\)/ })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: /zadania 1\/2/ })).toBeDefined()
  await ui.unmount()
})

test('pasek bez projektu zachęca do wpisania trurl', async ($, on) => {
  silnik(on, 'dark', {})
  await $.session.start(START)
  const ui = await $.ui.mount(PASEK)
  expect(await ui.find({ type: 'Text', text: /żeby zacząć/ })).toBeDefined()
  await ui.unmount()
})

test('samo słowo dalej dokłada stan projektu i uruchamia skill', async ($, on) => {
  const d = silnik(on, 'dark')
  await $.session.start(START)
  await $.prompt.submit({ text: 'dalej' })
  expect(d.kontekst.join(' ')).toContain('Etap: Budowa')
  expect(d.kontekst.join(' ')).toContain('trurl:dalej')
})

test('zwykła wiadomość po pierwszej idzie bez dodatków', async ($, on) => {
  const d = silnik(on, 'dark')
  await $.session.start(START)
  await $.prompt.submit({ text: 'cześć' })
  await $.prompt.submit({ text: 'chcę jeszcze dalej to poprawić' })
  expect(d.kontekst.length).toBe(0)
})

test('słowo mapa otwiera panel i nie idzie do modelu', async ($, on) => {
  const d = silnik(on, 'dark')
  await $.session.start({ ...START, isInteractive: false })
  const wynik = await $.prompt.submit({ text: 'mapa' })
  expect(d.otwarcia).toBe(1)
  expect(JSON.stringify(wynik)).toContain('Mapa projektu jest otwarta')
})

test('w wąskim oknie /mapa pokazuje mapę tekstem', async ($, on) => {
  silnik(on, 'dark', PLIKI, false)
  await $.session.start({ ...START, isInteractive: false })
  const wynik = await $.command.run({ command: 'mapa', args: '' })
  expect(wynik.text).toContain('▶ Budowa')
  const slowo = await $.prompt.submit({ text: 'mapa' })
  expect(JSON.stringify(slowo)).toContain('wpisz /mapa')
})
