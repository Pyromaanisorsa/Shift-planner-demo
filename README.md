# Vuorosuunnittelu (Shift Planner Demo)

A small browser demo that helps a cleaning company's supervisor handle the day-to-day shift situation, especially when someone calls in sick.
[Link to live demo](https://shift-planner-demo.netlify.app/)

**The problem:** a cleaner is sick in the morning, and the supervisor has to find out quickly who can cover their shifts. Free time, skills, overlapping shifts and weekly hour limits all matter, and sometimes nobody is available at all.

**What the demo does**
- Shows one day of a fixed demo week (Mon 7 Dec – Sun 13 Dec 2026) in two views: shifts grouped by site, and workers on a timeline.
- Click a shift to open a side panel with workers who are free for it, and workers who are not, with the reasons (absent, missing skill, outside working hours, overlapping shift, weekly hours exceeded).
- Assign, swap or remove a worker from a shift.
- Set a worker's status for the day (working, sick, on vacation, day off). Their shifts then show as needing a substitute.
- If nobody is available, the shift can be cancelled (with a reminder to inform the customer) and restored later.
- Changes are saved in the browser (`localStorage`). A reset button restores the original demo data.

All people, sites and addresses are made up. There is no backend, login or connection to real systems.

## Running it locally

Requires Node.js 22 or newer (developed with 22.13) and npm.

```bash
npm install
npm run dev
```

Then open the address shown in the terminal (usually http://localhost:5173).

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm test` | Run the unit tests (Vitest) |
| `npm run lint` | Run ESLint |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build locally |

## Try it

The UI is in Finnish. Use the arrows or the date field to change the day, and the "Vuorot" / "Työntekijät" buttons to switch views.

1. **Easy substitute (Tuesday 8 Dec):** In "Työntekijät", set **Aino Bihvo** to "Sairaana". Her window-cleaning shift at Toimistotalo Pohjantähti turns orange. Click it: only **Matti Myöhäinen** is free, and the others are listed with reasons. Press "Vaihda" to assign him.
2. **Nobody available (Wednesday 9 Dec):** Set **Frank West** to "Sairaana". His hospital shift at Terveysasema B needs a substitute, but nobody has the skill and is working that day. Press "Peru vuoro" to cancel it, and "Palauta vuoro" to undo.
3. **Unassigned shift (Thursday 10 Dec):** In "Vuorot", click the red shift at Kallismarket Toimisto (10:00–13:00). Two workers are free, one would exceed their weekly hours, and three have overlapping shifts.

"Palauta esimerkkidemo lähtötiedot" at the top restores the original data.

## Project structure

```
src/
  App.tsx              state and handlers (data, selected day, view, selected shift)
  types.ts             Worker, Site, Shift, Absence and related types
  availability.ts      rules: who can take a shift, and a shift's status
  availability.test.ts unit tests for the rules
  time.ts              time and date helpers (Temporal)
  storage.ts           load, save and reset using localStorage
  data/                demo data and constants
  components/
    Toolbar.tsx        day navigation and the view toggle
    ViewSummary.tsx    one-line summary above the content (counts, or timeline hint)
    ShiftsView.tsx     shifts grouped by site; click a shift to open the panel
    EmployeesView.tsx  worker cards with a day timeline and status dropdown
    AssignPanel.tsx    side panel: free and unavailable workers, assign, cancel
    StatusSelect.tsx   working / sick / vacation / day off dropdown
```

`App` owns all state (data, selected day, view, selected shift) and passes it to the components as props. Components don't change data themselves; they call handlers such as `assignWorker` and `setStatus`, which update the state and save it to `localStorage`.

## Technical choices

- **React, TypeScript and Vite.** Types describe the domain, and state is kept in `App` and passed down as props.
- **Availability rules are plain functions** in `availability.ts`, separate from the UI. `getBlockingReasons` returns every reason a worker cannot take a shift, so the UI can explain it. An empty list means the worker is free.
- **A shift's status is calculated, not stored** (covered, needs a substitute, unassigned, cancelled), so it cannot get out of sync with the absences.
- **Dates and times are stored as plain strings** (`"2026-12-09"`, `"08:00"`) so they survive JSON in `localStorage`. They are converted with the Temporal API (`temporal-polyfill`) only where calculations are needed.
- **Data is saved as one object** under one `localStorage` key, with a version in the key name.

## Testing

`npm test` runs Vitest tests for the availability rules and shift statuses, using the demo scenarios above (an easy substitute, nobody available, a weekly hour limit, and so on). The UI was tested manually in the browser. The tests depend on the demo data, so changing it may require updating them.

## Limitations and ideas

- Fixed demo week; absences cover one day at a time.
- No travel time between sites.
- A sick worker's shifts still count towards their weekly hours until reassigned or cancelled.
- Cancelling only reminds the supervisor to inform the customer; nothing is sent.
- Working hours cannot be changed for a single date, and shifts cannot cross midnight.
- Data lives in one browser only (no backend or login).
- The UI is Finnish only, and there are no automated UI tests.
- No adding or editing sites, shifts, employees due to time limit and prioritization.
