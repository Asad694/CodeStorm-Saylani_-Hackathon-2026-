/* =====================================================================
   SAFAR SAATHI — Smart Transportation for Karachi (Complete Version)
   Pure Vanilla JavaScript (Beginner-friendly, commented, zero frameworks)

   Sections:
   1. Karachi Data (Stops, Transit Routes, Popular Trips, Discounts)
   2. Application State & localStorage Helpers
   3. Calculation Functions (Distance, Arrival Time, Fares, Savings)
   4. Interactive SVG Corridor Map Functions
   5. DOM Rendering Functions (Planner, Table, Details, Directory, Favourites)
   6. Event Listeners & User Actions
   7. Initialize App
   ===================================================================== */

// =====================================================================
// 1. KARACHI DATA (Stops, Transit Routes & Popular Trips)
// =====================================================================

const STOPS = [
  { id: "saddar", name: "Saddar (Empress Market)", area: "Central / South", lat: 24.8607, lng: 67.0285, labelDx: 10, labelDy: 4 },
  { id: "tower", name: "Tower", area: "Old City", lat: 24.8492, lng: 66.9985, labelDx: -10, labelDy: 16, anchor: "end" },
  { id: "clifton", name: "Clifton (Teen Talwar)", area: "South", lat: 24.8271, lng: 67.0329, labelDx: 10, labelDy: 5 },
  { id: "do-talwar", name: "Do Talwar / Boat Basin", area: "Clifton", lat: 24.8204, lng: 67.0241, labelDx: -8, labelDy: 16, anchor: "end" },
  { id: "iic", name: "I.I. Chundrigar Road", area: "Business District", lat: 24.8505, lng: 67.0099, labelDx: -10, labelDy: -10, anchor: "end" },
  { id: "numaish", name: "Numaish Chowrangi", area: "MA Jinnah Rd", lat: 24.8781, lng: 67.0384, labelDx: -10, labelDy: -8, anchor: "end" },
  { id: "gurumandir", name: "Guru Mandir", area: "Central", lat: 24.8832, lng: 67.0442, labelDx: 10, labelDy: -6 },
  { id: "nazimabad", name: "Nazimabad No. 7", area: "Central", lat: 24.9182, lng: 67.0338, labelDx: -10, labelDy: 4, anchor: "end" },
  { id: "north-nazimabad", name: "Hyderi / North Nazimabad", area: "Central", lat: 24.9371, lng: 67.0422, labelDx: 10, labelDy: -6 },
  { id: "surjani", name: "Surjani Town", area: "North", lat: 25.0252, lng: 67.0645, labelDx: 10, labelDy: 4 },
  { id: "orangi", name: "Orangi Town", area: "West", lat: 24.9498, lng: 66.9984, labelDx: 10, labelDy: 4 },
  { id: "liaquatabad", name: "Liaquatabad No. 10", area: "Central", lat: 24.9061, lng: 67.0484, labelDx: 10, labelDy: 14 },
  { id: "hassan-square", name: "Hassan Square", area: "Gulshan", lat: 24.9001, lng: 67.0757, labelDx: 10, labelDy: 14 },
  { id: "gulshan", name: "Gulshan Chowrangi", area: "East", lat: 24.9225, lng: 67.0942, labelDx: -8, labelDy: -10, anchor: "end" },
  { id: "ku", name: "University of Karachi", area: "East", lat: 24.9412, lng: 67.1147, labelDx: 10, labelDy: -6 },
  { id: "johar", name: "Gulistan-e-Johar (Johar Mor)", area: "East", lat: 24.9175, lng: 67.1251, labelDx: 10, labelDy: 14 },
  { id: "nursery", name: "Nursery (Shahrah-e-Faisal)", area: "PECHS", lat: 24.8639, lng: 67.0609, labelDx: 10, labelDy: 14 },
  { id: "karsaz", name: "Karsaz", area: "Shahrah-e-Faisal", lat: 24.8765, lng: 67.0878, labelDx: 10, labelDy: -8 },
  { id: "drigh-road", name: "Drigh Road", area: "Shahrah-e-Faisal", lat: 24.8888, lng: 67.1194, labelDx: 10, labelDy: 14 },
  { id: "airport", name: "Jinnah International Airport", area: "Malir", lat: 24.9065, lng: 67.1608, labelDx: 10, labelDy: 4 },
  { id: "korangi", name: "Korangi Crossing", area: "Korangi", lat: 24.8355, lng: 67.1125, labelDx: 10, labelDy: 4 },
  { id: "landhi", name: "Landhi / Quaidabad", area: "East / Malir", lat: 24.8551, lng: 67.2041, labelDx: -10, labelDy: 16, anchor: "end" },
  { id: "dha-phase2", name: "DHA Phase 2 (Sunset Blvd)", area: "DHA", lat: 24.8342, lng: 67.0631, labelDx: 10, labelDy: 14 },
  { id: "malir-cantt", name: "Malir Cantt / Check Post 6", area: "Malir", lat: 24.9372, lng: 67.1945, labelDx: -10, labelDy: -8, anchor: "end" },
];

const TRANSIT_ROUTES = [
  {
    id: "green-line",
    code: "GL-BRT",
    name: "Green Line BRT",
    category: "brt",
    categoryLabel: "BRT",
    color: "#15803d",
    fare: 55,
    frequency: "Every 4–6 min",
    distanceKm: 21,
    isAC: true,
    isWomenOnly: false,
    showOnMap: true,
    notes: "Dedicated AC lane · Fast during rush hour",
    stopIds: ["surjani", "north-nazimabad", "nazimabad", "gurumandir", "numaish", "saddar"],
  },
  {
    id: "orange-line",
    code: "OL-BRT",
    name: "Orange Line BRT",
    category: "brt",
    categoryLabel: "BRT",
    color: "#c2410c",
    fare: 25,
    frequency: "Every 6–8 min",
    distanceKm: 3.9,
    isAC: true,
    isWomenOnly: false,
    showOnMap: true,
    notes: "Feeder link connecting Orangi to Green Line",
    stopIds: ["orangi", "nazimabad", "north-nazimabad"],
  },
  {
    id: "pbs-r1",
    code: "R1",
    name: "Peoples Bus Service R1",
    category: "peoples",
    categoryLabel: "Peoples Bus",
    color: "#b91c1c",
    fare: 50,
    frequency: "Every 10–12 min",
    distanceKm: 29,
    isAC: true,
    isWomenOnly: false,
    showOnMap: true,
    notes: "Air-conditioned · Model Colony to Dockyard",
    stopIds: ["malir-cantt", "airport", "drigh-road", "karsaz", "nursery", "saddar", "iic", "tower"],
  },
  {
    id: "pbs-r2",
    code: "R2",
    name: "Peoples Bus Service R2",
    category: "peoples",
    categoryLabel: "Peoples Bus",
    color: "#dc2626",
    fare: 50,
    frequency: "Every 12–15 min",
    distanceKm: 30,
    isAC: true,
    isWomenOnly: false,
    showOnMap: true,
    notes: "Air-conditioned · North Karachi to Landhi",
    stopIds: ["north-nazimabad", "nazimabad", "liaquatabad", "hassan-square", "drigh-road", "landhi"],
  },
  {
    id: "pbs-r3",
    code: "R3",
    name: "Peoples Bus Service R3",
    category: "peoples",
    categoryLabel: "Peoples Bus",
    color: "#991b1b",
    fare: 50,
    frequency: "Every 10–15 min",
    distanceKm: 31,
    isAC: true,
    isWomenOnly: false,
    showOnMap: true,
    notes: "Air-conditioned · Power House to Korangi",
    stopIds: ["north-nazimabad", "nazimabad", "liaquatabad", "hassan-square", "karsaz", "nursery", "korangi"],
  },
  {
    id: "pbs-r9",
    code: "R9",
    name: "Peoples Bus Service R9",
    category: "peoples",
    categoryLabel: "Peoples Bus",
    color: "#b91c1c",
    fare: 50,
    frequency: "Every 15 min",
    distanceKm: 25,
    isAC: true,
    isWomenOnly: false,
    showOnMap: true,
    notes: "Air-conditioned · Gulshan to Tower",
    stopIds: ["ku", "gulshan", "hassan-square", "numaish", "saddar", "iic", "tower"],
  },
  {
    id: "pbs-r10",
    code: "R10",
    name: "Peoples Bus Service R10",
    category: "peoples",
    categoryLabel: "Peoples Bus",
    color: "#ef4444",
    fare: 50,
    frequency: "Every 12–15 min",
    distanceKm: 20,
    isAC: true,
    isWomenOnly: false,
    showOnMap: true,
    notes: "Air-conditioned · Numaish to Sea View / Clifton",
    stopIds: ["numaish", "saddar", "clifton", "do-talwar", "dha-phase2"],
  },
  {
    id: "ev-1",
    code: "EV-1",
    name: "Karachi Electric Bus EV-1",
    category: "ev",
    categoryLabel: "EV Bus",
    color: "#0b6e69",
    fare: 60,
    frequency: "Every 15–20 min",
    distanceKm: 24,
    isAC: true,
    isWomenOnly: false,
    showOnMap: true,
    notes: "Quiet electric AC · Airport to Clock Tower / Clifton",
    stopIds: ["airport", "drigh-road", "karsaz", "nursery", "dha-phase2", "clifton", "do-talwar"],
  },
  {
    id: "pink-1",
    code: "PINK",
    name: "Pink Bus Service (Women Only)",
    category: "ev",
    categoryLabel: "Pink Bus",
    color: "#be185d",
    fare: 50,
    frequency: "Every 20 min",
    distanceKm: 28,
    isAC: true,
    isWomenOnly: true,
    showOnMap: true,
    notes: "Women-only AC service · Model Colony to Tower",
    stopIds: ["malir-cantt", "johar", "gulshan", "hassan-square", "numaish", "saddar", "tower"],
  },
  {
    id: "local-w11",
    code: "W-11",
    name: "Local Mini Bus W-11",
    category: "local",
    categoryLabel: "Local Bus",
    color: "#1d4ed8",
    fare: 40,
    frequency: "Every 5–8 min",
    distanceKm: 22,
    isAC: false,
    isWomenOnly: false,
    showOnMap: false,
    notes: "Frequent non-AC coach · North Karachi to Keamari / Tower",
    stopIds: ["surjani", "north-nazimabad", "liaquatabad", "gurumandir", "numaish", "saddar", "iic", "tower"],
  },
  {
    id: "local-g17",
    code: "G-17",
    name: "Local Coach G-17",
    category: "local",
    categoryLabel: "Local Bus",
    color: "#2563eb",
    fare: 40,
    frequency: "Every 6–10 min",
    distanceKm: 23,
    isAC: false,
    isWomenOnly: false,
    showOnMap: false,
    notes: "Non-AC coach · Gulshan & Johar to Korangi / Saddar",
    stopIds: ["ku", "johar", "gulshan", "karsaz", "nursery", "saddar", "clifton"],
  },
];

