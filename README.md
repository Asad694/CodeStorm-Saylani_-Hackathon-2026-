# CodeStorm-Saylani_-Hackathon-2026-

# Safar Saathi

**Smart Transportation for Karachi** · Built for Saylani CodeStorm

Safar Saathi helps you plan a trip across Karachi. Pick a starting point and a destination, then compare estimated fares and travel times for buses, rickshaws, bikes and cars.

**Live demo:** https://asad694.github.io/CodeStorm-Saylani_-Hackathon-2026-/

> **Note:** This is a hackathon MVP. Routes, distances, fares and timings are estimates or sample data, not live information. Confirm with the operator before you travel.

## Screenshots

### Plan your journey
![Journey planner form with From, To, passengers and fare options](screenshots/planner.png)

### Compare fares and travel times
![Comparison table of bus, rickshaw, bike and car options](screenshots/compare.png)

### Karachi corridor map
![Schematic map of Karachi stops and bus routes](screenshots/map.png)

### Search routes
![Green Line and Orange Line route cards](screenshots/routes.png)

### Favourite journeys
![A saved journey with Load, Edit and Remove buttons](screenshots/favourites.png)

### On mobile
<img src="screenshots/mobile.png" alt="Journey planner on a phone screen" width="300">

## How it works

```mermaid
flowchart LR
    A[Choose From and To] --> B[Set passengers, time and fare type]
    B --> C[Estimate distance]
    C --> D[Compare fares and times]
    D --> E[Save to favourites]
```

## Features

**Plan a journey**
- Choose from 24 Karachi stops, with a swap button
- Set passengers (1–6), departure time and traffic condition
- Apply a student (20% off) or senior (30% off) estimate to public transit
- Filter for air-conditioned options, or show the Pink Bus first
- Popular and recent trips for quick access

**Compare transport**
- Public transit, auto rickshaw, bike ride and AC car ride
- Sort by best value, fastest or cheapest
- Step-by-step stop timeline and fare breakdown
- Estimated monthly savings compared with a car
- Copy the trip summary or print it

**Explore**
- Interactive SVG map: click stops to set your trip
- Search 11 routes by number, area or stop name

**Save**
- Favourite journeys with custom labels
- Light and dark themes
- Data stays in your browser using `localStorage`

## Tech stack

- HTML5
- CSS3 (Grid, Flexbox, custom properties)
- Vanilla JavaScript
- Inline SVG for the map
- Google Fonts

No frameworks and no build step.

## Run locally

The script is loaded as a JavaScript module, so opening `index.html` by double-clicking will not work. Use a local server:

```bash
git clone https://github.com/asad694/CodeStorm-Saylani_-Hackathon-2026-.git
cd CodeStorm-Saylani_-Hackathon-2026-
python -m http.server 8000
```

Then open <http://localhost:8000>. The **Live Server** extension in VS Code also works.

## Project structure

```
├── index.html    # Page structure
├── style.css     # Styles, themes, responsive and print layouts
├── script.js     # Data, calculations and interactions
├── images/       # Photos and favicon
└── screenshots/  # Pictures used in this README
```

## How estimates work

- **Distance:** straight-line distance between stops, plus 28% for roads (minimum 2 km)
- **Duration:** waiting time plus travel time at an assumed speed, slower in rush hour
- **Fares:** fixed fares per bus route (distance-based for local buses); base fare plus per-km rate for rickshaw, bike and car
- **Best value:** a score weighted 58% on fare and 42% on time

## Known limitations

- Stop locations and route stop lists are simplified
- When no direct route exists, the transfer option is a general estimate and may not match a real bus connection
- No live traffic, GPS tracking or ticket booking

## Future improvements

- Verified route and fare data
- Real transfer search between routes
- Urdu language support

## Author

**Asad**, Computer Science student at SSUET
