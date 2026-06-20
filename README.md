# Go Business Referral Dashboard

A secure, high-performance, and responsive single-page web application (SPA) built for Go Business. It allows users to authenticate securely, view referral metrics, search and sort referrals, and share referral details.

---

## 🚀 Live Demo & Deployment

*   **Vercel Live URL:** [referral-dashboard-assessment-phi.vercel.app](https://referral-dashboard-assessment-phi.vercel.app/)
*   **GitHub Repository:** [abhinavpramanik/Referral-dashboard-assessment](https://github.com/abhinavpramanik/Referral-dashboard-assessment)

---

## ✨ Features

*   **Secure Authentication (JWT):** Secure login and logout flows using cookies (`js-cookie`). Unauthenticated users are redirected from protected routes, and already authenticated users are redirected away from the login page.
*   **Dynamic Metrics Dashboard:** Real-time visual metrics (Total Referrals, Active Referrals, Total Earnings, Conversion Rate) and service-based performance summaries aggregated dynamically.
*   **Comprehensive Referral Table:** High-fidelity data table containing customer names, services, profits, and referral dates.
    *   **Search:** Debounced, real-time search queries filtering customer names or services.
    *   **Sorting:** Toggle between *Newest first* and *Oldest first* sorting by dates.
    *   **Pagination:** Responsive paging showing up to 10 entries per page with forward/back navigation controls and entry indicators.
*   **Interactive Copy & Share:** Clipboard integration allowing users to copy referral links and referral codes instantly with visual success feedback notifications.
*   **Referral Details View:** Deep-linking and routing support (`/referral/:id`) to display dedicated referral details cards.
*   **Transparent Mock API Fallback:** Built-in client-side mock backend module. If `VITE_API_BASE_URL` is empty, set to the default placeholder (`stagingmentorpal.asendia.tech`), or if mock mode is forced, the app runs entirely offline with local mock data.
*   **Mobile-First Responsive Layout:** Gorgeous styling using modern typography, harmonized HSL-based Tailwind CSS colors, smooth CSS hover transitions, and mobile-friendly layouts (collapsible navbar, scrollable table viewports, etc.).

---

## 🛠️ Technology Stack

*   **Frontend Core:** React 19 (Hooks, Context, JSX/TSX) + Vite
*   **Language:** TypeScript (Type-safe interfaces, module constraints)
*   **Styling:** Tailwind CSS (Modern utility styling and layout systems)
*   **Routing:** React Router DOM (Declarative routing, protected routes, direct navigation handlers)
*   **API Client:** Axios (Custom client instances, request/response header token interceptors)
*   **Authentication Helper:** js-cookie (Standard security storage parameters)

---

## ⚙️ Configuration & Environment

Create a `.env` file in the root directory to configure the environment:

```env
# URL of the remote API backend server (if available)
VITE_API_BASE_URL=https://stagingmentorpal.asendia.tech

# Set to true to force client-side mock mode regardless of the base URL
VITE_MOCK_API=true
```

> **Note:** If `VITE_API_BASE_URL` points to the unresolvable dummy placeholder domain (`stagingmentorpal.asendia.tech`), the client-side mock API will automatically take over so that the application works out of the box.

### 🔑 Local Credentials (Mock Mode)

When running in mock mode, use the following credentials to authenticate:
*   **Email:** `admin@example.com`
*   **Password:** `admin123`

---

## 📦 Getting Started

### 1. Installation

Clone the repository and install all dependencies:

```bash
git clone <repository-url>
cd referral-dashboard
npm install
```

### 2. Run Locally (Development)

Start the local development server:

```bash
npm run dev
```

The application will run locally at: [http://localhost:5173](http://localhost:5173)

### 3. Production Build

Compile and optimize the source files for production:

```bash
npm run build
```

This builds the output bundles inside the `dist/` directory, ready to be hosted on Vercel or Netlify.

### 4. Local Preview

Preview the compiled production build locally:

```bash
npm run preview
```

---

## 📁 Project Structure

```txt
src/
├── api/
│   └── referralApi.ts         # Axios client setup, request interceptors, and local mock database
├── components/
│   ├── Navbar.tsx             # Responsive global navigation header with logout button
│   ├── OverviewCards.tsx      # Metrics overview panels (Total, Active, Earnings, Rate)
│   ├── Pagination.tsx         # Referral table pagination buttons and footers
│   ├── ProtectedRoute.tsx     # JWT route authorization wrapper
│   ├── ReferralTable.tsx      # Main referral list table
│   ├── ServiceSummary.tsx     # Services performance summary listing
│   └── ShareReferral.tsx      # Share referral links & code copy utility
├── pages/
│   ├── Dashboard.tsx          # Main dashboard aggregator (fetches and displays states)
│   ├── Login.tsx              # Clean login portal with custom validation
│   ├── NotFound.tsx           # 404 page with redirect handlers
│   └── ReferralDetails.tsx    # Details card for a specific referral ID
├── types/
│   └── referral.ts            # TypeScript interfaces for metric cards and referral shapes
├── utils/
│   ├── formatCurrency.ts      # Helper to format numbers as local currency ($X,XXX)
│   └── formatDate.ts          # Helper to convert dates to custom display strings (YYYY/MM/DD)
├── App.tsx                    # Route definitions and layouts
└── main.tsx                   # Mounting index and DOM tree initializers
```
