# Railway Reservation System

A full-stack Railway Reservation System built with React, Tailwind CSS, Node.js, Express, MongoDB, and JWT authentication.

## Features

- User signup, login, logout, and protected dashboard
- Train search by source, destination, date, and exact stop-count filters
- Route-aware train details with timings, duration, and seat availability
- Smart seat allocation with `window`, `lower`, and `aisle` preferences
- Segment-based seat booking so seats can be reused across non-overlapping route segments
- Mock payment lifecycle with success, failure, and refund statuses
- PNR generation, ticket records, booking history, waitlist promotion, and cancellations
- Seed scripts for stations, trains, seats, and demo users

## Monorepo Structure

```text
client/   React + Tailwind frontend
server/   Express + MongoDB backend
```

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create environment files:

   - Copy `server/.env.example` to `server/.env`
   - Copy `client/.env.example` to `client/.env`

3. Start MongoDB locally or provide a MongoDB Atlas connection string.

4. Seed the database:

   ```bash
   npm run seed
   ```

5. Run the backend:

   ```bash
   npm run server:dev
   ```

6. Run the frontend in a second terminal:

   ```bash
   npm run client:dev
   ```

## Demo Accounts

- User: `aarav@example.com` / `Password123!`
- User: `priya@example.com` / `Password123!`
- Admin seed (future use): `admin@railway.com` / `Password123!`

## Important Notes

- The frontend expects the backend at `http://localhost:5000`.
- Payments are mocked and do not connect to a real payment gateway.
- Waitlist promotion runs automatically after confirmed ticket cancellation.

## API Highlights

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/trains/search`
- `GET /api/trains/:id`
- `POST /api/bookings/quote`
- `POST /api/bookings`
- `GET /api/bookings/me`
- `GET /api/bookings/:pnr`
- `PATCH /api/bookings/:id/cancel`
- `POST /api/payments/mock-checkout`
- `PATCH /api/payments/:id/mock-complete`
