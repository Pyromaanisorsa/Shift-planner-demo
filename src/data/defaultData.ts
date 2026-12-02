import type {Shift, Site, Worker} from "../types"

// Template workers for demo
export const defaultWorkers: Worker[] = [
    {
        id: 'w1', name: 'Aino Bihvo', skills: ['basic', 'window'],
        defaultTimeRange: { start: '07:00', end: '17:00' }, weeklyHourLimit: 37.5,
        weekdayTimeRanges: [
            { weekday: 'sat', timeRange: null }
        ]
    },
    {
        id: 'w2', name: 'Petri Alokas', skills: ['basic'],
        defaultTimeRange: { start: '09:00', end: '20:00' }, weeklyHourLimit: 20,
        weekdayTimeRanges: []
    },
    {
        id: 'w3', name: 'Frank West', skills: ['basic', 'hospital'],
        defaultTimeRange: { start: '06:00', end: '15:00' }, weeklyHourLimit: 29,
        weekdayTimeRanges: [
            { weekday: 'tue', timeRange: {start: '08:00', end: '16:00'} },
            { weekday: 'sun', timeRange: null }
        ]
    },
    {
        id: 'w4', name: 'Matti Myöhäinen', skills: ['basic', 'window', 'floorCare'],
        defaultTimeRange: { start: '07:00', end: '15:00' }, weeklyHourLimit: 32,
        weekdayTimeRanges: [
            { weekday: 'mon', timeRange: {start: '06:00', end: '14:00'} },
            { weekday: 'wed', timeRange: {start: '14:00', end: '21:00'} },
            { weekday: 'sat', timeRange: {start: '09:00', end: '19:00'} }
        ]
    },
    {
        id: 'w5', name: 'Sara Demo', skills: ['basic', 'window', 'floorCare', 'hospital'],
        defaultTimeRange: { start: '06:00', end: '20:00' }, weeklyHourLimit: 38,
        weekdayTimeRanges: [
            { weekday: 'wed', timeRange: null },
            { weekday: 'sun', timeRange: {start: '07:00', end: '16:00'} }
        ]
    },
    {
        id: 'w6', name: 'Herkko Hermoton', skills: ['basic', 'floorCare'],
        defaultTimeRange: { start: '07:00', end: '15:00' }, weeklyHourLimit: 31.5,
        weekdayTimeRanges: [
            { weekday: 'tue', timeRange: null },
            { weekday: 'wed', timeRange: {start: '06:00', end: '20:00'} },
            { weekday: 'fri', timeRange: null },
            { weekday: 'sat', timeRange: {start: '07:00', end: '19:00'} }
        ]
    }
]

// Template sites for demo
export const defaultSites: Site[] = [
    { id: 's1', name: 'Kallismarket Toimisto', address: 'Esimerkkikatu 4, Piparila', requiredSkills: ['basic'] },
    { id: 's2', name: 'Toimistotalo Pohjantähti', address: 'Kalantie 13, Testilaakso', requiredSkills: ['window'] },
    { id: 's3', name: 'Kauppakeskus Heist', address: 'Männynkuja 2, Hanvaa', requiredSkills: ['floorCare'] },
    { id: 's4', name: 'Terveysasema B', address: 'Ratikkatiekatu 4, Veturila', requiredSkills: ['hospital'] },
    { id: 's5', name: 'Gigazone', address: 'Keskustatie 1, Terala', requiredSkills: ['basic', 'floorCare'] }
]

// Template shifts for demo for one week (Mon 2026-12-07 - Sun 2026-12-13)
export const defaultShifts: Shift[] = [
    // Monday
    { id: 'sh1', siteId: 's4', workerId: 'w3', date: '2026-12-07', timeRange: { start: '07:00', end: '11:00' } },
    { id: 'sh2', siteId: 's3', workerId: 'w4', date: '2026-12-07', timeRange: { start: '06:00', end: '10:00' } },
    { id: 'sh3', siteId: 's2', workerId: 'w1', date: '2026-12-07', timeRange: { start: '08:00', end: '11:00' } },
    { id: 'sh4', siteId: 's5', workerId: 'w6', date: '2026-12-07', timeRange: { start: '10:00', end: '14:00' } },
    { id: 'sh5', siteId: 's1', workerId: 'w2', date: '2026-12-07', timeRange: { start: '16:00', end: '20:00' } },
    // Tuesday
    // Demo case: w1 sick -> w4 can replace, w5 has an overlapping shift (sh8)
    { id: 'sh6', siteId: 's2', workerId: 'w1', date: '2026-12-08', timeRange: { start: '08:00', end: '11:00' } },
    { id: 'sh7', siteId: 's4', workerId: 'w3', date: '2026-12-08', timeRange: { start: '08:00', end: '12:00' } },
    { id: 'sh8', siteId: 's5', workerId: 'w5', date: '2026-12-08', timeRange: { start: '10:00', end: '14:00' } },
    { id: 'sh9', siteId: 's1', workerId: 'w2', date: '2026-12-08', timeRange: { start: '16:00', end: '20:00' } },
    // Wednesday
    // Demo case: w3 sick -> nobody available (w5 is off, others lack 'hospital')
    { id: 'sh10', siteId: 's4', workerId: 'w3', date: '2026-12-09', timeRange: { start: '07:00', end: '11:00' } },
    { id: 'sh11', siteId: 's3', workerId: 'w6', date: '2026-12-09', timeRange: { start: '06:00', end: '10:00' } },
    { id: 'sh12', siteId: 's2', workerId: 'w1', date: '2026-12-09', timeRange: { start: '12:00', end: '15:00' } },
    // Thursday
    { id: 'sh13', siteId: 's4', workerId: 'w5', date: '2026-12-10', timeRange: { start: '07:00', end: '11:00' } },
    { id: 'sh14', siteId: 's2', workerId: 'w4', date: '2026-12-10', timeRange: { start: '08:00', end: '12:00' } },
    { id: 'sh15', siteId: 's5', workerId: 'w6', date: '2026-12-10', timeRange: { start: '09:00', end: '13:00' } },
    // Demo case: unassigned -> w1 and w3 free, w2 would exceed weekly limit, others overlap
    { id: 'sh16', siteId: 's1', workerId: null, date: '2026-12-10', timeRange: { start: '10:00', end: '13:00' } },
    { id: 'sh17', siteId: 's1', workerId: 'w2', date: '2026-12-10', timeRange: { start: '16:00', end: '20:00' } },
    // Friday
    { id: 'sh18', siteId: 's4', workerId: 'w3', date: '2026-12-11', timeRange: { start: '07:00', end: '11:00' } },
    { id: 'sh19', siteId: 's3', workerId: 'w4', date: '2026-12-11', timeRange: { start: '08:00', end: '12:00' } },
    { id: 'sh20', siteId: 's2', workerId: 'w1', date: '2026-12-11', timeRange: { start: '09:00', end: '12:00' } },
    { id: 'sh21', siteId: 's1', workerId: 'w2', date: '2026-12-11', timeRange: { start: '16:00', end: '20:00' } },
    // Weekend
    { id: 'sh22', siteId: 's1', workerId: 'w2', date: '2026-12-12', timeRange: { start: '10:00', end: '12:00' } },
    { id: 'sh23', siteId: 's5', workerId: 'w6', date: '2026-12-12', timeRange: { start: '09:00', end: '13:00' } },
    { id: 'sh24', siteId: 's3', workerId: 'w5', date: '2026-12-13', timeRange: { start: '09:00', end: '13:00' } }
]