/**
 * Delhi to Agra by road: the one place for every distance and road fact the site states.
 * Pages and posts read these values, so a number cannot drift between pages.
 *
 * Three kinds of fact, kept apart on purpose:
 *
 *  official  quoted from a government or authority page (the URL is beside it).
 *  measured  driving distance on OpenStreetMap road data, routed with OSRM on the date in
 *            ROUTE_CHECKED, from the named start to the road nearest the Taj Mahal.
 *            `expresswayKm` goes by way of Pari Chowk, where the Yamuna Expressway begins.
 *            `highwayKm` is the older highway through Faridabad, Palwal and Mathura, the route
 *            the engine picks when it is not steered. That figure from India Gate (205 km)
 *            agrees with the 204 km the official Taj Mahal site prints, which is the check on
 *            the method.
 *  ours      the company's own planning figure. Say "we plan on" wherever it is shown.
 *
 * To re-measure: route start -> 77.5112,28.4654 (Pari Chowk) -> 78.0421,27.1751 (Taj Mahal) on an
 * OSRM server, read `distance`, and update the rows and ROUTE_CHECKED together.
 */

export const ROUTE_CHECKED = "2026-12-10";
export const ROUTE_CHECKED_LABEL = "10 December 2026";

export const routeSources = {
  expressway: "https://yamunaexpresswayauthority.com/About-Us/Infrastructure/yamuna-expressway",
  expresswayFeatures: "https://yamunaexpresswayauthority.com/About-Us/Infrastructure/yamuna-expressway/salient-features",
  expresswayProject: "https://yamunaexpresswayauthority.com/About-Us/Infrastructure/yamuna-expressway/yamuna-expressway-project",
  expresswayProvisions: "https://yamunaexpresswayauthority.com/About-Us/Infrastructure/yamuna-expressway/provisions",
  expresswayTolls: "https://yamunaexpresswayauthority.com/About-Us/Infrastructure/yamuna-expressway/toll-rate-travel",
  authorityOverview: "https://www.yamunaexpresswayauthority.com/about-us/overview",
  tajRoadDistances: "https://www.tajmahal.gov.in/getting-around-taj-mahal.aspx",
  agraHowToReach: "https://agra.nic.in/how-to-reach/",
  highwayList: "https://nhai.gov.in/nhai/sites/default/files/mix_file/Details-of-National-Highways-as-on-31.03_1.pdf",
  gatimaanTimes: "https://www.pib.gov.in/newsite/PrintRelease.aspx?relid=138590",
  gatimaanNumbers: "https://www.pib.gov.in/newsite/PrintRelease.aspx?relid=138563",
  agraMetro: "https://agra.upmetrorail.com/pages/project-overview",
  agraMetroTimings: "https://agra.upmetrorail.com/pages/agra-metro-timings",
  delhiMetro: "https://www.delhimetrorail.com/pages/en/introduction",
  fog: "https://internal.imd.gov.in/press_release/20261204_pr_5549.pdf",
} as const;

/** official: Yamuna Expressway Industrial Development Authority */
export const expressway = {
  name: "Yamuna Expressway",
  km: 165.5,
  start: "Pari Chowk in Greater Noida",
  end: "Kuberpur on the Agra side",
  lanes: 6,
  opened: "9 August 2012",
  lightVehicleLimitKmh: 100,
  heavyVehicleLimitKmh: 60,
  /** the authority's figure for the expressway alone, Noida to Agra */
  authorityMinutes: 100,
  tollPlazas: [
    { name: "Jewar", kmStone: 38 },
    { name: "Mathura", kmStone: 95 },
    { name: "Agra", kmStone: 150 },
  ],
  tollFree: "1800 102 7777",
  /** measured: how much of the expressway a car bound for the Taj Mahal drives */
  usedForTajKm: 153,
} as const;

/** "Jewar, Mathura and Agra" */
export const tollPlazaNames = expressway.tollPlazas.map((p) => p.name).join(", ").replace(/, ([^,]+)$/, " and $1");

/** official: road distances printed by the official Taj Mahal site, from Agra */
export const officialKm = { delhi: 204, jaipur: 232, mathura: 56 } as const;

/** official: Agra district administration, page dated 28 May 2019, both roads together */
export const officialDriveTime = "about 4-5 hours depending on traffic and time of the day";

/** measured, rounded to the kilometre */
export const measuredRoutes = [
  { from: "Hazrat Nizamuddin station", expresswayKm: 210, highwayKm: 200 },
  { from: "India Gate", expresswayKm: 214, highwayKm: 205 },
  { from: "Connaught Place", expresswayKm: 215, highwayKm: 207 },
  { from: "New Delhi Railway Station", expresswayKm: 215, highwayKm: 208 },
  { from: "Delhi airport, Terminal 3", expresswayKm: 230, highwayKm: 215 },
] as const;

const byStart = (from: string) => {
  const row = measuredRoutes.find((r) => r.from === from);
  if (!row) throw new Error(`delhiAgraRoute: no measured route from "${from}"`);
  return row;
};

/** measured: the figure for a central Delhi hotel, and the one for an airport pickup */
export const centralKm = byStart("Connaught Place").expresswayKm;
export const airportKm = byStart("Delhi airport, Terminal 3").expresswayKm;
export const shortestKm = Math.min(...measuredRoutes.map((r) => r.expresswayKm));
export const longestKm = Math.max(...measuredRoutes.map((r) => r.expresswayKm));

export const toMiles = (km: number): number => Math.round(km * 0.621371);

/** ours: a planning figure, door to door by private car on the expressway */
export const driveTime = "3.5 to 4 hours";
export const driveTimeShort = "3.5–4 hours";

/** Both ways, for a same-day trip: twice the planning figure above. */
export const roundTripDriveTime = "7 to 8 hours";

/**
 * Onward distances from the Taj Mahal, measured the same way on the same day
 * (OSRM on OpenStreetMap data): Fatehpur Sikri 42.8 km, Mathura 63.2 km,
 * Jaipur (Hawa Mahal) 240.5 km. The official table gives Mathura 56 km and
 * Jaipur 232 km, city to city.
 */
export const fatehpurSikriKm = 40;
export const jaipurKm = 240;

/** Ready-made phrases, so every page says the same thing. */
export const roadPhrases = {
  /** "about 215 km" */
  central: `about ${centralKm} km`,
  /** "210 to 230 km" */
  range: `${shortestKm} to ${longestKm} km`,
  /** one sentence that is true for any Delhi pickup */
  sentence: `Agra is about ${centralKm} km from central Delhi by the Yamuna Expressway, and about ${airportKm} km from Delhi airport`,
  /** "about 134 miles" */
  centralMiles: `about ${toMiles(centralKm)} miles`,
} as const;
