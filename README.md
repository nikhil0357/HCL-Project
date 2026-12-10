# BOUNDARY

<p align="center">
  <img src="docs/screenshots/home.png" alt="BOUNDARY homepage" width="100%">
</p>

**BOUNDARY** is a premium, responsive IPL exploration platform built around the people, franchises, rivalries, matches, records, seasons, and venues that define the Indian Premier League.

> **Tagline:** Where every inning has a story.

The project uses an editorial sports-media visual language rather than a conventional dashboard: strong typography, asymmetrical layouts, structured tables, distinctive franchise colors, and purposeful interaction.

## Project highlights

- Complete React Router navigation across all major IPL experiences
- Global search across teams, players, matches, seasons, venues, records, and rivalries
- Searchable and filterable franchise, player, match, record, and venue directories
- Dedicated team, player, match, rivalry, season, and venue detail pages
- Interactive Recharts visualizations for player careers, match progression, and cricket comparisons
- Responsive desktop, tablet, and mobile layouts
- Accessible labels, semantic HTML, keyboard-friendly controls, and reduced-motion support
- Clearly labeled static demonstration data with season and match references
- Original geometric BOUNDARY logo and favicon-ready SVG mark

## Feature screenshots

Screenshots were captured at a 1440 × 1000 desktop viewport from the production preview.

### Homepage

The full-width stadium hero introduces the IPL universe, key tournament statistics, featured franchise navigation, editorial stories, and the legacy collection.

![BOUNDARY homepage](docs/screenshots/home.png)

### Franchise world

The franchise directory presents all ten 2024 IPL franchises with city, title history, and direct links to individual profiles.

![Franchise directory](docs/screenshots/teams.png)

### Franchise profile

Each franchise profile includes identity, home venue, founding year, championship records, and representative historical players.

![Chennai Super Kings profile](docs/screenshots/team-profile.png)

### Player gallery

The player directory supports name search and filters for role and franchise.

![Player gallery](docs/screenshots/players.png)

### Player profile

Player profiles combine career snapshots, batting and bowling details, team identity, and an interactive season chart.

![MS Dhoni player profile](docs/screenshots/player-profile.png)

### Match explorer

The match explorer provides season and status filters, team and venue search, and a curated archive of landmark fixtures.

![Match explorer](docs/screenshots/matches.png)

### Match profile

Match detail pages show team scores, result, venue, player of the match, and a visual match-flow chart.

![2024 final match profile](docs/screenshots/match-profile.png)

### Rivalry room

The rivalry room presents major head-to-head matchups with win totals, match counts, and franchise identities.

![Rivalry room](docs/screenshots/rivalries.png)

### Rivalry profile

Rivalry profiles include total matches, team wins, no-results, highest score, closest finish, and a historical timeline.

![MI vs CSK rivalry profile](docs/screenshots/rivalry-profile.png)

### Season journey

The season index provides an editorial timeline of recent IPL campaigns and champions.

![Season journey](docs/screenshots/seasons.png)

### Season profile

Season pages include champion, runner-up, Orange Cap, Purple Cap, final result, season switcher, and complete points table.

![IPL 2024 season profile](docs/screenshots/season-profile.png)

### Record book

The record book is searchable and filterable by batting, bowling, fielding, team, and historical categories.

![IPL record book](docs/screenshots/records.png)

### Legacy collection

The legacy collection presents influential IPL careers in a visually distinct archival layout.

![Legacy collection](docs/screenshots/legends.png)

### Cricket lab

The cricket lab provides interactive player comparisons with switchable runs and wickets metrics.

![Cricket lab](docs/screenshots/cricket-lab.png)

### Venue explorer

The venue directory compares stadium capacity, matches hosted, and average first-innings scores.

![Venue explorer](docs/screenshots/venues.png)

### Venue profile

Venue profiles summarize matches hosted, capacity, scoring records, and representative venue statistics.

![Wankhede Stadium profile](docs/screenshots/venue-profile.png)

## Routes

| Route | Experience |
| --- | --- |
| `/` | Homepage and featured IPL stories |
| `/teams` | Franchise directory |
| `/teams/:teamId` | Franchise profile |
| `/players` | Searchable player gallery |
| `/players/:playerId` | Player profile and season chart |
| `/matches` | Filterable match explorer |
| `/matches/:matchId` | Match summary and match flow |
| `/rivalries` | Rivalry directory |
| `/rivalries/:rivalryId` | Head-to-head rivalry profile |
| `/seasons` | Season timeline |
| `/seasons/:year` | Season details and points table |
| `/records` | Searchable record book |
| `/legends` | IPL legacy collection |
| `/lab` | Interactive cricket comparison lab |
| `/venues` | Venue directory |
| `/venues/:venueId` | Venue profile |

## Technology stack

- **React 19** and **TypeScript**
- **Vite 7** for development and production builds
- **React Router 7** for navigation
- **Recharts** for interactive charts
- **CSS** for the custom editorial design system
- **ESLint** and TypeScript project references for validation

## Project structure

```text
.
├── docs/
│   └── screenshots/          # Full-page feature screenshots
├── src/
│   ├── App.tsx               # Routes, pages, and application UI
│   ├── data.ts               # Structured demonstration data
│   ├── main.tsx              # React entry point
│   └── styles.css            # Responsive design system
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

## Run locally

### Requirements

- Node.js 18 or newer
- npm

### Installation and development

```bash
npm install
npm run dev
```

Open the local URL shown by Vite in the terminal.

### Production build

```bash
npm run build
npm run preview
```

## Validation

```bash
npm run lint
npm run build
```

The production build is generated in `dist/`.

## Data and accuracy

The application uses a curated static demonstration dataset in [`src/data.ts`](src/data.ts). It is designed for professional product presentation and is **not** a live score service or an official IPL statistical authority.

Where applicable, records include a season or match reference. Player and franchise profiles are presented as demonstration snapshots and do not imply current squad membership.

## Accessibility and responsiveness

- Semantic headings, landmarks, links, tables, labels, and controls
- Visible keyboard focus behavior
- Responsive navigation and layouts
- Horizontally manageable statistical tables
- Adaptive charts and card grids
- Reduced-motion support for users who prefer fewer animations

## Design direction

- Warm sand, deep forest green, graphite, muted cream, and restrained burnt orange
- Fraunces editorial headings paired with DM Sans interface typography
- Original geometric cricket-inspired BOUNDARY emblem
- No generic dashboard template, glassmorphism, neon palette, or decorative icon library
