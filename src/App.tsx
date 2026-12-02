import {useEffect, useState} from "react";
import {loadData, resetData, saveData} from "./storage.ts";
import {DEMO_WEEK_START} from "./data/constant.ts";
import {Toolbar} from "./components/Toolbar.tsx";
import type {AbsenceReason, View} from "./types.ts";
import {ShiftsView} from "./components/ShiftsView.tsx";
import {EmployeesView} from "./components/EmployeesView.tsx";
import {AssignPanel} from "./components/AssignPanel.tsx";
import {ViewSummary} from "./components/ViewSummary.tsx";

// Owns all app state and the handlers that change it; components only display and call handlers
function App() {
    const [data, setData] = useState(loadData)
    const [selectedDate, setSelectedDate] = useState(DEMO_WEEK_START)
    const [view, setView] = useState<View>('shifts')
    const [selectedShiftId, setSelectedShiftId] = useState<string | null>(null)

    // Save to localStorage after every change
    useEffect(() => {saveData(data)}, [data])

    // The selected shift belongs to one day, so close the panel when the day changes
    function changeDate(date: string) {
        setSelectedDate(date)
        setSelectedShiftId(null)
    }

    function reset() {
        setData(resetData())
        setSelectedShiftId(null)
    }

    function assignWorker(shiftId: string, workerId: string | null) {
        setData(prev => ({
            ...prev,
            shifts: prev.shifts.map(s => (s.id === shiftId ? { ...s, workerId } : s)),
        }))
    }

    // One absence per worker per day: replace the old one, or remove it with null
    function setStatus(workerId: string, date: string, reason: AbsenceReason | null) {
        setData(prev => {
            const others = prev.absences.filter(a => !(a.workerId === workerId && a.date === date))
            return {
                ...prev,
                absences: reason ? [...others, { id: crypto.randomUUID(), workerId, date, reason }] : others,
            }
        })
    }

    // Cancelling also removes the worker, their hours and free time update and restoring leaves it unassigned
    function setCancelled(shiftId: string, cancelled: boolean) {
        setData(prev => ({
            ...prev,
            shifts: prev.shifts.map(s =>
                s.id === shiftId ? { ...s, cancelled, workerId: cancelled ? null : s.workerId } : s),
        }))
    }

    return (
        <main>
            <header className="row">
                <div>
                    <h1>Vuorosuunnittelu</h1>
                    <p className="muted">Demo – kaikki henkilöt ja kohteet ovat keksittyjä.</p>
                </div>
                <button type="button" onClick={reset}>
                    Palauta esimerkkidemo lähtötiedot
                </button>
            </header>
            <Toolbar date={selectedDate} view={view}
                     onDateChange={changeDate} onViewChange={setView}/>
            <ViewSummary data={data} date={selectedDate} view={view} />
            <div className={selectedShiftId ? 'layout layout-with-panel' : 'layout'}>
                <div>
                    {view === 'shifts' && (<ShiftsView data={data} date={selectedDate} selectedShiftId={selectedShiftId} onSelectShift={setSelectedShiftId} />)}
                    {view === 'workers' && (<EmployeesView data={data} date={selectedDate} onSetStatus={setStatus} selectedShiftId={selectedShiftId} onSelectShift={setSelectedShiftId}/>)}
                </div>
                {selectedShiftId && (
                    <AssignPanel data={data} shiftId={selectedShiftId}
                                 onAssign={assignWorker}
                                 onSetStatus={setStatus}
                                 onSetCancelled={setCancelled}
                                 onClose={() => setSelectedShiftId(null)} />
                )}
            </div>
        </main>
    )
}

export default App