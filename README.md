# LogiTrack — Real-Time Delivery Dashboard

A modern logistics management dashboard where dispatchers can create, assign, and track shipments in real time. Built with **Next.js 16**, **Tailwind CSS v4**, and **Firebase**.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?logo=tailwindcss)
![Firebase](https://img.shields.io/badge/Firebase-Firestore_+_Auth-ffca28?logo=firebase)

## Features

- **Live Shipments Dashboard** — Real-time updates via Firestore `onSnapshot` listeners
- **Create & Track Shipments** — Modal form with validation for creating new shipments
- **Status Management** — Inline dropdown to change shipment status (Pending → In Transit → Delivered / Delayed)
- **Search & Filter** — Client-side filtering by status + search by Tracking ID
- **Activity Log** — Chronological feed of all shipment actions
- **Authentication** — Firebase Email/Password login with protected routes
- **Responsive Design** — Mobile-first layout with collapsible sidebar
- **Dark Mode** — Premium dark theme with glassmorphism effects

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16.2.9 | React framework (App Router) |
| React | 19.2.4 | UI library |
| Tailwind CSS | v4 | Utility-first CSS |
| Firebase | 11.x | Firestore (database), Auth |

## Architecture

```
src/
├── app/                          # Next.js App Router pages
│   ├── layout.js                 # Root layout (Server Component)
│   ├── page.js                   # Root redirect → /dashboard
│   ├── globals.css               # Tailwind v4 theme + design tokens
│   ├── login/page.js             # Authentication page
│   └── dashboard/
│       ├── layout.js             # Dashboard shell (Client Component)
│       ├── page.js               # Main shipments dashboard
│       └── activity/page.js      # Full activity log
├── components/
│   ├── dashboard/                # Dashboard-specific components
│   │   ├── StatsCards.js         # Status count cards
│   │   ├── ShipmentFilters.js    # Search + status filter pills
│   │   ├── ShipmentTable.js      # Data table with inline actions
│   │   ├── StatusDropdown.js     # Status change dropdown
│   │   ├── CreateShipmentModal.js# New shipment form modal
│   │   └── ActivityFeed.js       # Real-time activity list
│   ├── ui/                       # Reusable UI primitives
│   │   ├── Toast.js              # Toast notification system
│   │   ├── Skeleton.js           # Loading skeletons
│   │   ├── Modal.js              # Accessible modal
│   │   ├── Badge.js              # Status badge
│   │   └── EmptyState.js         # Empty state illustration
│   └── ProtectedRoute.js        # Auth guard wrapper
├── contexts/
│   └── AuthContext.js            # Firebase auth context provider
└── lib/
    ├── firebase.js               # Firebase initialization
    ├── shipments.js              # Shipment CRUD + real-time listeners
    └── activityLog.js            # Activity log operations
```

### Design Decisions

- **Server vs Client Components**: The root layout is a Server Component, while the dashboard layout and all interactive components use `'use client'`. This keeps Firebase SDK code out of the server bundle.
- **Real-time listeners**: All Firestore subscriptions return unsubscribe functions, cleaned up in `useEffect` return callbacks to prevent memory leaks.
- **Tailwind CSS v4**: Uses the new CSS-first `@theme` configuration instead of `tailwind.config.js`.
- **Dark mode default**: Logistics dashboards are typically used in dispatch centers — dark mode reduces eye strain during long shifts.

## Setup

### Prerequisites

- Node.js 18+ and npm
- A Firebase project with **Firestore** and **Authentication** enabled

### 1. Clone the Repository

```bash
git clone https://github.com/ganeshsudruk/LogiTrack.git
cd LogiTrack
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Firebase

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Create a new project (or use an existing one)
3. Enable **Firestore Database**
   - Choose production or test mode.
   - Go to the **Rules** tab and paste the contents of [firestore.rules](file:///c:/MY%20PROJECTS/logitrack/firestore.rules), then click **Publish**.
4. Enable **Authentication** → Sign-in method → **Email/Password**
5. Go to Project Settings → General → Your apps → Add a **Web app**
6. Copy the Firebase configuration values


### 4. Configure Environment Variables

Create a `.env.local` file in the project root:

```bash
cp .env.local.example .env.local
```

Fill in your Firebase configuration:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll be redirected to the login page.

### 6. Create a Dispatcher Account

1. On the login page, click **"Sign Up"**
2. Enter your name, email, and password
3. You'll be redirected to the dashboard

## Firestore Data Structure

### `shipments` collection

| Field | Type | Description |
|---|---|---|
| `trackingId` | string | Unique ID (e.g., "LT-1001") |
| `senderName` | string | Name of the sender |
| `receiverAddress` | string | Delivery address |
| `weightKg` | number | Package weight in kg |
| `estimatedDelivery` | Timestamp | Expected delivery date |
| `status` | string | "Pending" \| "In Transit" \| "Delivered" \| "Delayed" |
| `createdAt` | Timestamp | Creation timestamp |
| `updatedAt` | Timestamp | Last update timestamp |
| `createdBy` | string | Dispatcher email |

### `activityLog` collection

| Field | Type | Description |
|---|---|---|
| `message` | string | Human-readable action description |
| `dispatcherEmail` | string | Acting dispatcher's email |
| `shipmentId` | string | Related tracking ID |
| `action` | string | "created" \| "status_changed" |
| `timestamp` | Timestamp | When the action occurred |

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import the repository on [Vercel](https://vercel.com)
3. Add all `NEXT_PUBLIC_FIREBASE_*` environment variables in Vercel's project settings
4. Deploy

```bash
npm run build
```

## License

This project was built as a technical assessment.
