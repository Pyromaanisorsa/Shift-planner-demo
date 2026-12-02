import { describe, expect, it } from 'vitest'
import { getBlockingReasons, getShiftStatus } from './availability'
import { defaultShifts, defaultSites, defaultWorkers } from './data/defaultData'
import type { AppData } from './storage'
import type { Absence } from './types'
import { overlaps } from './time'

function makeData(absences: Absence[] = []): AppData {
    return { workers: defaultWorkers, sites: defaultSites, shifts: defaultShifts, absences }
}

const shiftById = (id: string) => defaultShifts.find(s => s.id === id)!

const sick = (workerId: string, date: string): Absence =>
    ({ id: 'a1', workerId, date, reason: 'sick' })

// Ids of the workers with no blocking reasons
function freeWorkers(shiftId: string, data: AppData): string[] {
    return data.workers
        .filter(w => getBlockingReasons(w, shiftById(shiftId), data).length === 0)
        .map(w => w.id)
}

describe('overlaps', () => {
    it('detects colliding ranges', () => {
        expect(overlaps({ start: '08:00', end: '11:00' }, { start: '10:00', end: '14:00' })).toBe(true)
    })

    it('allows ranges that only touch', () => {
        expect(overlaps({ start: '08:00', end: '11:00' }, { start: '11:00', end: '14:00' })).toBe(false)
    })
})

describe('availability', () => {
    it('finds the free workers for the unassigned Thursday shift', () => {
        expect(freeWorkers('sh16', makeData())).toEqual(['w1', 'w3'])
    })

    it('blocks a worker who would exceed the weekly limit', () => {
        const petri = defaultWorkers.find(w => w.id === 'w2')!
        expect(getBlockingReasons(petri, shiftById('sh16'), makeData())).toEqual(['hourLimit'])
    })

    it('finds one substitute on Tuesday', () => {
        expect(freeWorkers('sh6', makeData([sick('w1', '2026-12-08')]))).toEqual(['w4'])
    })

    it('finds nobody on Wednesday', () => {
        expect(freeWorkers('sh10', makeData([sick('w3', '2026-12-09')]))).toEqual([])
    })
})

describe('shift status', () => {
    it('needs a substitute when the worker is absent', () => {
        const absences = [sick('w3', '2026-12-09')]
        expect(getShiftStatus(shiftById('sh10'), absences)).toBe('substitute')
    })

    it('is cancelled even without a worker', () => {
        const shift = { ...shiftById('sh10'), workerId: null, cancelled: true }
        expect(getShiftStatus(shift, [])).toBe('cancelled')
    })
})