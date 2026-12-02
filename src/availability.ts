import {durationMinutes, getWeekday, overlaps} from './time'
import type {Absence, Shift, TimeRange, Worker} from './types'
import type {AppData} from "./storage.ts";

export type Reason = 'absent' | 'missingSkill' | 'outsideHours' | 'overlap' | 'hourLimit'
export type ShiftStatus = 'covered' | 'substitute' | 'uncovered' | 'cancelled'

// The worker's hours on that date: the weekday entry if there is one, otherwise the default. null = day off
export function getWorkingHours(worker: Worker, date: string): TimeRange | null {
    const weekday = getWeekday(date)
    const entry = worker.weekdayTimeRanges.find(e => e.weekday === weekday)
    return entry ? entry.timeRange : worker.defaultTimeRange
}

// Calculated instead of stored, so it can't get out of date
export function getShiftStatus(shift: Shift, absences: Absence[]): ShiftStatus {
    if (shift.cancelled) return 'cancelled'
    if (shift.workerId === null) return 'uncovered'
    const absent = absences.some(a => a.workerId === shift.workerId && a.date === shift.date)
    return absent ? 'substitute' : 'covered'
}

// Returns every reason the worker cannot take the shift. An empty list means they are free
export function getBlockingReasons(worker: Worker, shift: Shift, data: AppData): Reason[] {
    const reasons: Reason[] = []
    // The shift being filled must not count against its current worker
    const otherShifts = data.shifts.filter(s => s.workerId === worker.id && s.id !== shift.id)

    // Worker is absent
    if (data.absences.some(a => a.workerId === worker.id && a.date === shift.date)) {
        reasons.push('absent')
    }

    // Worker lacks required skill(s) for the shift site
    const site = data.sites.find(s => s.id === shift.siteId)
    if (site?.requiredSkills.some(skill => !worker.skills.includes(skill))) {
        reasons.push('missingSkill')
    }

    // A day off counts as outside hours and the shift must fit completely inside the working hours
    const hours = getWorkingHours(worker, shift.date)
    if(hours == null || shift.timeRange.start < hours.start || shift.timeRange.end > hours.end) {
        reasons.push('outsideHours')
    }

    // If other shift overlaps with current shift's timeRange
    if(otherShifts.some(s => s.date === shift.date && overlaps(s.timeRange, shift.timeRange))) {
        reasons.push('overlap')
    }

    // Weekly total if the worker took this shift on top of their other shifts
    let totalMinutes = durationMinutes(shift.timeRange)
    for (const s of otherShifts) {
        totalMinutes += durationMinutes(s.timeRange)
    }

    if (totalMinutes > worker.weeklyHourLimit * 60) {
        reasons.push('hourLimit')
    }

    return reasons
}

// All demo shifts are in the same week; so no week filtering
export function getWeekHours(workerId: string, shifts: Shift[]): number {
    const own = shifts.filter(s => s.workerId === workerId)
    return own.reduce((sum, s) => sum + durationMinutes(s.timeRange), 0) / 60
}