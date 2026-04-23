# BillForge — Invoice Management App

A responsive invoice management application built with React.

## Live Demo
[Deploy to Vercel/Netlify after setup]

## Getting Started

### Prerequisites
- Node.js v16+
- npm or yarn

### Installation
```bash
npm install
npm start
```
The app runs at `http://localhost:3000`.

### Build for Production
```bash
npm run build
```

---

## Architecture

```
src/
├── components/
│   ├── App/            # Root component, state management
│   ├── SideNav/        # Navigation bar with theme toggle
│   ├── Invoices/       # Invoice list page
│   │   ├── Filter/     # Status filter dropdown
│   │   └── Empty/      # Empty state UI
│   ├── Invoice/        # Single invoice list item
│   ├── Receipt/        # Invoice detail view
│   │   ├── StatusBar/  # Edit / Delete / Mark as Settled bar
│   │   ├── Info/       # Invoice metadata display
│   │   └── Items/      # Line items table
│   ├── PopupWithForm/  # Create / edit invoice form (slide-in panel)
│   │   ├── SenderAddressFields/
│   │   ├── RecipientAddressFields/
│   │   ├── DatePicker/
│   │   ├── Payment/    # Payment terms selector
│   │   ├── ItemsFields/
│   │   └── PopupButtons/
│   ├── Demo/           # Landing/welcome screen
│   └── ProtectedRoute/ # Route guard
├── utils/
│   ├── data.json       # Seed invoice data
│   ├── date.js         # Date helpers
│   ├── utils.js        # Shared logic (filter, theme, invoice builder)
│   └── useFormAndValidation.js  # Custom validation hook
└── images/assets/      # SVG/PNG icons and illustrations
```

### State Management
All application state lives in `App.js` and is passed down via props. No external state library is used — React's `useState` and `useEffect` are sufficient for this scope.

### Data Persistence
- **Invoices** are stored in `localStorage` under the key `bf_invoices`, so data survives page refreshes.
- **Theme preference** (light / dark) is persisted under `bf_theme`.
- On first visit, the app seeds from `data.json`.

---

## Trade-offs

| Decision | Reason |
|---|---|
| Props-only state (no Redux/Zustand) | Keeps the bundle small; the component tree is shallow enough that prop drilling is manageable |
| localStorage over IndexedDB | Simpler API, sufficient for the data size involved |
| CSS Modules avoided | The project uses plain CSS with BEM naming, which is easier to read and debug at this scale |
| sessionStorage → localStorage | Ensures data and theme persist across browser sessions, not just tabs |

---

## Accessibility Notes
- Semantic HTML throughout (`<nav>`, `<section>`, `<ul>`, `<button>`, `<form>`, `<label>`)
- All form inputs have associated `<label>` elements
- Theme toggle button has a descriptive `aria-label` that updates with the current mode
- SVG logo has `role="img"` and `aria-label`
- Empty-state image has a meaningful `alt` attribute
- Color contrast meets WCAG AA in both light and dark modes

---

## Beyond Requirements
- Theme preference persists via `localStorage` (survives full browser close)
- Invoice data persists via `localStorage` (not just sessionStorage)
- Custom SVG logo mark (lightning bolt) replacing the original image asset
- Custom initials-based avatar replacing the original photo
- Seed data uses realistic Nigerian business context (Lagos, Abuja addresses)
- `aria-label` added to nav and interactive SVG elements
