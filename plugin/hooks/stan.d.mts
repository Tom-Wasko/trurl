import type { Projekt } from '../types'

export type Kawalek = { tekst: string; rola: 'akcent' | 'tekst' | 'szary' | 'naglowek' | 'tu' }
export type Paleta = { tlo: string; wyroznienie: string; tekst: string; akcent: string; szary: string }

export const PLIKI: { plan: string; zadania: string; stan: string }
export const PALETY: { jasny: Paleta; ciemny: Paleta }
export function projekt(pliki: { plan: string | null; zadania: string | null; stan: string | null }): Projekt | null
export function pasek(p: Projekt | null, kolumny?: number): Kawalek[]
export function polecenia(p: Projekt | null, kolumny?: number): Kawalek[]
export function mapa(p: Projekt | null): Kawalek[]
export function kontekst(p: Projekt | null): string
export function odcien(motyw: unknown): 'jasny' | 'ciemny'
export function polecenieSkilla(skill: string): string
export function rozpoznaj(wiadomosc: string): { skill?: string; akcja?: 'mapa' | 'motyw' } | null