const POPULAR_TRIPS = [
  { from: "saddar", to: "clifton", label: "Saddar → Clifton" },
  { from: "numaish", to: "gulshan", label: "Numaish → Gulshan" },
  { from: "north-nazimabad", to: "saddar", label: "Hyderi → Saddar" },
  { from: "airport", to: "tower", label: "Airport → Tower" },
];

const FARE_PROFILES = {
  standard: { label: "Standard fare", multiplier: 1, discountText: "0%" },
  student: { label: "Student pass (−20%)", multiplier: 0.8, discountText: "−20%" },
  senior: { label: "Senior / special (−30%)", multiplier: 0.7, discountText: "−30%" },
};

const STORAGE_KEYS = {
  favourites: "safar_saathi_favourites_v1",
  recents: "safar_saathi_recents_v1",
  theme: "safar_saathi_theme_v1",
};

// =====================================================================
// 2. APPLICATION STATE & localStorage HELPERS
// =====================================================================

const state = {
  fromId: "saddar",
  toId: "clifton",
  passengers: 1,
  departure: "now",
  traffic: "normal", // "normal" | "rush"
  fareProfile: "standard", // "standard" | "student" | "senior"
  ridePref: "all", // "all" | "ac" | "women"
  modeFilter: "all", // "all" | "public" | "shared" | "ride"
  sortBy: "value", // "value" | "fastest" | "cheapest"
  selectedOptionId: null,
  mapClickMode: "from", // "from" | "to"
  visibleMapLines: new Set(TRANSIT_ROUTES.filter((r) => r.showOnMap).map((r) => r.id)),
  dirFilter: "all",
  dirSearch: "",
  editingFavId: null,
  favourites: [],
  recents: [],
  currentOptions: [],
  currentDistanceKm: 0,
  theme: "light",
};

function loadArrayStorage(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.warn("Could not read localStorage:", err);
    return [];
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn("Could not write localStorage:", err);
  }
}

function loadTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    return saved === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("theme-toggle-btn");
  if (btn) {
    btn.textContent = theme === "dark" ? "Light theme" : "Dark theme";
  }
  try {
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  } catch {
    // Ignore storage errors in private browsing
  }
}

// =====================================================================
// 3. CALCULATION FUNCTIONS (Distance, Arrival Time, Fares, Savings)
// =====================================================================

function getStopById(stopId) {
  return STOPS.find((stop) => stop.id === stopId) || null;
}

function shortStopName(stop) {
  return stop ? stop.name.split(" (")[0] : "";
}

function calculateDistanceKm(fromStop, toStop) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const earthRadiusKm = 6371;
  const dLat = toRad(toStop.lat - fromStop.lat);
  const dLng = toRad(toStop.lng - fromStop.lng);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(fromStop.lat)) *
      Math.cos(toRad(toStop.lat)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const roadKm = Math.max(2.0, earthRadiusKm * c * 1.28);
  return Math.round(roadKm * 10) / 10;
}

// Format a clock string like "08:30 AM" plus minutes added
function formatArrivalTime(departureValue, addMinutes) {
  let baseDate = new Date();
  if (departureValue !== "now" && departureValue.includes(":")) {
    const [h, m] = departureValue.split(":").map(Number);
    baseDate.setHours(h, m, 0, 0);
  }
  const arrival = new Date(baseDate.getTime() + addMinutes * 60000);
  let hours = arrival.getHours();
  const mins = String(arrival.getMinutes()).padStart(2, "0");
  const suffix = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  return `${hours}:${mins} ${suffix}`;
}

function findDirectRoutes(fromId, toId) {
  return TRANSIT_ROUTES.filter(
    (route) => route.stopIds.includes(fromId) && route.stopIds.includes(toId)
  );
}

function getRouteSegmentStops(route, fromId, toId) {
  const startIdx = route.stopIds.indexOf(fromId);
  const endIdx = route.stopIds.indexOf(toId);
  if (startIdx === -1 || endIdx === -1) return [fromId, toId];
  if (startIdx <= endIdx) return route.stopIds.slice(startIdx, endIdx + 1);
  return route.stopIds.slice(endIdx, startIdx + 1).reverse();
}

