// One card per worker with their status for the day and a timeline of working hours and shifts
import {getShiftStatus, getWorkingHours} from '../availability'
import type { AppData } from '../storage'
import { durationMinutes } from '../time'
import type { AbsenceReason, Skill, TimeRange } from '../types'
import './EmployeesView.css'
import {TIMELINE} from "../data/constant.ts";
import { StatusSelect } from './StatusSelect';

const SKILL_LABELS: Record<Skill, string> = {
    basic: 'Perussiivous',
    window: 'Ikkunanpesu',
    floorCare: 'Lattianhoito',
    hospital: 'Sairaalasiivous',
}

// Horizontal position of a time range as percentages of the timeline
function barStyle({ start, end }: TimeRange) {
    const total = durationMinutes(TIMELINE)
    return {
        left: `${(durationMinutes({ start: TIMELINE.start, end: start }) / total) * 100}%`,
        width: `${(durationMinutes({ start, end }) / total) * 100}%`,
    }
}

interface EmployeesViewProps {
    data: AppData
    date: string
    onSetStatus: (workerId: string, date: string, reason: AbsenceReason | null) => void
    selectedShiftId: string | null
    onSelectShift: (shiftId: string) => void
}

export function EmployeesView({ data, date, selectedShiftId, onSelectShift, onSetStatus }: EmployeesViewProps) {
    return (
        <>
            {data.workers.map(worker => {
                const hours = getWorkingHours(worker, date)
                // All demo shifts are in the same week, so no week filtering is needed
                const weekShifts = data.shifts.filter(s => s.workerId === worker.id)
                const weekHours = weekShifts.reduce((sum, s) => sum + durationMinutes(s.timeRange), 0) / 60
                const skills = worker.skills.filter(s => s !== 'basic').map(s => SKILL_LABELS[s])

                return (
                    <section key={worker.id} className="worker-card">
                        <div>
                            <h2>{worker.name}</h2>
                            <div className="muted">
                                <div>{hours ? `Työaika ${hours.start}–${hours.end}` : 'Vapaapäivä'}</div>
                                <div>
                                    Viikko {weekHours.toLocaleString('fi-FI')} h /{' '}
                                    {worker.weeklyHourLimit.toLocaleString('fi-FI')} h
                                </div>
                                {skills.length > 0 && <div>{skills.join(', ')}</div>}
                                <StatusSelect
                                    value={data.absences.find(a => a.workerId === worker.id && a.date === date)?.reason}
                                    onChange={reason => onSetStatus(worker.id, date, reason)}
                                />
                            </div>
                        </div>

                        <div className="timeline">
                            {hours && <div className="timeline-hours" style={barStyle(hours)} />}
                            {weekShifts.filter(s => s.date === date).map(shift => {
                                const site = data.sites.find(s => s.id === shift.siteId)
                                const label = `${shift.timeRange.start}–${shift.timeRange.end} ${site?.name}`

                                return (
                                    <button key={shift.id}
                                            type="button"
                                            className={getShiftStatus(shift, data.absences) === 'substitute'
                                                ? 'timeline-shift timeline-substitute'
                                                : 'timeline-shift'}
                                            style={barStyle(shift.timeRange)}
                                            title={label}
                                            aria-label={label}
                                            aria-pressed={shift.id === selectedShiftId}
                                            onClick={() => onSelectShift(shift.id)}>
                                        {site?.name}
                                    </button>
                                )
                            })}
                        </div>
                    </section>
                )
            })}
        </>
    )
}