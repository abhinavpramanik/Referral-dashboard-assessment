# Go Business Referral Dashboard - Implementation Plan

## Project Overview

Build a secure and responsive Referral Dashboard application for Go Business that allows users to:

- Authenticate using JWT-based login
- Access a protected dashboard
- View referral metrics and earnings
- Search and sort referrals
- Paginate referral records
- View detailed referral information
- Copy referral link and referral code
- Logout securely
- Access responsive UI across devices

---

# Tech Stack

## Frontend

- React 19 + Vite
- React Router DOM
- Axios
- js-cookie
- Tailwind CSS

## Deployment

- Vercel

---

# Phase 1: Project Setup

## Goal

Initialize project and configure dependencies.

### Tasks

```bash
npm create vite@latest referral-dashboard
cd referral-dashboard

npm install react-router-dom axios js-cookie
npm install -D tailwindcss
```

### Folder Structure

```txt
src/
│
├── api/
│   └── referralApi.js
│
├── components/
│   ├── Navbar.jsx
│   ├── ProtectedRoute.jsx
│   ├── OverviewCards.jsx
│   ├── ServiceSummary.jsx
│   ├── ShareReferral.jsx
│   ├── ReferralTable.jsx
│   └── Pagination.jsx
│
├── pages/
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── ReferralDetails.jsx
│   └── NotFound.jsx
│
├── utils/
│   ├── formatDate.js
│   └── formatCurrency.js
│
├── App.jsx
└── main.jsx
```

### Deliverables

- React project initialized
- Tailwind configured
- Project structure ready

---

# Phase 2: Routing Setup

## Goal

Implement all application routes.

### Routes

| Route | Type |
|---------|---------|
| /login | Public |
| / | Protected |
| /referral/:id | Protected |
| /dashboard/referrals | Optional |
| * | Public |

### Tasks

- Configure BrowserRouter inside App.jsx
- Configure Routes
- Create placeholder pages
- Add redirects

### Deliverables

- Navigation working
- 404 route working

---

# Phase 3: Authentication Module

## Goal

Implement login functionality.

### API Endpoint

```http
POST /api/auth/signin
```

### Request

```json
{
  "email": "",
  "password": ""
}
```

### Success Flow

```js
Cookies.set("jwt_token", token)
navigate("/")
```

### Failure Flow

Display:

```txt
Invalid email or password
```

### Login UI Requirements

- Go Business title
- Tagline
- Email field
- Password field
- Sign in button

### Deliverables

- Login screen complete
- JWT stored in cookies
- Error handling implemented

---

# Phase 4: Protected Route

## Goal

Restrict unauthorized access.

### Logic

```js
const token = Cookies.get("jwt_token")
```

### Flow

```txt
Token exists
→ Render Component

Token missing
→ Redirect /login
```

### Deliverables

- ProtectedRoute component completed

---

# Phase 5: API Layer Setup

## Goal

Centralize all API requests.

### Create

```txt
src/api/referralApi.js
```

### Functions

- login()
- getReferrals()
- getReferralById()

### Deliverables

- API service ready

---

# Phase 6: Dashboard Data Fetching

## Goal

Load dashboard information.

### Endpoint

```http
GET /api/referrals
```

### Authorization

```js
Authorization: Bearer jwt_token
```

### States

```js
loading
error
data
```

### Deliverables

- Dashboard data fetched successfully
- Error handling completed

---

# Phase 7: Navbar

## Goal

Create shared navigation component.

### Elements

- Go Business
- Home
- Logout

### Logout Logic

```js
Cookies.remove("jwt_token")
navigate("/login")
```

### Deliverables

- Navbar reusable across pages

---

# Phase 8: Overview Metrics Section

## Goal

Display dashboard metrics.

### Source

```js
data.metrics
```

### Display

```txt
Label
Value
```

### Deliverables

- Dynamic metric cards

---

# Phase 9: Service Summary Section

## Goal

Show service performance summary.

### Fields

- Service
- Your Referrals
- Active Referrals
- Total Ref. Earnings

