export type Skill = 'basic' | 'window' | 'floorCare' | 'hospital'
export type Weekday = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'
export type View = 'shifts' | 'workers'
export type AbsenceReason = 'sick' | 'vacation' | 'dayOff'

export interface Worker {
    id: string
    name: string
    skills: Skill[]
    weeklyHourLimit: number
    defaultTimeRange: TimeRange
    weekdayTimeRanges: WeekdayTimeRange[] // weekdays whose hours differ from defaultTimeRange
}

export interface Site {
    id: string
    name: string
    address: string
    requiredSkills: Skill[]
}

export interface Shift {
    id: string
    siteId: string
    workerId: string | null // null = unassigned
    date: string
    timeRange: TimeRange
    cancelled?: boolean     // a cancelled shift has no worker
}

export interface Absence {
    id: string
    workerId: string
    date: string
    reason: AbsenceReason
}

export interface TimeRange {
    start: string // "08:00"
    end: string // "15:00"
}

export interface WeekdayTimeRange {
    weekday: Weekday
    timeRange: TimeRange | null // Null = day off
}