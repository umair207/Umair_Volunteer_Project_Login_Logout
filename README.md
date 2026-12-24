# VolunteerConnect Frontend

Responsive React + Vite frontend prototype based on the supplied VolunteerConnect SoaML Phase 1 document.

## Project structure

```text
src/
├── components/
│   ├── DataTable.jsx
│   ├── Modal.jsx
│   ├── OpportunityCard.jsx
│   ├── Sidebar.jsx
│   ├── StatCard.jsx
│   └── Topbar.jsx
├── data/
│   └── mockData.js
├── pages/
│   ├── DashboardPage.jsx
│   ├── OpportunitiesPage.jsx
│   └── OtherPages.jsx
├── App.jsx
├── main.jsx
└── styles.css
```

## Run locally

1. Install Node.js (18+ recommended).
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL shown by Vite.

## Maintainability

- `components/` contains reusable UI pieces.
- `pages/` contains screen-level layouts.
- `data/` contains demo data separated from UI.
- `App.jsx` manages shared state and connects the pages/components.

## Included screens

Overview, Find Opportunities, My Sign-ups, My Hours, Notifications, Organization, QR Check-in, Reports, and Settings.

## Important

This is a frontend-only academic prototype. Data is held in React state and resets on refresh. Authentication, database, real email, actual QR camera scanning, secure role permissions, and CSV/backend integrations are not connected. Connect Supabase and implement server-side authorization before production use.

## Developed By
Umair - University of Kotli AJK
- Login and Logout Feature Updated