import { defaultShifts, defaultSites, defaultWorkers } from './data/defaultData'
import type { Absence, Shift, Site, Worker } from './types'

// Bump the version when the data shape or the demo data changes
const STORAGE_KEY = 'shiftdemo:v1'

export interface AppData {
    workers: Worker[]
    sites: Site[]
    shifts: Shift[]
    absences: Absence[]
}

function getDefaultData(): AppData {
    return {
        workers: defaultWorkers,
        sites: defaultSites,
        shifts: defaultShifts,
        absences: []
    }
}

// Saved data if there is any, otherwise the demo defaults
export function loadData(): AppData {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)
        // Saved data is trusted to have the right shape; bump the key version if the types change
        return saved ? (JSON.parse(saved) as AppData) : getDefaultData()
    } catch {
        // Unreadable data or blocked storage must not leave the page blank
        return getDefaultData()
    }
}

export function saveData(data: AppData): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (error) {
        console.warn('Saving failed', error)
    }
}

export function resetData(): AppData {
    try {
        localStorage.removeItem(STORAGE_KEY)
    } catch (error) {
        console.warn('Reset failed', error)
    }
    return getDefaultData()
}
