# Alpenglow Skincare Store

**GitHub Repository:** `https://github.com/koustubhkotgire/alpenglow`

## Project Name and Description

**Alpenglow** is a MERN-stack skincare shopping application. Customers can browse skincare products, filter them by concern, view product details, maintain a cart, place Cash-on-Delivery orders, and review order history.

The owner receives a separate admin interface for managing products, customers, orders, payment status, and delivery status.

## Features and Functionality

### Customer Features

- Register and sign in using email or mobile number.
- Separate customer and owner login areas.
- Remember-me and session-based authentication.
- Browse products by:
  - Acne
  - Pigmentation
  - Cleanser
  - Sunscreen
- Search products and sort by price or newest additions.
- View product descriptions, ingredients, size, stock, and image.
- Add products to a persistent cart.
- Update or remove cart quantities.
- Enter delivery information and place orders.
- Pay using **Cash on Delivery only**.
- View personal order history and order/payment status.

### Owner Features

- Secure owner login restricted to accounts with the `admin` role.
- View store products, orders, and registered customers.
- Add new products.
- Edit existing product names, brands, categories, prices, stock, sizes, images, ingredients, and descriptions.
- Delete products.
- View customer and delivery details.
- Update order status:
  - Placed
  - Shipped
  - Delivered
  - Cancelled
- Update COD payment status:
  - Pending
  - Paid
- Changes made in the owner dashboard are reflected on the customer-facing catalogue.

## Technologies Used

- React 18
- Vite
- React Router
- JavaScript
- HTML and CSS
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT authentication
- bcryptjs password hashing
- CORS
- Unsplash and custom SVG artwork
- Visual Studio Code
- Git and GitHub
- GitHub Copilot / Code0

## Application Architecture

```text
Customer / Owner Browser
          |
          | HTTP and JSON
          |
Vite React Client
  http://localhost:5173
          |
          | /api proxy
          |
Express REST API
  http://localhost:5000
          |
          | Mongoose
          |
MongoDB
  users
  products
  orders
```

### Main Collections

- **users** – customer and owner details, hashed passwords, and roles.
- **products** – catalogue information, stock, prices, images, and categories.
- **orders** – order items, delivery address, user reference, COD payment status, and delivery status.

### Folder Structure

```text
alpenglow/
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── api.js
│       └── App.jsx
└── server/
    ├── config/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── utils/
    ├── seed.js
    └── server.js
```

## Setup and Installation

### Requirements

- Node.js 18 or newer
- MongoDB locally or a MongoDB Atlas connection
- Git
- A modern browser

### 1. Clone the Repository

```bash
git clone https://github.com/koustubhkotgire/alpenglow.git
cd alpenglow
```

### 2. Configure and Run the Server

```bash
cd server
npm install
```

Create .env:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/alpenglow
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_URL=http://localhost:5173
OWNER_FIRST_NAME=Store
OWNER_LAST_NAME=Owner
OWNER_MOBILE=9000000000
OWNER_EMAIL=owner@alpenglow.test
OWNER_PASSWORD=replace-with-a-strong-password
```

Seed the owner account and database:

```bash
npm run seed:owner
npm run seed
npm run seed:product-images
```

Start the API:

```bash
npm run dev
```

API address:

```text
http://localhost:5000
```

### 3. Configure and Run the Client

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

## Running the Application

1. Open `http://localhost:5173`.
2. Browse products on the shop page.
3. Register or sign in as a customer.
4. Add products to the cart.
5. Enter delivery details and place a COD order.
6. Open the customer orders page to track the order.
7. Open `http://localhost:5173/owner-login` for owner access.
8. Use the owner dashboard to manage products and orders.

Example seeded owner account:

```text
Email: admin@alpenglow.test
Password: admin123
```

Change this account and password before deploying publicly.

## Screenshots or Demonstration

Add these screenshots to a `screenshots` directory and reference them in this README:

- Customer registration page
- Customer login page
- Separate owner login page
- Shop page with category filters
- Product details page
- Shopping cart and COD option
- Customer order history
- Owner dashboard overview
- Owner product management form
- Owner customer and order management page

Example:
Login Page 
<img width="1919" height="949" alt="1" src="https://github.com/user-attachments/assets/790c26c2-3074-4df3-a284-8639667061b7" />

