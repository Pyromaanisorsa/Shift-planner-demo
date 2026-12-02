// Day navigation limited to the demo week and the shifts/workers toggle
import { DEMO_WEEK_END, DEMO_WEEK_START } from '../data/constant'
import { moveDay } from '../time'
import type { View } from '../types'
import './Toolbar.css'

interface ToolbarProps {
    date: string
    view: View
    onDateChange: (date: string) => void
    onViewChange: (view: View) => void
}

export function Toolbar({ date, view, onDateChange, onViewChange }: ToolbarProps) {
    function handleInput(value: string) {
        if (value >= DEMO_WEEK_START && value <= DEMO_WEEK_END) {
            onDateChange(value)
        }
    }

    return (
        <nav className="toolbar">
            <div>
                <button type="button" aria-label="Edellinen päivä"
                        disabled={date === DEMO_WEEK_START}
                        onClick={() => onDateChange(moveDay(date, -1))}>‹</button>
                <input type="date" aria-label="Päivämäärä" value={date}
                       min={DEMO_WEEK_START} max={DEMO_WEEK_END}
                       onChange={e => handleInput(e.target.value)} />
                <button type="button" aria-label="Seuraava päivä"
                        disabled={date === DEMO_WEEK_END}
                        onClick={() => onDateChange(moveDay(date, 1))}>›</button>
            </div>
            <div>
                <button type="button" aria-pressed={view === 'shifts'} onClick={() => onViewChange('shifts')}>
                    Vuorot
                </button>
                <button type="button" aria-pressed={view === 'workers'} onClick={() => onViewChange('workers')}>
                    Työntekijät
                </button>
            </div>
        </nav>
    )
}