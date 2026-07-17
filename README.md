# DineEase — Luxury Restaurant Reservation, Pre-Order & Digital Menu Book

A full-stack MERN (MongoDB, Express, React, Node) application featuring a Michelin-star
inspired **digital recipe book menu** with realistic page-flip animations, smart table
reservation (movie-seat style), pre-ordering, QR check-in, kitchen/waiter/admin dashboards,
loyalty points, coupons, reviews and analytics.

---

## 📁 Project Structure

```
dineease/
├── backend/          # Node.js + Express + MongoDB API
│   ├── config/       # DB connection
│   ├── controllers/  # Business logic
│   ├── middleware/   # Auth & role guards
│   ├── models/       # Mongoose schemas
│   ├── routes/       # Express routers
│   ├── seed/         # Sample data seeder
│   ├── server.js     # Entry point (Express + Socket.IO)
│   └── .env          # Environment variables
│
├── frontend/         # React 18 + Vite app
│   └── src/
│       ├── components/   # Navbar, DigitalMenuBook, ProtectedRoute
│       ├── context/       # Auth & Cart context
│       ├── pages/          # Home, Menu, Reserve, Cart, Dashboard, Admin, Kitchen, Waiter...
│       └── styles/         # Luxury dark/gold theme
│
└── docker-compose.yml  # MongoDB container (optional)
```

---

## 🚀 Getting Started

### 1. Start MongoDB

Option A — Docker (recommended):
```bash
docker-compose up -d
```

Option B — Local MongoDB installation: just ensure `mongod` is running on `localhost:27017`.

Option C — MongoDB Atlas: update `MONGO_URI` in `backend/.env` with your connection string.

### 2. Backend Setup

```bash
cd backend
npm install
npm run seed     # populates menu items, tables, coupons & demo users
npm run dev      # starts server on http://localhost:5000
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev      # starts Vite dev server on http://localhost:5173
```

The frontend proxies `/api` requests to `http://localhost:5000` (configured in `vite.config.js`).

---

## 🔑 Demo Accounts (created by seed script)

| Role    | Email                  | Password   |
|---------|------------------------|------------|
| Admin   | admin@dineease.com     | admin123 |
| Kitchen | kitchen@dineease.com   | kitchen123 |
| Waiter  | waiter@dineease.com    | waiter123  |

Regular customers can register via the **Sign Up** page.

---

## ✨ Key Features

### Digital Recipe Book Menu (`/menu`)
- Realistic hardcover book with smooth page-flip animation (powered by `react-pageflip`)
- Left sidebar chapter navigation: Veg, Non-Veg, Main Course, Desserts, Beverages, Combos,
  Chef's Special, Seasonal Specials
- Each page shows: large image, dish name, specialty story, ingredients, prep time,
  origin, spice level, calories, chef badge, dietary tags, price, Add to Cart & Pre-Order
- Bookmark favourite pages, recently viewed dishes, AI-driven recommendations
- In-book search, keyboard arrow navigation, swipe gestures, progress tracker
- "Explore More Dishes" completion page with Next Category / Back to Categories

### Immersive Architectural Reservation (`/reserve`)
- A top-down architectural blueprint of the entire restaurant rendered as SVG: Main
  Entrance, Reception Desk, Waiting Lounge, Main Dining, VIP Lounge, Family Area, Couple
  Area, Outdoor Garden, Rooftop Dining, Private Rooms, Party Hall, Kitchen, and a Service
  Corridor with Washrooms/Elevator/Staircase/Emergency Exit/Parking markers
- Each dining zone shows a live `available/total` badge and is clickable
- Clicking a zone performs a "zoom-in" transition into a detailed room view showing every
  table's real position, capacity and live status (Available/Occupied/Reserved/Selected/
  Maintenance)
- Selecting a table reveals a detail panel (capacity, view type, table type, minimum
  spend, distance from entrance/kitchen, amenities) plus an image gallery (360°/Window/
  Garden/Ambient views)
- Date, time, guest count, food scheduling preference, special requests
- Generates a unique Reservation ID + QR code; the reservation starts as **Pending** and
  only becomes **Confirmed** once the linked pre-order is paid for in the cart

### Pre-Ordering & Cart (`/cart`)
- Add dishes with quantity & special instructions directly from the book
- Coupon code validation (WELCOME20, FLAT100 seeded)
- Simulated payment methods (UPI, Cards, Net Banking, Wallets)

### Customer Dashboard (`/dashboard`)
- Upcoming reservations with QR codes
- Live order tracking (Placed → Preparing → Ready → Served → Completed)
- Loyalty points, bookmarks, available coupons, post-visit reviews

### Staff Dashboards
- **Kitchen** (`/kitchen`): incoming orders, per-item status updates
- **Waiter** (`/waiter`): QR check-ins, table status management, "Ready to Serve" queue
- **Admin** (`/admin`): overview metrics, full menu CRUD, reservation approval/rejection,
  coupon management, revenue & top-dish analytics

### Real-Time Updates
Socket.IO broadcasts table status changes, new reservations, new orders and order/item
status updates to connected kitchen/waiter/admin clients.

---

## 🛠 Tech Stack

- **Frontend**: React 18, React Router, Vite, react-pageflip, lucide-react, axios, Socket.IO client
- **Backend**: Node.js, Express, MongoDB + Mongoose, JWT auth, bcryptjs, QRCode, Socket.IO
- **Database**: MongoDB

---

## 📡 API Overview

All endpoints are prefixed with `/api`.

| Resource      | Examples |
|----------------|----------|
| `/auth`        | register, login, profile |
| `/menu`        | list, categories, recommendations, bookmarks, recently-viewed (CRUD for admin) |
| `/tables`      | list, availability (CRUD for admin/waiter) |
| `/reservations`| create, my, all (admin), update, checkin |
| `/orders`      | create, my, all (kitchen/waiter/admin), item status updates |
| `/payments`    | process, my, refund |
| `/reviews`     | create, all, my |
| `/coupons`     | validate, CRUD (admin) |
| `/analytics`   | overview, revenue, top-dishes, peak-hours, table-utilization, wait-time |

---

## 📝 Notes

- The seed script populates **167 menu items** across Veg, Non-Veg, Main Course, Desserts,
  Beverages, Combos, Chef's Special and Seasonal Specials, plus **45 tables** across 8
  luxury dining zones (including a Party Hall) laid out in the architectural floor plan.
- Menu images are sourced from Unsplash (publicly hosted URLs) — replace with your own assets for production.
- The seed script is idempotent for users (won't duplicate admin/kitchen/waiter) but
  resets menu items, tables and coupons on every run.
- Update `JWT_SECRET` in `backend/.env` before deploying to production.
