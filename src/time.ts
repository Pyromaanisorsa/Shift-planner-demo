import { Temporal } from "temporal-polyfill";
import type { TimeRange, Weekday } from './types'

// Dates and times are plain strings in the data; Temporal is only used here for calculations
const WEEKDAYS: Weekday[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']

export function getWeekday(date: string): Weekday {
    return WEEKDAYS[Temporal.PlainDate.from(date).dayOfWeek - 1]
}

export function durationMinutes({ start, end }: TimeRange): number {
    return Temporal.PlainTime.from(start).until(end).total('minutes')
}

// Shifts that only touch (one ends when the other starts) do not overlap
export function overlaps(a: TimeRange, b: TimeRange): boolean {
    return a.start < b.end && b.start < a.end
}

export function moveDay(date: string, delta: number): string {
    return Temporal.PlainDate.from(date).add({ days: delta }).toString()
}