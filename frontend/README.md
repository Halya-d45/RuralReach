# RuralReach — Frontend Application

**Offline-First Intelligent Rural Assistance and Government Services Navigator**

This repository contains the **React + Vite** frontend for RuralReach, combining:
- **RuralReach Offline Core:** Offline-first educational PDFs, local community notices, Telugu/English switching, Service Worker caching, and IndexedDB storage.
- **LifeGuide Scheme Navigator:** Government scheme discovery, category filtering, detailed requirement checklists, eligibility checking (via a separated mock service), and bookmarking for offline viewing.

---

## Tech Stack

- React 19 + Vite 6
- React Router DOM 7
- Axios (centralized API service layer ready for backend integration)
- Lucide React (clean civic icons)
- Custom responsive CSS3 (accessible Green / White / Soft Blue design system)
- IndexedDB (`src/services/offlineStorage.js`) for offline schemes, PDFs, notices, and recents
- Service Worker (`public/sw.js`) + Web App Manifest (`public/manifest.webmanifest`)

---

## Quick Start

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:5173`).

### Production Build (Recommended for Testing Service Worker Offline Mode)

```bash
cd frontend
npm run build
npm run preview
```

---

## Demo Account (Frontend Preview Mode)

Authentication is currently stored **locally in browser `localStorage`** because the backend API is not connected yet. You can either:
1. Click **Register** to create a local demo account, or
2. On **Login**, click **Use Demo Details** (`demo@ruralreach.local` / `rural123`).

---

## Folder Structure

```text
frontend/
├── public/
│   ├── icons/                # PWA icons and favicon
│   ├── images/               # Static images folder
│   ├── resources/            # Downloadable study PDF files
│   ├── manifest.webmanifest  # PWA manifest
│   └── sw.js                 # Service Worker (app shell + resource caching)
├── src/
│   ├── components/
│   │   ├── common/           # SearchBar, LanguageSelector, OfflineIndicator, Modal, ProtectedRoute, etc.
│   │   ├── community/        # AnnouncementCard
│   │   ├── education/        # ResourceCard, ResourceViewerModal
│   │   ├── eligibility/      # EligibilityForm
│   │   ├── layout/           # Navbar, Footer, Sidebar
│   │   └── schemes/          # SchemeCard
│   ├── context/              # LanguageContext, AuthContext, SavedItemsContext
│   ├── data/                 # mockData.js (clearly labelled sample records)
│   ├── hooks/                # useOnlineStatus, useSavedItems
│   ├── pages/                # All 13 application pages
│   ├── services/             # api.js, authService, schemeService, eligibilityService, resourceService, communityService, offlineStorage
│   ├── styles/               # variables.css, global.css, components.css, pages.css
│   ├── translations/         # en.js, te.js (extensible for more Indian languages)
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

---

## Backend Integration Guide (For Member 2)

1. Copy `.env.example` to `.env`:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   VITE_USE_MOCK_DATA=false
   ```
2. Expected backend endpoints isolated inside `src/services/`:
   - **Auth (`authService.js`):** `POST /auth/register`, `POST /auth/login`, `POST /auth/forgot-password`, `PUT /auth/profile`
   - **Schemes (`schemeService.js`):** `GET /schemes?search=&category=`, `GET /schemes/:id`
   - **Eligibility (`eligibilityService.js`):** `POST /eligibility/check`
   - **Education (`resourceService.js`):** `GET /resources?search=&category=&language=`
   - **Community (`communityService.js`):** `GET /community/announcements?search=&category=`

---

## Adding Another Language

1. Duplicate `src/translations/en.js` (for example `src/translations/hi.js`) and translate the strings.
2. Import it and append an entry to `SUPPORTED_LANGUAGES` inside `src/context/LanguageContext.jsx`.

---

## Important Note on Sample Data

All schemes, announcements, and eligibility rules included in this frontend are **clearly labelled sample data** for demonstration purposes. Users are always prompted to verify official terms and deadlines on official government portals such as [india.gov.in](https://www.india.gov.in/) and [myscheme.gov.in](https://www.myscheme.gov.in/).

