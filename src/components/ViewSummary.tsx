// One summary line above the content, depending on the view
import { TIMELINE } from '../data/constant'
import type { AppData } from '../storage'
import type { View } from '../types'
import {getShiftStatus} from "../availability.ts";

interface ViewSummaryProps {
    data: AppData
    date: string
    view: View
}

export function ViewSummary({ data, date, view }: ViewSummaryProps) {
    // Return the stale
    if (view === 'workers') {
        return (
            <p className="muted">
                Aikajana {TIMELINE.start}–{TIMELINE.end}. Vaalea alue on työaika, tummat palkit ovat vuoroja.
            </p>
        )
    }

    const statuses = data.shifts
        .filter(s => s.date === date)
        .map(s => getShiftStatus(s, data.absences))
    const uncovered = statuses.filter(s => s === 'uncovered').length
    const substitute = statuses.filter(s => s === 'substitute').length
    const cancelled = statuses.filter(s => s === 'cancelled').length

    return (
        <p className="muted">
            {statuses.length} {statuses.length === 1 ? 'vuoro' : 'vuoroa'}, joista {uncovered} ilman
            tekijää ja {substitute} tarvitsee sijaisen{cancelled > 0 && `. Perutut vuorot: ${cancelled}`}
        </p>
    )
}