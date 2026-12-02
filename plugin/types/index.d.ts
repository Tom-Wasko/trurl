export type Pozycja = { tekst: string; gotowe: boolean }

export type Projekt = {
  cel: string
  kryteria: Pozycja[]
  zadania: Pozycja[]
  etap: string
  pomoc: number
}

export type Widok = { projekt: Projekt | null; odcien: 'jasny' | 'ciemny' }

declare module 'claude-code' {
  interface PluginState {
    trurl: { widok: Shaped<Widok> }
  }
}