function buildTransportOptions(fromId, toId, distanceKm, passengers, traffic, fareProfile, departure) {
  const isRush = traffic === "rush";
  const profile = FARE_PROFILES[fareProfile] || FARE_PROFILES.standard;
  const options = [];
  const directRoutes = findDirectRoutes(fromId, toId);

  // A. Direct Karachi Public Transit Routes
  if (directRoutes.length > 0) {
    directRoutes.forEach((route) => {
      const segmentIds = getRouteSegmentStops(route, fromId, toId);
      const stopsCount = Math.max(1, segmentIds.length - 1);

      let avgSpeed = 20;
      let rushMultiplier = 1.35;
      let waitMin = 6;
      if (route.category === "brt") {
        avgSpeed = 29;
        rushMultiplier = 1.1;
        waitMin = 4;
      } else if (route.category === "local") {
        avgSpeed = 17;
        rushMultiplier = 1.4;
        waitMin = 5;
      } else if (route.category === "ev") {
        avgSpeed = 21;
        rushMultiplier = 1.3;
        waitMin = 9;
      }

      const durationMin = Math.round(waitMin + (distanceKm / avgSpeed) * 60 * (isRush ? rushMultiplier : 1));
      const basePerPax =
        route.category === "local"
          ? Math.round((30 + distanceKm * 3.5) / 5) * 5
          : route.fare;

      const discountedPerPax = Math.max(15, Math.round((basePerPax * profile.multiplier) / 5) * 5);
      const totalFare = discountedPerPax * passengers;

      const formulaRows = [
        {
          label: route.category === "local" ? `Standard estimate (${distanceKm} km)` : `Standard corridor fare (${route.code})`,
          value: `Rs. ${basePerPax}`,
        },
        ...(fareProfile !== "standard"
          ? [{ label: `Discount (${profile.label})`, value: `−Rs. ${basePerPax - discountedPerPax}` }]
          : []),
        { label: "Passengers", value: `× ${passengers}` },
        { label: "Rush hour fare surge", value: "Rs. 0 (fixed)" },
        { label: "Total single trip", value: `Rs. ${totalFare}`, isTotal: true },
        { label: "Est. monthly (22 days round trip)", value: `Rs. ${(totalFare * 44).toLocaleString()}`, isMeta: true },
      ];

      options.push({
        id: `route-${route.id}`,
        group: "public",
        name: route.name,
        code: route.code,
        color: route.color,
        badgeText: route.categoryLabel,
        isAC: route.isAC,
        isWomenOnly: route.isWomenOnly,
        routeSummary: `Direct · ${stopsCount} stop${stopsCount === 1 ? "" : "s"} · ${route.frequency}`,
        comfortNote: route.isWomenOnly
          ? "Women-only AC"
          : route.isAC
          ? "Air-conditioned"
          : "Non-AC coach",
        durationMin,
        arrivalText: formatArrivalTime(departure, durationMin),
        waitMin,
        totalFare,
        perPersonFare: discountedPerPax,
        pricingNote:
          passengers > 1
            ? `Rs. ${discountedPerPax} × ${passengers} pax`
            : fareProfile !== "standard"
            ? `${profile.discountText} pass applied`
            : "Flat per passenger",
        segmentIds,
        formulaRows,
      });
    });
  } else {
    const baseFeeder = 80;
    const discountedFeeder = Math.round((baseFeeder * profile.multiplier) / 5) * 5;
    const totalFeederFare = discountedFeeder * passengers;
    const busMinutes = Math.round(10 + (distanceKm / 18) * 60 * (isRush ? 1.35 : 1));
    const midHub = distanceKm > 10 ? "numaish" : "saddar";
    const midHubId = midHub !== fromId && midHub !== toId ? midHub : "karsaz";

    options.push({
      id: "public-transfer",
      group: "public",
      name: "Peoples Bus + Feeder Transfer",
      code: "BUS",
      color: "#b91c1c",
      badgeText: "Transfer",
      isAC: true,
      isWomenOnly: false,
      routeSummary: `1 transfer near ${shortStopName(getStopById(midHubId))}`,
      comfortNote: "Mostly AC · Budget friendly",
      durationMin: busMinutes,
      arrivalText: formatArrivalTime(departure, busMinutes),
      waitMin: 10,
      totalFare: totalFeederFare,
      perPersonFare: discountedFeeder,
      pricingNote: passengers > 1 ? `Rs. ${discountedFeeder} × ${passengers} pax` : "Bus + feeder combined",
      segmentIds: [fromId, midHubId, toId],
      formulaRows: [
        { label: "Main bus + feeder link", value: `Rs. ${baseFeeder}` },
        ...(fareProfile !== "standard"
          ? [{ label: `Discount (${profile.label})`, value: `−Rs. ${baseFeeder - discountedFeeder}` }]
          : []),
        { label: "Passengers", value: `× ${passengers}` },
        { label: "Total single trip", value: `Rs. ${totalFeederFare}`, isTotal: true },
        { label: "Est. monthly (22 days round trip)", value: `Rs. ${(totalFeederFare * 44).toLocaleString()}`, isMeta: true },
      ],
    });
  }

  // B. Auto Rickshaw
  const rickshawsNeeded = Math.ceil(passengers / 3);
  const rickBase = 80;
  const rickDistCost = distanceKm * 28;
  const rickSurge = isRush ? 1.25 : 1;
  const singleRickFare = Math.round(((rickBase + rickDistCost) * rickSurge) / 10) * 10;
  const totalRickFare = singleRickFare * rickshawsNeeded;
  const rickPerPax = Math.round(totalRickFare / passengers);
  const rickDuration = Math.round(5 + (distanceKm / 21) * 60 * (isRush ? 1.4 : 1));

  options.push({
    id: "auto-rickshaw",
    group: "shared",
    name: "Auto Rickshaw",
    code: "AUTO",
    color: "#a16207",
    badgeText: "Auto",
    isAC: false,
    isWomenOnly: false,
    routeSummary: `${rickshawsNeeded} rickshaw${rickshawsNeeded === 1 ? "" : "s"} · Door-to-door`,
    comfortNote: "Open-air · Flexible stops",
    durationMin: rickDuration,
    arrivalText: formatArrivalTime(departure, rickDuration),
    waitMin: 5,
    totalFare: totalRickFare,
    perPersonFare: rickPerPax,
    pricingNote: passengers > 1 ? `Rs. ${rickPerPax}/person split` : "Per rickshaw (negotiable)",
    segmentIds: [fromId, toId],
    formulaRows: [
      { label: "Base flag-down fare", value: `Rs. ${rickBase}` },
      { label: `Distance (${distanceKm} km × Rs. 28)`, value: `Rs. ${Math.round(rickDistCost)}` },
      { label: isRush ? "Rush hour factor (1.25×)" : "Normal traffic factor", value: isRush ? `+Rs. ${Math.round((rickBase + rickDistCost) * 0.25)}` : "Rs. 0" },
      { label: "Rickshaws needed (max 3/auto)", value: `× ${rickshawsNeeded}` },
      { label: "Total single trip", value: `Rs. ${totalRickFare}`, isTotal: true },
      { label: "Est. monthly (22 days round trip)", value: `Rs. ${(totalRickFare * 44).toLocaleString()}`, isMeta: true },
    ],
  });

  // C. Bike Ride (App)
  const bikesNeeded = passengers;
  const bikeBase = 45;
  const bikeDistCost = distanceKm * 16;
  const bikeSurge = isRush ? 1.25 : 1;
  const singleBikeFare = Math.round(((bikeBase + bikeDistCost) * bikeSurge) / 5) * 5;
  const totalBikeFare = singleBikeFare * bikesNeeded;
  const bikeDuration = Math.round(4 + (distanceKm / 30) * 60 * (isRush ? 1.15 : 1));

  options.push({
    id: "bike-ride",
    group: "ride",
    name: "Bike Ride (App)",
    code: "BIKE",
    color: "#4338ca",
    badgeText: "Ride-Hail",
    isAC: false,
    isWomenOnly: false,
    routeSummary: `${bikesNeeded} bike${bikesNeeded === 1 ? "" : "s"} · Fastest in traffic`,
    comfortNote: "1 rider per bike · Helmet",
    durationMin: bikeDuration,
    arrivalText: formatArrivalTime(departure, bikeDuration),
    waitMin: 4,
    totalFare: totalBikeFare,
    perPersonFare: singleBikeFare,
    pricingNote: passengers > 1 ? `Rs. ${singleBikeFare} × ${bikesNeeded} bikes` : "Door-to-door solo ride",
    segmentIds: [fromId, toId],
    formulaRows: [
      { label: "Base booking fare", value: `Rs. ${bikeBase}` },
      { label: `Distance (${distanceKm} km × Rs. 16)`, value: `Rs. ${Math.round(bikeDistCost)}` },
      { label: isRush ? "Peak demand factor (1.25×)" : "Normal traffic factor", value: isRush ? `+Rs. ${Math.round((bikeBase + bikeDistCost) * 0.25)}` : "Rs. 0" },
      { label: "Bikes needed (1/rider)", value: `× ${bikesNeeded}` },
      { label: "Total single trip", value: `Rs. ${totalBikeFare}`, isTotal: true },
      { label: "Est. monthly (22 days round trip)", value: `Rs. ${(totalBikeFare * 44).toLocaleString()}`, isMeta: true },
    ],
  });

  // D. AC Car Ride (App)
  const carsNeeded = Math.ceil(passengers / 4);
  const carBase = 160;
  const carDistCost = distanceKm * 46;
  const carSurge = isRush ? 1.35 : 1;
  const singleCarFare = Math.round(((carBase + carDistCost) * carSurge) / 10) * 10;
  const totalCarFare = singleCarFare * carsNeeded;
  const carPerPax = Math.round(totalCarFare / passengers);
  const carDuration = Math.round(6 + (distanceKm / 26) * 60 * (isRush ? 1.45 : 1));

  options.push({
    id: "car-ride",
    group: "ride",
    name: "AC Car Ride (App)",
    code: "CAR",
    color: "#0f766e",
    badgeText: "Ride-Hail",
    isAC: true,
    isWomenOnly: false,
    routeSummary: `${carsNeeded} car${carsNeeded === 1 ? "" : "s"} · Private door-to-door`,
    comfortNote: "Air-conditioned · Up to 4 pax",
    durationMin: carDuration,
    arrivalText: formatArrivalTime(departure, carDuration),
    waitMin: 6,
    totalFare: totalCarFare,
    perPersonFare: carPerPax,
    pricingNote: passengers > 1 ? `Rs. ${carPerPax}/person split` : "Private AC vehicle",
    segmentIds: [fromId, toId],
    formulaRows: [
      { label: "Base booking fare", value: `Rs. ${carBase}` },
      { label: `Distance (${distanceKm} km × Rs. 46)`, value: `Rs. ${Math.round(carDistCost)}` },
      { label: isRush ? "Peak demand factor (1.35×)" : "Normal traffic factor", value: isRush ? `+Rs. ${Math.round((carBase + carDistCost) * 0.35)}` : "Rs. 0" },
      { label: "Cars needed (max 4/car)", value: `× ${carsNeeded}` },
      { label: "Total single trip", value: `Rs. ${totalCarFare}`, isTotal: true },
      { label: "Est. monthly (22 days round trip)", value: `Rs. ${(totalCarFare * 44).toLocaleString()}`, isMeta: true },
    ],
  });

  // Compute balanced "Best Value" score
  const maxFare = Math.max(...options.map((o) => o.totalFare));
  const maxTime = Math.max(...options.map((o) => o.durationMin));
  options.forEach((opt) => {
    const fareRatio = opt.totalFare / Math.max(1, maxFare);
    const timeRatio = opt.durationMin / Math.max(1, maxTime);
    opt.valueScore = fareRatio * 0.58 + timeRatio * 0.42;
  });

  return options;
}

