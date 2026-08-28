# AgroConnect

A MERN platform for direct farmer-to-customer crop selling, market intelligence, and prototype feed/silage quality testing.

## Quick start

1. Install Node.js 20+ and MongoDB (local or Atlas).
2. Copy `.env.example` to `server/.env` and set `MONGO_URI` and `JWT_SECRET`.
3. Run `npm install`, `npm run install:all`, then `npm run seed`.
4. Run `npm run dev` and open http://localhost:5173.

Demo accounts after seeding: `farmer@agroconnect.demo` / `Demo@123`, `customer@agroconnect.demo` / `Demo@123`, `admin@agroconnect.demo` / `Demo@123`.

The payment flow is mock-only and does not collect card data. Market and quality results are clearly marked demo/prototype data. MongoDB is required for persistent API data.

## API

Auth: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
Products: `GET /api/products`, `GET /api/products/:id`, protected `POST/PUT/DELETE /api/products`
Orders: protected `POST /api/orders`, `GET /api/orders`, `PATCH /api/orders/:id/status`
Insights: `GET /api/market-prices`, protected `POST /api/quality/analyze`

## Structure

`client` is the Vite React app. `server` contains Express routes, controllers, Mongoose models, auth middleware, and seed data.
