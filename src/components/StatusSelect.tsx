// Dropdown for the worker's status on one day; "Töissä" means no absence
import type {AbsenceReason} from '../types'

interface StatusSelectProps {
    value: AbsenceReason | undefined // undefined = no absence
    onChange: (reason: AbsenceReason | null) => void
}

export function StatusSelect({value, onChange}: StatusSelectProps) {
    return (
        <label>
            Tila{' '}
            <select value={value ?? ''}
                    onChange={e => onChange((e.target.value || null) as AbsenceReason | null)}>
                <option value="">Töissä</option>
                <option value="sick">Sairaana</option>
                <option value="vacation">Lomalla</option>
                <option value="dayOff">Vapaapäivä</option>
            </select>
        </label>
    )
}