function getSortedAndFilteredOptions() {
  let filtered = state.currentOptions.filter((opt) =>
    state.modeFilter === "all" ? true : opt.group === state.modeFilter
  );

  if (state.ridePref === "ac") {
    filtered = filtered.filter((opt) => opt.isAC);
  }

  return filtered.slice().sort((a, b) => {
    if (state.ridePref === "women") {
      if (a.isWomenOnly && !b.isWomenOnly) return -1;
      if (!a.isWomenOnly && b.isWomenOnly) return 1;
    }
    if (state.sortBy === "fastest") return a.durationMin - b.durationMin;
    if (state.sortBy === "cheapest") return a.totalFare - b.totalFare;
    return a.valueScore - b.valueScore;
  });
}

function getJourneyKey(fromId, toId) {
  return `${fromId}__${toId}`;
}

function isCurrentJourneySaved() {
  const key = getJourneyKey(state.fromId, state.toId);
  return state.favourites.some((fav) => fav.key === key);
}

// =====================================================================
// 4. INTERACTIVE SVG KARACHI CORRIDOR MAP
// =====================================================================

const MAP_BOUNDS = {
  width: 960,
  height: 540,
  padX: 74,
  padY: 56,
  minLat: 24.812,
  maxLat: 25.035,
  minLng: 66.988,
  maxLng: 67.212,
};

function projectStopToSvg(stop) {
  const usableW = MAP_BOUNDS.width - MAP_BOUNDS.padX * 2;
  const usableH = MAP_BOUNDS.height - MAP_BOUNDS.padY * 2;
  const x = MAP_BOUNDS.padX + ((stop.lng - MAP_BOUNDS.minLng) / (MAP_BOUNDS.maxLng - MAP_BOUNDS.minLng)) * usableW;
  const y = MAP_BOUNDS.padY + ((MAP_BOUNDS.maxLat - stop.lat) / (MAP_BOUNDS.maxLat - MAP_BOUNDS.minLat)) * usableH;
  return { x: Math.round(x), y: Math.round(y) };
}

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
  return el;
}

function renderMapLineToggles() {
  const container = document.getElementById("map-line-toggles");
  container.innerHTML = "";

  TRANSIT_ROUTES.filter((r) => r.showOnMap).forEach((route) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const isActive = state.visibleMapLines.has(route.id);
    btn.className = `map-line-btn${isActive ? " is-active" : ""}`;
    btn.setAttribute("aria-pressed", String(isActive));

    const swatch = document.createElement("span");
    swatch.className = "map-line-swatch";
    swatch.style.backgroundColor = route.color;
    swatch.setAttribute("aria-hidden", "true");

    const text = document.createElement("span");
    text.textContent = route.code;

    btn.append(swatch, text);
    btn.addEventListener("click", () => {
      if (state.visibleMapLines.has(route.id)) {
        state.visibleMapLines.delete(route.id);
      } else {
        state.visibleMapLines.add(route.id);
      }
      renderMapLineToggles();
      renderKarachiMap();
    });

    container.appendChild(btn);
  });
}

function renderKarachiMap() {
  const svg = document.getElementById("karachi-map-svg");
  svg.innerHTML = "";

  // Subtle background grid
  for (let gx = 120; gx < 960; gx += 120) {
    svg.appendChild(svgEl("line", { x1: gx, y1: 0, x2: gx, y2: 540, stroke: "var(--color-map-grid)", "stroke-width": 1 }));
  }
  for (let gy = 90; gy < 540; gy += 90) {
    svg.appendChild(svgEl("line", { x1: 0, y1: gy, x2: 960, y2: gy, stroke: "var(--color-map-grid)", "stroke-width": 1 }));
  }

  // Stylized Arabian Sea coastline along south-west Karachi
  svg.appendChild(
    svgEl("path", {
      d: "M 0 390 Q 100 415, 165 470 Q 250 518, 420 508 L 520 540 L 0 540 Z",
      fill: "var(--color-map-water)",
    })
  );
  const seaLabel = svgEl("text", {
    x: 56,
    y: 506,
    fill: "var(--color-ink-muted)",
    "font-size": 12,
    "font-weight": 600,
    opacity: 0.75,
  });
  seaLabel.textContent = "Arabian Sea";
  svg.appendChild(seaLabel);

  // Draw enabled transit route polylines
  TRANSIT_ROUTES.filter((r) => r.showOnMap && state.visibleMapLines.has(r.id)).forEach((route, idx) => {
    const offset = (idx % 3 - 1) * 1.6;
    const points = route.stopIds
      .map((id) => getStopById(id))
      .filter(Boolean)
      .map((s) => {
        const pt = projectStopToSvg(s);
        return `${pt.x + offset},${pt.y + offset}`;
      })
      .join(" ");

    svg.appendChild(
      svgEl("polyline", {
        points,
        fill: "none",
        stroke: route.color,
        "stroke-width": 3,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        opacity: 0.52,
      })
    );
  });

  // Highlight active journey path (direct route segment if available, else direct connector)
  const fromStop = getStopById(state.fromId);
  const toStop = getStopById(state.toId);
  if (fromStop && toStop) {
    const directMatches = findDirectRoutes(state.fromId, state.toId);
    const activeIds =
      directMatches.length > 0
        ? getRouteSegmentStops(directMatches[0], state.fromId, state.toId)
        : [state.fromId, state.toId];

    const activePoints = activeIds
      .map((id) => getStopById(id))
      .filter(Boolean)
      .map((s) => {
        const pt = projectStopToSvg(s);
        return `${pt.x},${pt.y}`;
      })
      .join(" ");

    svg.appendChild(
      svgEl("polyline", {
        points: activePoints,
        fill: "none",
        stroke: "var(--color-accent)",
        "stroke-width": 7,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        opacity: 0.25,
      })
    );
    svg.appendChild(
      svgEl("polyline", {
        points: activePoints,
        fill: "none",
        stroke: "var(--color-accent)",
        "stroke-width": 4,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        ...(directMatches.length === 0 ? { "stroke-dasharray": "8 6" } : {}),
      })
    );
  }

  // Draw interactive stop nodes + labels
  STOPS.forEach((stop) => {
    const pt = projectStopToSvg(stop);
    const isFrom = stop.id === state.fromId;
    const isTo = stop.id === state.toId;
    const isEndpoint = isFrom || isTo;

    const g = svgEl("g", {
      class: "map-stop-group",
      role: "button",
      tabindex: "0",
      "aria-label": `${stop.name} (${stop.area})`,
    });

    if (isEndpoint) {
      g.appendChild(
        svgEl("circle", {
          cx: pt.x,
          cy: pt.y,
          r: 12,
          fill: "var(--color-accent)",
          opacity: 0.2,
        })
      );
    }

    const dot = svgEl("circle", {
      class: "map-stop-dot",
      cx: pt.x,
      cy: pt.y,
      r: isEndpoint ? 7 : 5,
      fill: isFrom ? "var(--color-accent)" : isTo ? "#b91c1c" : "var(--color-surface)",
      stroke: isFrom ? "var(--color-surface)" : isTo ? "var(--color-surface)" : "var(--color-ink-secondary)",
      "stroke-width": isEndpoint ? 2.5 : 2,
    });
    g.appendChild(dot);

    const label = svgEl("text", {
      class: `map-stop-label${isEndpoint ? " is-endpoint" : ""}`,
      x: pt.x + (stop.labelDx || 10),
      y: pt.y + (stop.labelDy || 4),
      "text-anchor": stop.anchor || "start",
    });
    const tagPrefix = isFrom ? "From: " : isTo ? "To: " : "";
    label.textContent = `${tagPrefix}${shortStopName(stop)}`;
    g.appendChild(label);

    function handlePickStop() {
      if (state.mapClickMode === "from") {
        state.fromId = stop.id;
        document.getElementById("from-select").value = stop.id;
        // Automatically switch to picking destination next for effortless UX
        state.mapClickMode = "to";
        syncMapClickModeUI();
      } else {
        state.toId = stop.id;
        document.getElementById("to-select").value = stop.id;
      }

      if (state.fromId !== state.toId) {
        hidePlannerError();
        runJourneySearch(false);
      } else {
        renderKarachiMap();
      }
    }

    g.addEventListener("click", handlePickStop);
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handlePickStop();
      }
    });

    svg.appendChild(g);
  });

  // Update map status bar
  const corridorEl = document.getElementById("map-active-corridor");
  if (fromStop && toStop) {
    corridorEl.textContent = `${shortStopName(fromStop)} → ${shortStopName(toStop)} (${state.currentDistanceKm} km)`;
  }
}

