# Alpenglow Skin

A MERN-stack skincare store. Shoppers browse products by concern (**Acne, Pigmentation, Cleanser, Sunscreen**), register / sign in, add items to a cart and place orders. Everything (users, products, orders) is stored in MongoDB.

## Problem it solves
Choosing skincare is confusing. Alpenglow organises products by the skin concern they treat, so a shopper can go straight from "I have acne" to relevant products and check out.

## Features
- Register with first name, last name, mobile number, email and password; all stored in MongoDB (email and mobile must be unique)
- Sign in with email **or** mobile number: the account is looked up in MongoDB and the password is checked against the bcrypt hash; JWT session, "Remember me" switches between persistent and session login
- Product catalogue with category filter (with live counts), text search and price/newest sorting
- Product detail page with ingredients and stock
- Cart (saved in the browser), delivery form, order placement for signed-in users
- Order history per user
- Owner dashboard for managing products, viewing customers and orders, and updating order/payment status
- Cash-on-delivery checkout (no online payment gateway)
- Server-side validation, central error handling, atomic stock updates, prices always re-read from MongoDB at checkout

## Tech stack
MongoDB + Mongoose, Express.js, React 18 (Vite, React Router), Node.js, JWT, bcryptjs

## Architecture
```
client (React, :5173)  --/api proxy-->  server (Express, :5000)  -->  MongoDB
  pages/ components/ context/            routes/ models/ middleware/
```
| Collection | Purpose |
|---|---|
| users | firstName, lastName, mobile (unique), email (unique), hashed password, role |
| products | name, category (enum), price, stock, ingredients |
| orders | user ref, item snapshot (name, price, qty), address, total, status |

### API
| Method | Endpoint | Auth |
|---|---|---|
| POST | /api/auth/register, /api/auth/login | public |
| GET | /api/auth/me | user |
| POST | /api/auth/owner-login | owner/admin |
| GET | /api/products (?category, ?search, ?sort) | public |
| GET | /api/products/categories, /api/products/:id | public |
| POST / PUT / DELETE | /api/products, /api/products/:id | admin |
| POST | /api/orders | user |
| GET | /api/orders/mine | user |
| GET | /api/admin/users, /api/admin/orders | owner/admin |
| PATCH | /api/admin/orders/:id | owner/admin |

## Setup
Requirements: Node 18+, and MongoDB running locally **or** a free MongoDB Atlas connection string.

```bash
# 1. API
cd server
npm install
cp .env.example .env      # then edit MONGO_URI and JWT_SECRET
npm run seed:owner         # creates/updates owner in MongoDB without resetting products
npm run seed:product-images # fills missing product images without resetting the catalogue
npm run seed              # loads 12 products + admin user (admin@alpenglow.test / admin123)
npm run dev               # http://localhost:5000

# 2. Client (new terminal)
cd client
npm install
npm run dev               # http://localhost:5173
```

## Manual test checklist
- [ ] Register with first name, last name, mobile and email, then sign out and sign in again with email, then with mobile
- [ ] Register with a mobile number that already exists → "mobile number is already registered"
- [ ] Register with the same email → "already registered" error
- [ ] Wrong password → "Incorrect email or password"
- [ ] Filter by each category; search "serum"; sort by price
- [ ] Add to cart, change quantity, remove, refresh page (cart persists)
- [ ] Check out while signed out → redirected to login, then back to cart
- [ ] Place an order, see it under Orders, confirm stock dropped in MongoDB
- [ ] Order more than the stock → clear error
- [ ] Call POST /api/products as a normal user → 403

## Owner access
Set `OWNER_FIRST_NAME`, `OWNER_LAST_NAME`, `OWNER_MOBILE`, `OWNER_EMAIL` and `OWNER_PASSWORD` in `server/.env`, then run `npm run seed:owner` from the server directory. The script creates or updates the matching MongoDB user with the admin role and hashed password, without deleting products. Sign in at `/owner-login` (also available at `/login-ownerlogin`) and open the owner dashboard at `/owner`.

## Known limitations
- "Forgot password" is a UI placeholder; there is no social sign-in
- Mobile validation assumes 10-digit Indian numbers (optional +91)
- If you ran the earlier version, drop the old `users` collection in MongoDB (it used a single `name` field)
- No payment gateway; orders are placed as "cash on delivery"
- No automated tests yet

## Screenshots
_Add screenshots of login, shop and cart here._

## AI development experience (Code0)
_Fill this in honestly from your own use of the Code0 extension. Suggested format for each of 3–5 tasks:_

| Task | How Code0 helped | What I verified myself | Outcome |
|---|---|---|---|
| e.g. Order checkout API | ... | ... | ... |