### Source

```js
data.serviceSummary
```

### Deliverables

- Summary section completed

---

# Phase 10: Referral Sharing Section

## Goal

Allow users to copy referral information.

### Fields

- Your Referral Link
- Your Referral Code

### Buttons

```txt
Copy
Copy
```

### Logic

```js
navigator.clipboard.writeText()
```

### Deliverables

- Copy link functionality
- Copy code functionality

---

# Phase 11: Referrals Table

## Goal

Display all referral records.

### Columns

| Column |
|----------|
| Name |
| Service |
| Date |
| Profit |

### Formatting

#### Date

```txt
YYYY/MM/DD
```

#### Profit

```txt
$1,234
```

### Empty State

```txt
No matching entries
```

### Deliverables

- Fully functional referral table

---

# Phase 12: Search Functionality

## Goal

Search referrals using API.

### Endpoint

```http
GET /api/referrals?search=value
```

### Input

```txt
Name or service…
```

### Flow

- User types
- API request fires
- Table updates

### Deliverables

- Real-time search working

---

# Phase 13: Sorting

## Goal

Sort referrals by date.

### UI

```txt
Sort by date
```

### Options

```txt
Newest first
Oldest first
```

### API

```http
?sort=desc
?sort=asc
```

### Deliverables

- Sorting implemented

---

# Phase 14: Client-Side Pagination

## Goal

Paginate referral data.

### Rules

- 10 rows per page

### Controls

```txt
Previous
Next
1 2 3 4 ...
```

### Footer Format

```txt
Showing 1–10 of 50 entries
```

### Deliverables

- Pagination completed

---

# Phase 15: Referral Details Page

## Goal

Display individual referral information.

### Route

```txt
/referral/:id
```

### API

```http
GET /api/referrals?id=<id>
```

### Fields

- Referral ID
- Partner Name
- Service Name
- Date
- Profit

### Navigation

```txt
Back to dashboard
```

### Deliverables

- Detail page completed

---

# Phase 16: Not Found Page

## Goal

Handle invalid URLs.

### Content

```txt
404
Page Not Found
```

### CTA

```txt
Back to dashboard
```

### Deliverables

- 404 page completed

---

# Phase 17: Utility Functions

## Goal

Reuse formatting logic.

### formatDate.js

```js
2026-05-20
→
2026/05/20
```

### formatCurrency.js

```js
12345
→
$12,345
```

### Deliverables

- Shared utility functions

---

# Phase 18: Responsive Design

## Goal

Support all screen sizes.

### Devices

- Mobile
- Tablet
- Desktop

### Tasks

- Responsive layout
- Responsive table
- Responsive navbar
- Responsive cards

### Deliverables

- Fully responsive application

---

# Phase 19: Testing & QA

## Authentication

- Login success
- Login failure
- Protected route redirects
- Logout

## Dashboard

- Metrics loading
- Summary rendering
- Referral sharing

## Table

- Search
- Sort
- Pagination

## Detail Page

- Valid referral
- Invalid referral

## Routing

- Protected routes
- 404 page

### Deliverables

- No console errors
- All requirements validated

---

# Phase 20: Deployment

## GitHub

- Push source code
- Add README.md

## Vercel

- Deploy production build

### README Sections

- Project Overview
- Features
- Installation
- Environment Setup
- API Information
- Deployment URL

### Final Submission Checklist

- GitHub Repository
- README.md
- Vercel Deployment URL
- Responsive Design
- Authentication
- Protected Routes
- Search
- Sort
- Pagination
- Referral Details
- Not Found Page

---

# Recommended Development Order

1. Project Setup
2. Routing
3. Authentication
4. Protected Routes
5. API Layer
6. Dashboard Fetching
7. Navbar
8. Overview Section
9. Service Summary
10. Referral Sharing
11. Referral Table
12. Search
13. Sort
14. Pagination
15. Referral Details
16. Not Found Page
17. Responsive Design
18. Testing
19. Deployment

---