function syncMapClickModeUI() {
  document.querySelectorAll("[data-map-mode]").forEach((btn) => {
    const active = btn.dataset.mapMode === state.mapClickMode;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  const hint = document.getElementById("map-hint-text");
  hint.textContent =
    state.mapClickMode === "from"
      ? "Click any stop on the map to set your starting point (From)."
      : "Click any stop on the map to set your destination (To).";
}

// =====================================================================
// 5. DOM RENDERING FUNCTIONS
// =====================================================================

function populateStopSelects() {
  const selectIds = ["from-select", "to-select", "fav-new-from", "fav-new-to"];
  selectIds.forEach((id) => {
    const select = document.getElementById(id);
    if (!select) return;
    select.innerHTML = "";
    STOPS.forEach((stop) => {
      const opt = document.createElement("option");
      opt.value = stop.id;
      opt.textContent = `${stop.name} — ${stop.area}`;
      select.appendChild(opt);
    });
  });

  document.getElementById("from-select").value = state.fromId;
  document.getElementById("to-select").value = state.toId;
  document.getElementById("fav-new-from").value = "saddar";
  document.getElementById("fav-new-to").value = "ku";
}

function renderPopularTrips() {
  const container = document.getElementById("quick-corridors-list");
  container.innerHTML = "";

  POPULAR_TRIPS.forEach((trip) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quick-link-btn";
    btn.textContent = trip.label;
    btn.addEventListener("click", () => {
      state.fromId = trip.from;
      state.toId = trip.to;
      document.getElementById("from-select").value = trip.from;
      document.getElementById("to-select").value = trip.to;
      hidePlannerError();
      runJourneySearch(true);
    });
    container.appendChild(btn);
  });
}

function renderRecentSearches() {
  const wrap = document.getElementById("recent-searches-wrap");
  const list = document.getElementById("recent-searches-list");
  list.innerHTML = "";

  if (state.recents.length === 0) {
    wrap.hidden = true;
    return;
  }

  wrap.hidden = false;
  state.recents.forEach((item) => {
    const fromStop = getStopById(item.fromId);
    const toStop = getStopById(item.toId);
    if (!fromStop || !toStop) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quick-link-btn";
    btn.textContent = `${shortStopName(fromStop)} → ${shortStopName(toStop)}`;
    btn.addEventListener("click", () => {
      state.fromId = item.fromId;
      state.toId = item.toId;
      document.getElementById("from-select").value = item.fromId;
      document.getElementById("to-select").value = item.toId;
      hidePlannerError();
      runJourneySearch(true);
    });
    list.appendChild(btn);
  });
}

function renderJourneyResults() {
  const fromStop = getStopById(state.fromId);
  const toStop = getStopById(state.toId);
  if (!fromStop || !toStop) return;

  const profileLabel = (FARE_PROFILES[state.fareProfile] || FARE_PROFILES.standard).label;
  document.getElementById("results-title").textContent = `${shortStopName(fromStop)} to ${shortStopName(toStop)}`;
  const trafficText = state.traffic === "rush" ? "Rush hour traffic" : "Normal traffic";
  const paxText = `${state.passengers} passenger${state.passengers === 1 ? "" : "s"}`;
  document.getElementById("results-meta").textContent = `${state.currentDistanceKm} km · ${trafficText} · ${paxText} · ${profileLabel}`;

  // Summary metrics + Monthly savings vs solo AC car (22 working days round trip = 44 trips)
  const cheapest = Math.min(...state.currentOptions.map((o) => o.totalFare));
  const fastest = Math.min(...state.currentOptions.map((o) => o.durationMin));
  const carOpt = state.currentOptions.find((o) => o.id === "car-ride");
  const publicOpts = state.currentOptions.filter((o) => o.group === "public");
  const cheapestPublic = publicOpts.length ? Math.min(...publicOpts.map((o) => o.totalFare)) : cheapest;
  const monthlySavings = carOpt ? Math.max(0, (carOpt.totalFare - cheapestPublic) * 44) : 0;
  const co2SavedKg = Math.round(state.currentDistanceKm * 0.14 * 10) / 10;

  document.getElementById("metric-distance").textContent = `${state.currentDistanceKm} km`;
  document.getElementById("metric-cheapest").textContent = `Rs. ${cheapest}`;
  document.getElementById("metric-fastest").textContent = `${fastest} min`;
  document.getElementById("metric-monthly-save").textContent = `Rs. ${monthlySavings.toLocaleString()}`;

  document.getElementById("commute-insight").textContent =
    `Regular commute estimate (22 working days round trip): choosing public transit over an AC car saves about Rs. ${monthlySavings.toLocaleString()}/month and ~${co2SavedKg} kg CO₂ per one-way trip.`;

  updateSaveButtonUI();

  // Render comparison table rows
  const rows = getSortedAndFilteredOptions();
  const tbody = document.getElementById("compare-tbody");
  const tableWrap = document.querySelector("#compare .table-wrap");
  const emptyBox = document.getElementById("compare-empty");
  tbody.innerHTML = "";

  if (rows.length === 0) {
    tableWrap.hidden = true;
    emptyBox.hidden = false;
    return;
  }

  tableWrap.hidden = false;
  emptyBox.hidden = true;

  rows.forEach((opt, index) => {
    const tr = document.createElement("tr");
    if (opt.id === state.selectedOptionId) {
      tr.classList.add("is-selected");
    }

    // 1. Mode column
    const tdMode = document.createElement("td");
    const modeCell = document.createElement("div");
    modeCell.className = "mode-cell";

    const nameRow = document.createElement("div");
    nameRow.className = "mode-name-row";
    const swatch = document.createElement("span");
    swatch.className = "mode-swatch";
    swatch.style.backgroundColor = opt.color;
    swatch.setAttribute("aria-hidden", "true");
    const nameEl = document.createElement("span");
    nameEl.className = "mode-name";
    nameEl.textContent = opt.name;
    nameRow.append(swatch, nameEl);

    const modeMeta = document.createElement("span");
    modeMeta.className = "mode-meta";
    const highlight =
      index === 0 && state.sortBy === "value"
        ? "Best value · "
        : opt.totalFare === cheapest
        ? "Lowest fare · "
        : opt.durationMin === fastest
        ? "Fastest · "
        : "";
    modeMeta.textContent = `${highlight}${opt.comfortNote}`;
    modeCell.append(nameRow, modeMeta);
    tdMode.appendChild(modeCell);

    // 2. Route & Notes column
    const tdRoute = document.createElement("td");
    const routeMain = document.createElement("div");
    routeMain.className = "route-cell-main";
    routeMain.textContent = opt.routeSummary;
    const routeSub = document.createElement("div");
    routeSub.className = "route-cell-sub";
    routeSub.textContent = `${opt.code} · ~${opt.waitMin} min wait`;
    tdRoute.append(routeMain, routeSub);

    // 3. Duration & Arrival column
    const tdTime = document.createElement("td");
    tdTime.className = "num-col";
    tdTime.setAttribute("data-label", "Duration & arrival");
    const timeMain = document.createElement("div");
    timeMain.className = "duration-primary mono";
    timeMain.textContent = `${opt.durationMin} min`;
    const timeSub = document.createElement("div");
    timeSub.className = "duration-sub mono";
    timeSub.textContent = `Arrives ~${opt.arrivalText}`;
    tdTime.append(timeMain, timeSub);

    // 4. Fare column
    const tdFare = document.createElement("td");
    tdFare.className = "num-col";
    tdFare.setAttribute("data-label", "Estimated fare");
    const fareMain = document.createElement("div");
    fareMain.className = "fare-primary mono";
    fareMain.textContent = `Rs. ${opt.totalFare}`;
    const fareSub = document.createElement("div");
    fareSub.className = "fare-sub";
    fareSub.textContent = opt.pricingNote;
    tdFare.append(fareMain, fareSub);

    // 5. Action column
    const tdAction = document.createElement("td");
    tdAction.className = "action-col";
    const detailBtn = document.createElement("button");
    detailBtn.type = "button";
    detailBtn.className = "btn btn-outline btn-sm";
    detailBtn.textContent = opt.id === state.selectedOptionId ? "Viewing" : "Details";
    detailBtn.addEventListener("click", () => {
      state.selectedOptionId = opt.id;
      renderJourneyResults();
      renderRouteDetailPanel(opt);
    });
    tdAction.appendChild(detailBtn);

    tr.append(tdMode, tdRoute, tdTime, tdFare, tdAction);
    tbody.appendChild(tr);
  });
}

function renderRouteDetailPanel(option) {
  const panel = document.getElementById("route-detail-panel");
  if (!option) {
    panel.hidden = true;
    return;
  }

  panel.hidden = false;
  document.getElementById("detail-kicker").textContent = `${option.badgeText} · ${option.comfortNote}`;
  document.getElementById("detail-title").textContent = `${option.name} — Rs. ${option.totalFare} (${option.durationMin} min, arrives ~${option.arrivalText})`;

  const stepsList = document.getElementById("detail-steps");
  stepsList.innerHTML = "";
  const stopsCount = Math.max(1, option.segmentIds.length - 1);
  const perSegmentMin = Math.max(2, Math.round((option.durationMin - option.waitMin) / stopsCount));

  option.segmentIds.forEach((stopId, idx) => {
    const stop = getStopById(stopId);
    if (!stop) return;
    const isStart = idx === 0;
    const isEnd = idx === option.segmentIds.length - 1;

    const li = document.createElement("li");
    li.className = `timeline-item${isStart || isEnd ? " is-endpoint" : ""}`;

    const marker = document.createElement("span");
    marker.className = "timeline-marker";
    marker.setAttribute("aria-hidden", "true");

    const textWrap = document.createElement("div");
    const stopNameEl = document.createElement("div");
    stopNameEl.className = "timeline-stop";
    stopNameEl.textContent = stop.name;
    const noteEl = document.createElement("div");
    noteEl.className = "timeline-note";
    noteEl.textContent = isStart
      ? `Board here (~${option.waitMin} min wait)`
      : isEnd
      ? `Arrive ~${option.arrivalText}`
      : stop.area;
    textWrap.append(stopNameEl, noteEl);

    const timeEl = document.createElement("span");
    timeEl.className = "timeline-time mono";
    const elapsed = isStart ? 0 : Math.min(option.waitMin + perSegmentMin * idx, option.durationMin);
    timeEl.textContent = isStart ? "Start" : `+${elapsed} min`;

    li.append(marker, textWrap, timeEl);
    stepsList.appendChild(li);
  });

  const fareBox = document.getElementById("detail-fare-box");
  fareBox.innerHTML = "";
  option.formulaRows.forEach((row) => {
    const div = document.createElement("div");
    div.className = `fare-row${row.isTotal ? " is-total" : ""}${row.isMeta ? " is-meta" : ""}`;
    const label = document.createElement("span");
    label.className = "fare-row-label";
    label.textContent = row.label;
    const value = document.createElement("span");
    value.className = "mono";
    value.textContent = row.value;
    div.append(label, value);
    fareBox.appendChild(div);
  });

  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function updateSaveButtonUI() {
  const btn = document.getElementById("save-favourite-btn");
  const label = document.getElementById("save-favourite-label");
  const icon = document.getElementById("fav-icon");
  const saved = isCurrentJourneySaved();

  btn.classList.toggle("is-saved", saved);
  label.textContent = saved ? "Saved" : "Save Journey";
  icon.setAttribute("fill", saved ? "currentColor" : "none");
}

function renderRouteDirectory() {
  const query = state.dirSearch.trim().toLowerCase();
  const clearBtn = document.getElementById("clear-search-btn");
  clearBtn.hidden = query.length === 0;

  const filtered = TRANSIT_ROUTES.filter((route) => {
    const matchesCategory = state.dirFilter === "all" || route.category === state.dirFilter;
    if (!matchesCategory) return false;
    if (!query) return true;

    const stopNames = route.stopIds
      .map((id) => {
        const s = getStopById(id);
        return s ? `${s.name} ${s.area}` : "";
      })
      .join(" ");

    const searchable = `${route.code} ${route.name} ${route.categoryLabel} ${route.notes} ${stopNames}`.toLowerCase();
    return searchable.includes(query);
  });

  document.getElementById("routes-count-meta").textContent = `Showing ${filtered.length} of ${TRANSIT_ROUTES.length} routes`;

  const grid = document.getElementById("routes-grid");
  const empty = document.getElementById("routes-empty");
  grid.innerHTML = "";

  if (filtered.length === 0) {
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  filtered.forEach((route) => {
    const card = document.createElement("article");
    card.className = "route-card";

    const header = document.createElement("div");
    header.className = "route-card-header";
    const code = document.createElement("span");
    code.className = "route-card-code";
    code.textContent = `${route.code} · ${route.categoryLabel}`;
    const fare = document.createElement("span");
    fare.className = "route-card-fare";
    fare.textContent = `Rs. ${route.fare}`;
    header.append(code, fare);

    const title = document.createElement("h3");
    title.className = "route-card-title";
    title.textContent = route.name;

    const meta = document.createElement("p");
    meta.className = "route-card-meta";
    meta.textContent = `${route.stopIds.length} key stops · ${route.distanceKm} km`;

    const stopsPreview = document.createElement("p");
    stopsPreview.className = "route-card-stops";
    stopsPreview.textContent = route.stopIds
      .map((id) => shortStopName(getStopById(id)))
      .join(" → ");

    const footer = document.createElement("div");
    footer.className = "route-card-footer";
    const freq = document.createElement("span");
    freq.className = "route-card-freq";
    freq.textContent = route.frequency;

    const useBtn = document.createElement("button");
    useBtn.type = "button";
    useBtn.className = "btn btn-outline btn-sm";
    useBtn.textContent = "Use Route";
    useBtn.addEventListener("click", () => {
      state.fromId = route.stopIds[0];
      state.toId = route.stopIds[route.stopIds.length - 1];
      document.getElementById("from-select").value = state.fromId;
      document.getElementById("to-select").value = state.toId;
      hidePlannerError();
      runJourneySearch(true);
    });

    footer.append(freq, useBtn);
    card.append(header, title, meta, stopsPreview, footer);
    grid.appendChild(card);
  });
}

function renderFavourites() {
  const grid = document.getElementById("favourites-grid");
  const empty = document.getElementById("favourites-empty");
  const count = document.getElementById("favourites-count");

  count.textContent = `${state.favourites.length} saved`;
  grid.innerHTML = "";

  if (state.favourites.length === 0) {
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  state.favourites.forEach((fav) => {
    const fromStop = getStopById(fav.fromId);
    const toStop = getStopById(fav.toId);
    if (!fromStop || !toStop) return;

    const card = document.createElement("article");
    card.className = "fav-card";

    const top = document.createElement("div");
    top.className = "fav-card-top";
    const titleWrap = document.createElement("div");

    const label = document.createElement("p");
    label.className = "fav-card-label";
    label.textContent = fav.label || "Saved commute";

    const title = document.createElement("h3");
    title.className = "fav-card-title";
    title.textContent = `${shortStopName(fromStop)} → ${shortStopName(toStop)}`;
    titleWrap.append(label, title);
    top.appendChild(titleWrap);

    const meta = document.createElement("p");
    meta.className = "fav-card-meta mono";
    meta.textContent = `${fav.distanceKm} km · from Rs. ${fav.lowestFare} · ~${fav.fastestMin} min`;
    card.append(top, meta);

    if (state.editingFavId === fav.key) {
      const editForm = document.createElement("form");
      editForm.className = "fav-edit-row";
      const input = document.createElement("input");
      input.type = "text";
      input.className = "fav-edit-input";
      input.value = fav.label || "";
      input.maxLength = 40;
      input.placeholder = "e.g. University Morning";
      input.setAttribute("aria-label", "Journey label");

      const saveBtn = document.createElement("button");
      saveBtn.type = "submit";
      saveBtn.className = "btn btn-primary btn-sm";
      saveBtn.textContent = "Save";

      const cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.className = "btn btn-outline btn-sm";
      cancelBtn.textContent = "Cancel";
      cancelBtn.addEventListener("click", () => {
        state.editingFavId = null;
        renderFavourites();
      });

      editForm.addEventListener("submit", (e) => {
        e.preventDefault();
        fav.label = input.value.trim() || "Saved commute";
        state.editingFavId = null;
        saveStorage(STORAGE_KEYS.favourites, state.favourites);
        renderFavourites();
      });

      editForm.append(input, saveBtn, cancelBtn);
      card.appendChild(editForm);
    }

    const actions = document.createElement("div");
    actions.className = "fav-card-actions";

    const loadBtn = document.createElement("button");
    loadBtn.type = "button";
    loadBtn.className = "btn btn-primary btn-sm";
    loadBtn.textContent = "Load";
    loadBtn.addEventListener("click", () => {
      state.fromId = fav.fromId;
      state.toId = fav.toId;
      document.getElementById("from-select").value = fav.fromId;
      document.getElementById("to-select").value = fav.toId;
      hidePlannerError();
      runJourneySearch(true);
    });

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "text-action-btn";
    editBtn.textContent = "Edit label";
    editBtn.addEventListener("click", () => {
      state.editingFavId = fav.key;
      renderFavourites();
    });

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "text-action-btn is-danger";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => {
      state.favourites = state.favourites.filter((item) => item.key !== fav.key);
      saveStorage(STORAGE_KEYS.favourites, state.favourites);
      renderFavourites();
      updateSaveButtonUI();
    });

    actions.append(loadBtn, editBtn, removeBtn);
    card.appendChild(actions);
    grid.appendChild(card);
  });
}

// =====================================================================
// 6. EVENT LISTENERS & USER ACTIONS
// =====================================================================

function showPlannerError(message) {
  const el = document.getElementById("planner-error");
  el.textContent = message;
  el.hidden = false;
}

function hidePlannerError() {
  const el = document.getElementById("planner-error");
  el.hidden = true;
  el.textContent = "";
}

let feedbackTimer = null;
function showSaveFeedback(message) {
  const el = document.getElementById("save-feedback");
  el.textContent = message;
  el.hidden = false;
  if (feedbackTimer) clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => {
    el.hidden = true;
  }, 3500);
}

function addToRecents(fromId, toId) {
  const key = getJourneyKey(fromId, toId);
  state.recents = state.recents.filter((r) => getJourneyKey(r.fromId, r.toId) !== key);
  state.recents.unshift({ fromId, toId });
  state.recents = state.recents.slice(0, 3);
  saveStorage(STORAGE_KEYS.recents, state.recents);
  renderRecentSearches();
}

function runJourneySearch(shouldScroll = false) {
  const fromStop = getStopById(state.fromId);
  const toStop = getStopById(state.toId);

  if (!fromStop || !toStop) {
    showPlannerError("Please select both a starting stop and a destination.");
    return;
  }

  if (state.fromId === state.toId) {
    showPlannerError("Starting point and destination must be different stops.");
    return;
  }

  hidePlannerError();

  state.currentDistanceKm = calculateDistanceKm(fromStop, toStop);
  state.currentOptions = buildTransportOptions(
    state.fromId,
    state.toId,
    state.currentDistanceKm,
    state.passengers,
    state.traffic,
    state.fareProfile,
    state.departure
  );
  state.selectedOptionId = null;
  document.getElementById("route-detail-panel").hidden = true;

  renderJourneyResults();
  renderKarachiMap();

  if (shouldScroll) {
    addToRecents(state.fromId, state.toId);
    document.getElementById("compare").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function syncTrafficButtons() {
  document.querySelectorAll("[data-traffic]").forEach((b) => {
    const active = b.dataset.traffic === state.traffic;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-pressed", String(active));
  });
}

function copyTripSummary() {
  const fromStop = getStopById(state.fromId);
  const toStop = getStopById(state.toId);
  const options = getSortedAndFilteredOptions().slice(0, 4);

  const lines = [
    `Safar Saathi — ${shortStopName(fromStop)} to ${shortStopName(toStop)}`,
    `Distance: ${state.currentDistanceKm} km | ${state.passengers} pax | ${state.traffic === "rush" ? "Rush hour" : "Normal traffic"}`,
    "",
    ...options.map((o) => `• ${o.name}: Rs. ${o.totalFare} (${o.durationMin} min, arrives ~${o.arrivalText})`),
  ];

  const text = lines.join("\n");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => showSaveFeedback("Trip summary copied to clipboard."))
      .catch(() => showSaveFeedback("Copy not available in this browser context."));
  } else {
    showSaveFeedback("Trip summary ready — use Print Trip to save a copy.");
  }
}

function setupEventListeners() {
  // Mobile menu toggle
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");
  menuBtn.addEventListener("click", () => {
    const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!isExpanded));
    mobileDrawer.hidden = isExpanded;
  });
  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuBtn.setAttribute("aria-expanded", "false");
      mobileDrawer.hidden = true;
    });
  });

  // Planner dropdown changes
  document.getElementById("from-select").addEventListener("change", (e) => {
    state.fromId = e.target.value;
    hidePlannerError();
    if (state.fromId !== state.toId) runJourneySearch(false);
  });
  document.getElementById("to-select").addEventListener("change", (e) => {
    state.toId = e.target.value;
    hidePlannerError();
    if (state.fromId !== state.toId) runJourneySearch(false);
  });

  // Swap button
  document.getElementById("swap-stops-btn").addEventListener("click", () => {
    const temp = state.fromId;
    state.fromId = state.toId;
    state.toId = temp;
    document.getElementById("from-select").value = state.fromId;
    document.getElementById("to-select").value = state.toId;
    hidePlannerError();
    if (state.fromId !== state.toId) runJourneySearch(false);
  });

  // Passenger stepper
  const paxDec = document.getElementById("pax-decrease");
  const paxInc = document.getElementById("pax-increase");
  const paxVal = document.getElementById("pax-count");
  function syncStepperButtons() {
    paxVal.textContent = String(state.passengers);
    paxDec.disabled = state.passengers <= 1;
    paxInc.disabled = state.passengers >= 6;
  }
  paxDec.addEventListener("click", () => {
    if (state.passengers > 1) {
      state.passengers -= 1;
      syncStepperButtons();
      runJourneySearch(false);
    }
  });
  paxInc.addEventListener("click", () => {
    if (state.passengers < 6) {
      state.passengers += 1;
      syncStepperButtons();
      runJourneySearch(false);
    }
  });
  syncStepperButtons();

  // Departure time auto-sets traffic condition
  document.getElementById("departure-select").addEventListener("change", (e) => {
    state.departure = e.target.value;
    if (state.departure === "08:30" || state.departure === "18:00") {
      state.traffic = "rush";
    } else {
      state.traffic = "normal";
    }
    syncTrafficButtons();
    runJourneySearch(false);
  });

  // Traffic toggle
  document.querySelectorAll("[data-traffic]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.traffic = btn.dataset.traffic;
      syncTrafficButtons();
      runJourneySearch(false);
    });
  });

  // Fare profile (Standard / Student / Senior)
  document.getElementById("fare-profile-select").addEventListener("change", (e) => {
    state.fareProfile = e.target.value;
    runJourneySearch(false);
  });

  // Comfort & safety preference
  document.getElementById("ride-pref-select").addEventListener("change", (e) => {
    state.ridePref = e.target.value;
    renderJourneyResults();
  });

  // Journey form submit
  document.getElementById("journey-form").addEventListener("submit", (e) => {
    e.preventDefault();
    runJourneySearch(true);
  });

  // Copy Summary & Print Trip
  document.getElementById("copy-summary-btn").addEventListener("click", copyTripSummary);
  document.getElementById("print-trip-btn").addEventListener("click", () => window.print());

  // Save / remove favourite journey
  document.getElementById("save-favourite-btn").addEventListener("click", () => {
    const key = getJourneyKey(state.fromId, state.toId);
    const existingIndex = state.favourites.findIndex((f) => f.key === key);

    if (existingIndex >= 0) {
      state.favourites.splice(existingIndex, 1);
      saveStorage(STORAGE_KEYS.favourites, state.favourites);
      showSaveFeedback("Removed from favourite journeys.");
    } else {
      const lowestFare = Math.min(...state.currentOptions.map((o) => o.totalFare));
      const fastestMin = Math.min(...state.currentOptions.map((o) => o.durationMin));
      state.favourites.unshift({
        key,
        fromId: state.fromId,
        toId: state.toId,
        label: "Saved commute",
        distanceKm: state.currentDistanceKm,
        lowestFare,
        fastestMin,
      });
      saveStorage(STORAGE_KEYS.favourites, state.favourites);
      showSaveFeedback("Saved to your favourite journeys.");
    }
    updateSaveButtonUI();
    renderFavourites();
  });

  // Mode filter tabs
  document.querySelectorAll("[data-mode-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.modeFilter = btn.dataset.modeFilter;
      document.querySelectorAll("[data-mode-filter]").forEach((b) => {
        const active = b.dataset.modeFilter === state.modeFilter;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderJourneyResults();
    });
  });

  document.getElementById("reset-mode-filter-btn").addEventListener("click", () => {
    state.modeFilter = "all";
    state.ridePref = "all";
    document.getElementById("ride-pref-select").value = "all";
    document.querySelectorAll("[data-mode-filter]").forEach((b) => {
      const active = b.dataset.modeFilter === "all";
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderJourneyResults();
  });

  // Sort dropdown
  document.getElementById("sort-select").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderJourneyResults();
  });

  // Close route detail panel
  document.getElementById("close-detail-btn").addEventListener("click", () => {
    state.selectedOptionId = null;
    document.getElementById("route-detail-panel").hidden = true;
    renderJourneyResults();
  });

  // Map click mode buttons (Pick From / Pick To)
  document.querySelectorAll("[data-map-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mapClickMode = btn.dataset.mapMode;
      syncMapClickModeUI();
    });
  });

  // Route directory live search & category filter
  const searchInput = document.getElementById("route-search-input");
  searchInput.addEventListener("input", (e) => {
    state.dirSearch = e.target.value;
    renderRouteDirectory();
  });
  document.getElementById("clear-search-btn").addEventListener("click", () => {
    state.dirSearch = "";
    searchInput.value = "";
    searchInput.focus();
    renderRouteDirectory();
  });
  document.querySelectorAll("[data-dir-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.dirFilter = btn.dataset.dirFilter;
      document.querySelectorAll("[data-dir-filter]").forEach((b) => {
        const active = b.dataset.dirFilter === state.dirFilter;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderRouteDirectory();
    });
  });
  document.getElementById("reset-route-search-btn").addEventListener("click", () => {
    state.dirSearch = "";
    state.dirFilter = "all";
    searchInput.value = "";
    document.querySelectorAll("[data-dir-filter]").forEach((b) => {
      const active = b.dataset.dirFilter === "all";
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderRouteDirectory();
  });

  // Add Custom Favourite inline panel
  const addFavForm = document.getElementById("add-fav-form");
  const addFavErr = document.getElementById("add-fav-error");
  document.getElementById("toggle-add-fav-btn").addEventListener("click", () => {
    addFavForm.hidden = !addFavForm.hidden;
    addFavErr.hidden = true;
  });
  document.getElementById("cancel-add-fav-btn").addEventListener("click", () => {
    addFavForm.hidden = true;
    addFavErr.hidden = true;
  });
  addFavForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const labelVal = document.getElementById("fav-new-label").value.trim() || "Saved commute";
    const fromVal = document.getElementById("fav-new-from").value;
    const toVal = document.getElementById("fav-new-to").value;

    if (fromVal === toVal) {
      addFavErr.textContent = "Please choose two different stops.";
      addFavErr.hidden = false;
      return;
    }
    const key = getJourneyKey(fromVal, toVal);
    if (state.favourites.some((f) => f.key === key)) {
      addFavErr.textContent = "This journey is already in your favourites.";
      addFavErr.hidden = false;
      return;
    }

    const dist = calculateDistanceKm(getStopById(fromVal), getStopById(toVal));
    const opts = buildTransportOptions(fromVal, toVal, dist, 1, "normal", "standard", "now");
    state.favourites.unshift({
      key,
      fromId: fromVal,
      toId: toVal,
      label: labelVal,
      distanceKm: dist,
      lowestFare: Math.min(...opts.map((o) => o.totalFare)),
      fastestMin: Math.min(...opts.map((o) => o.durationMin)),
    });
    saveStorage(STORAGE_KEYS.favourites, state.favourites);

    document.getElementById("fav-new-label").value = "";
    addFavForm.hidden = true;
    addFavErr.hidden = true;
    renderFavourites();
    updateSaveButtonUI();
  });

  // Footer theme toggle
  document.getElementById("theme-toggle-btn").addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
    renderKarachiMap();
  });

  // Inline footer reset data confirmation
  const confirmBar = document.getElementById("reset-confirm-bar");
  document.getElementById("reset-data-btn").addEventListener("click", () => {
    confirmBar.hidden = false;
    confirmBar.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  document.getElementById("confirm-reset-no").addEventListener("click", () => {
    confirmBar.hidden = true;
  });
  document.getElementById("confirm-reset-yes").addEventListener("click", () => {
    state.favourites = [];
    state.recents = [];
    saveStorage(STORAGE_KEYS.favourites, []);
    saveStorage(STORAGE_KEYS.recents, []);
    applyTheme("light");
    confirmBar.hidden = true;
    renderFavourites();
    renderRecentSearches();
    updateSaveButtonUI();
    renderKarachiMap();
    showSaveFeedback("All saved journeys, recent searches, and preferences were cleared.");
  });

  // Graceful image fallback
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      img.hidden = true;
      const fallback = img.parentElement && img.parentElement.querySelector(".media-fallback");
      if (fallback) fallback.hidden = false;
    });
  });
}

// =====================================================================
// 7. INITIALIZE APPLICATION
// =====================================================================

function initApp() {
  state.favourites = loadArrayStorage(STORAGE_KEYS.favourites);
  state.recents = loadArrayStorage(STORAGE_KEYS.recents);
  applyTheme(loadTheme());

  populateStopSelects();
  renderPopularTrips();
  renderRecentSearches();
  renderMapLineToggles();
  syncMapClickModeUI();
  setupEventListeners();

  runJourneySearch(false);
  renderRouteDirectory();
  renderFavourites();
}

initApp();
