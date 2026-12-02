// Shifts of the selected day, grouped by site; clicking a shift selects it
import type { AppData } from '../storage'
import './ShiftsView.css'
import { getShiftStatus, type ShiftStatus } from '../availability'

const STATUS_LABELS: Record<ShiftStatus, string> = {
    covered: 'Miehitetty',
    substitute: 'Tarvitsee sijaisen',
    uncovered: 'Ilman tekijää',
    cancelled: 'Peruttu'
}

interface ShiftsViewProps {
    data: AppData
    date: string
    selectedShiftId: string | null
    onSelectShift: (selectedShift: string) => void
}

export function ShiftsView({ data, date, selectedShiftId, onSelectShift }: ShiftsViewProps) {
    // Sorted by start time so the shifts inside each site box are in order
    const shifts = data.shifts
        .filter(shift => shift.date === date)
        .sort((a, b) => a.timeRange.start.localeCompare(b.timeRange.start))

    const sites = data.sites.filter(site => shifts.some(s => s.siteId === site.id))

    return (
        <div className="site-grid">
            {sites.map(site => (
                <section key={site.id} className="site-card">
                    <h2>{site.name}</h2>
                    <p className="muted">{site.address}</p>

                    {shifts.filter(s => s.siteId === site.id).map(shift => {
                        const worker = data.workers.find(w => w.id === shift.workerId)
                        const status = getShiftStatus(shift, data.absences)

                        return (
                            <button
                                key={shift.id}
                                type="button"
                                className={`shift shift-${status}`}
                                aria-pressed={shift.id === selectedShiftId}
                                onClick={() => onSelectShift(shift.id)}
                            >
                                <strong>{shift.timeRange.start}–{shift.timeRange.end}</strong>
                                <span>{worker?.name ?? 'Ei tekijää'}</span>
                                <small>{STATUS_LABELS[status]}</small>
                            </button>
                        )
                    })}
                </section>
            ))}
        </div>
    )
}