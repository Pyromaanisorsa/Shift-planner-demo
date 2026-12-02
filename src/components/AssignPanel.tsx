// Side panel for one shift: who is free, who is not and why, plus assign, remove and cancel
import {getBlockingReasons, getShiftStatus, getWeekHours, type Reason} from '../availability'
import type { AppData } from '../storage'
import type { AbsenceReason, Worker } from '../types'
import './AssignPanel.css'
import {StatusSelect} from "./StatusSelect.tsx";

const REASON_LABELS: Record<Reason, string> = {
    absent: 'Poissa',
    missingSkill: 'Osaaminen puuttuu',
    outsideHours: 'Työajan ulkopuolella',
    overlap: 'Päällekkäinen vuoro',
    hourLimit: 'Viikkotunnit ylittyisivät',
}

interface AssignPanelProps {
    data: AppData
    shiftId: string
    onAssign: (shiftId: string, workerId: string | null) => void
    onClose: () => void
    onSetStatus: (workerId: string, date: string, reason: AbsenceReason | null) => void
    onSetCancelled: (shiftId: string, cancelled: boolean) => void
}

export function AssignPanel({ data, shiftId, onAssign, onClose, onSetStatus, onSetCancelled}: AssignPanelProps) {
    const shift = data.shifts.find(s => s.id === shiftId)
    if (!shift) return null

    const site = data.sites.find(s => s.id === shift.siteId)
    const current = data.workers.find(w => w.id === shift.workerId)

    const candidates = data.workers
        .filter(w => w.id !== shift.workerId)
        .map(worker => ({ worker, reasons: getBlockingReasons(worker, shift, data) }))
    const free = candidates.filter(c => c.reasons.length === 0)
    const blocked = candidates.filter(c => c.reasons.length > 0)

    function weekText(worker: Worker) {
        const hours = getWeekHours(worker.id, data.shifts)
        return `Viikko ${hours.toLocaleString('fi-FI')} h / ${worker.weeklyHourLimit.toLocaleString('fi-FI')} h`
    }

    // A cancelled shift only needs a restore button, so return early
    if (shift.cancelled) {
        return (
            <aside className="assign-panel">
                <div className="row">
                    <h2>{site?.name}</h2>
                    <button type="button" onClick={onClose}>Sulje</button>
                </div>
                <div>{shift.timeRange.start}–{shift.timeRange.end}</div>
                <p className="warning">Vuoro on peruttu. Muista ilmoittaa asiakkaalle.</p>
                <button type="button" onClick={() => onSetCancelled(shift.id, false)}>Palauta vuoro</button>
            </aside>
        )
    }

    return (
        <aside className="assign-panel">
            <div className="row">
                <h2>{site?.name}</h2>
                <button type="button" onClick={onClose}>Sulje</button>
            </div>
            <div>{shift.timeRange.start}–{shift.timeRange.end}</div>
            <div>Tekijä: <strong>{current?.name ?? 'Ei tekijää'}</strong></div>
            {current && (
                <div>
                    <StatusSelect
                        value={data.absences.find(a => a.workerId === current.id && a.date === shift.date)?.reason}
                        onChange={reason => onSetStatus(current.id, shift.date, reason)}
                    />
                </div>
            )}
            {current && (
                <button type="button" onClick={() => onAssign(shift.id, null)}>
                    Poista vuorosta
                </button>
            )}

            {getShiftStatus(shift, data.absences) === 'substitute' && (
                <p className="warning">Tekijä on poissa. Valitse sijainen.</p>
            )}
            <h3>Vapaana ({free.length})</h3>
            {free.length === 0 && (
                <p className="muted">Kukaan ei ole vapaana. Voit perua vuoron ja ilmoittaa asiakkaalle.</p>)}
            {free.map(({ worker }) => (
                <div key={worker.id} className="candidate row">
                    <div>
                        <strong>{worker.name}</strong>
                        <div className="muted">{weekText(worker)}</div>
                    </div>
                    <button type="button" onClick={() => onAssign(shift.id, worker.id)}>
                        {current ? 'Vaihda' : 'Valitse'}
                    </button>
                </div>
            ))}

            {/* The key closes the list again when another shift is selected */}
            <details key={shift.id}>
                    <summary>Ei käytettävissä ({blocked.length})</summary>
                {blocked.map(({ worker, reasons }) => (
                    <div key={worker.id} className="candidate">
                        <strong>{worker.name}</strong>
                        <div className="muted">{reasons.map(r => REASON_LABELS[r]).join(', ')}</div>
                    </div>
                ))}
            </details>
            <button type="button" onClick={() => onSetCancelled(shift.id, true)}>Peru vuoro</button>
        </aside>
    )
}