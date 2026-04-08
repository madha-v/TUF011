# 🗓️ Wall Calendar — Interactive Component

A polished, interactive wall calendar component built as a self-contained HTML file and a full React project. Features a physical wall calendar aesthetic with generative monthly artwork, day-range selection, and an integrated notes system.

---

## ✨ Features

### Core
- **Wall Calendar Aesthetic** — Spiral binding, paper texture, lined notes section, ring holes
- **Generative Monthly Art** — Canvas-drawn scene for each month (mountains, forests, beaches, autumn leaves, etc.) — unique palette and atmosphere per month
- **Day Range Selector** — Click start → click end, with live hover preview and duration counter
- **Integrated Notes** — Per-day, per-range, and per-month notes, all persisted in `localStorage`
- **Fully Responsive** — Side-by-side on desktop, stacked on mobile

### Extras
- **Holiday Markers** — Gold pip on US holidays; listed in the left panel
- **Monthly Mood** — Each month has a unique mood label, color accent, and scene description
- **Month Navigation** — Previous/Next with "Today" shortcut
- **Notes Summary** — All notes for the month listed below the textarea
- **Autosave** — Notes save instantly to `localStorage`
- **Month-Themed Accent Colors** — UI accent shifts per month (gold in autumn, blue in winter, etc.)

---

## 🚀 Quick Start

### Option A: Zero Setup (Recommended for Demo)

Open `index.html` directly in any modern browser. No build step, no dependencies.

```bash
open index.html
# or: double-click index.html in Finder / Explorer
```

### Option B: React Project

```bash
cd wall-calendar
npm install
npm start
```

Runs on [http://localhost:3000](http://localhost:3000).

---

## 📁 Project Structure

```
wall-calendar/
├── index.html                  ← Standalone demo (zero dependencies)
├── package.json
├── public/
│   └── index.html
└── src/
    ├── App.js / App.css
    ├── index.js / index.css
    ├── hooks/
    │   ├── useCalendar.js      ← Calendar state & navigation
    │   └── useNotes.js         ← Notes CRUD + localStorage
    ├── utils/
    │   └── calendarUtils.js    ← Month themes, holidays, date helpers
    └── components/
        ├── WallCalendar.js/css ← Root layout component
        ├── MonthHero.js/css    ← Canvas art + overlay
        ├── CalendarNav.js/css  ← Month navigation bar
        ├── CalendarGrid.js/css ← Day grid with range states
        ├── SelectionSummary.js/css ← Range summary bar
        └── NotesPanel.js/css   ← Notes textarea + history
```

---

## 🎨 Design Choices

| Choice | Rationale |
|---|---|
| **Playfair Display** | Serif display font evokes printed almanacs and vintage calendars |
| **Crimson Pro** | Elegant body text, matches the editorial feel |
| **DM Mono** | Labels and metadata — precise, functional contrast to the serifs |
| **Canvas-generated art** | No image assets needed; unique per month/year; instant load |
| **Seeded random** | Same month/year always renders identically |
| **CSS variables for theming** | Accent color shifts per month without component re-theming |
| **localStorage** | Zero-backend persistence as required |
| **Single HTML file** | Reviewer can open instantly with no tooling |

---

## 🖱️ How to Use

1. **Navigate months** with ‹ › arrows or "Today"
2. **Select a range**: click a start date, then an end date (hover to preview)
3. **Write a note**: the notes section automatically targets your selection (range, day, or month)
4. **Clear selection** with the ✕ button to return to monthly note mode
5. **See all notes** in the summary list at the bottom of the notes panel

---

## 🔧 Tech Stack

- React 18 (component version)
- Vanilla HTML/CSS/JS (standalone version)
- HTML5 Canvas API (generative art)
- localStorage (persistence)
- Google Fonts (Playfair Display, Crimson Pro, DM Mono)

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| > 700px | Two-column: hero left, calendar right |
| ≤ 700px | Single column: hero top, calendar below |
| ≤ 380px | Compact grid, hidden range labels |