<img width="1919" height="948" alt="2" src="https://github.com/user-attachments/assets/9b1026fa-5878-4a7d-9f4a-62cb417fe086" />

<img width="1919" height="946" alt="3" src="https://github.com/user-attachments/assets/6aadf2a5-08a4-4967-9eb3-18e5d1514594" />

User Login

<img width="1893" height="947" alt="1 png" src="https://github.com/user-attachments/assets/90f4b112-0e86-42d1-b100-4b4ade8f65f0" />

<img width="1896" height="950" alt="2" src="https://github.com/user-attachments/assets/fcff9581-c6ee-489b-bcb7-15b46d9ddbd3" />

<img width="1919" height="943" alt="Cart" src="https://github.com/user-attachments/assets/3ddb61f3-90d6-4b43-9752-018ba77c77eb" />

<img width="1911" height="936" alt="orders" src="https://github.com/user-attachments/assets/24f2e9d1-e7e4-40e4-9a29-b1f252a7ec71" />

Owner Login

<img width="1919" height="946" alt="Orders" src="https://github.com/user-attachments/assets/c562246e-99b0-47f0-8ab6-ea0f821aea9e" />

<img width="1919" height="947" alt="Owner Dashboard-1" src="https://github.com/user-attachments/assets/b9d884f8-1b43-412b-9db5-53fc5d4c6bcb" />

<img width="1919" height="947" alt="Owner Dashboard-2" src="https://github.com/user-attachments/assets/1669905f-d9c1-4f71-b1fc-80503885e183" />

<img width="1904" height="948" alt="Owner Dashboard-3" src="https://github.com/user-attachments/assets/1ce8f474-307f-4a8c-824b-db1cb6af8cb7" />


```markdown
### Shop Page

![Alpenglow shop page](screenshots/shop-page.png)

### Owner Dashboard

![Alpenglow owner dashboard](screenshots/owner-dashboard.png)
```

You can also create a short video demonstration and add a link:

```markdown
## Demonstration

[Watch the Alpenglow demonstration](https://your-demo-video-link)
```

## AI Development Experience

GitHub Copilot/Code0 was used as an AI programming assistant while developing and debugging Alpenglow. It helped analyze the existing MERN structure, identify suitable files, generate implementation plans, modify React and Express code, and verify updates.

The final functionality was reviewed and tested by checking diagnostics and running the Vite production build. AI-generated code was not treated as final until its integration and syntax were verified.

### Specific Code0 Tasks

1. **Cash-on-Delivery checkout**
   - Added the COD payment option.
   - Added payment method and payment status fields to MongoDB orders.
   - Updated the cart and order history interfaces.

2. **Owner dashboard and role security**
   - Created an admin-only dashboard route.
   - Added owner login handling.
   - Added protected APIs for users, orders, product management, and order updates.

3. **Owner/customer session separation**
   - Identified that customer and owner sessions shared one token key.
   - Added separate customer and owner token storage.
   - Updated logout handling so signing out one account does not sign out the other.

4. **Unique and aesthetic product images**
   - Added a product-image mapping system.
   - Assigned a distinct skincare image to every seeded product.
   - Added automatic image assignment for owner-created products.
   - Created a custom local skincare still-life SVG for the login and shop backgrounds.

5. **Full-page visual design and validation**
   - Added fixed, full-screen shop and owner-background imagery.
   - Added translucent cards and responsive styling for readability.
   - Added React and server syntax diagnostics.
   - Ran the Vite production build and MongoDB image verification.

## API Summary

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Customer |
| POST | `/api/auth/owner-login` | Owner |
| GET | `/api/auth/me` | Authenticated |
| GET | `/api/products` | Public |
| GET | `/api/products/categories` | Public |
| GET | `/api/products/:id` | Public |
| POST/PUT/DELETE | `/api/products` | Owner |
| POST | `/api/orders` | Customer |
| GET | `/api/orders/mine` | Customer |
| GET | `/api/admin/users` | Owner |
| GET | `/api/admin/orders` | Owner |
| PATCH | `/api/admin/orders/:id` | Owner |

## Deployment Notes

Before deployment:

- Replace the JWT secret.
- Replace the seeded owner password.
- Restrict MongoDB network access.
- Add MongoDB Atlas or a hosted database URL.
- Configure production CORS origins.
- Add image hosting or upload storage for owner-added products.
- Run the client production build and serve it with an appropriate hosting provider.
