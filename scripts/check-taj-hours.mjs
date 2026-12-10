#!/usr/bin/env node
/**
 * Compares lib/tajHours.ts with US Naval Observatory sunrise/sunset tables for Agra.
 * Run: node --experimental-strip-types scripts/check-taj-hours.mjs
 * Exits 1 if any date differs by more than 2 minutes, 2 if the reference could not be read.
 */
import { sunTimes, hhmm, TAJ_LAT, TAJ_LON } from '../lib/tajHours.ts';

const dates = process.argv.slice(2).length
    ? process.argv.slice(2)
    : ['2026-12-15', '2027-01-15', '2027-02-14', '2027-03-21', '2027-04-18', '2027-05-16',
       '2027-06-21', '2027-07-18', '2027-08-15', '2027-09-23', '2027-10-02', '2027-11-07', '2027-12-22'];

const toMin = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
let worst = 0;
let read = 0;
for (const iso of dates) {
    const [y, m, d] = iso.split('-').map(Number);
    const ours = sunTimes({ y, m, d });
    let ref = null;
    try {
        const res = await fetch(`https://aa.usno.navy.mil/api/rstt/oneday?date=${iso}&coords=${TAJ_LAT},${TAJ_LON}&tz=5.5`);
        const json = await res.json();
        const sun = json?.properties?.data?.sundata ?? [];
        const rise = sun.find((x) => x.phen === 'Rise')?.time;
        const set = sun.find((x) => x.phen === 'Set')?.time;
        if (rise && set) ref = { rise: toMin(rise), set: toMin(set) };
    } catch { /* reported below */ }
    if (!ref) { console.log(`${iso}  ours ${hhmm(ours.sunriseMin)} / ${hhmm(ours.sunsetMin)}   reference not available`); continue; }
    read += 1;
    const dr = Math.round(ours.sunriseMin) - ref.rise;
    const ds = Math.round(ours.sunsetMin) - ref.set;
    worst = Math.max(worst, Math.abs(dr), Math.abs(ds));
    console.log(`${iso}  sunrise ${hhmm(ours.sunriseMin)} (USNO ${hhmm(ref.rise)}, ${dr >= 0 ? '+' : ''}${dr})   sunset ${hhmm(ours.sunsetMin)} (USNO ${hhmm(ref.set)}, ${ds >= 0 ? '+' : ''}${ds})`);
}
if (!read) { console.error('Could not read the USNO reference.'); process.exit(2); }
console.log(`Compared ${read} date(s). Largest difference: ${worst} minute(s).`);
process.exit(worst > 2 ? 1 : 0);
