# 📱 Online Mobile Shop Management System (MERN Stack)

A full-stack mobile shop e-commerce application built with MongoDB, Express.js, React.js, and Node.js.

## Features

**Customer:** Register/Login, Browse & search mobiles, Filter by brand, Sort by price, Product details, Cart management, Place orders, Order history, Profile management.

**Admin:** Secure login, Dashboard with stats (users, products, orders, revenue), Manage products (CRUD), Manage orders (update status), View all users.

## Tech Stack

- Frontend: React.js, React Router DOM, Bootstrap 5, Axios, React Toastify
- Backend: Node.js, Express.js
- Database: MongoDB Atlas + Mongoose
- Auth: JWT + bcrypt.js

## Folder Structure

```
mobile-shop/
├── client/     # React frontend
└── server/     # Express backend
```

## Setup Instructions

### 1. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file (copy from `.env.example`) and fill in your values:

```
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

Seed sample data (10 mobile products + 1 admin account):

```bash
node seeder.js
```

Start the server:

```bash
npm run dev
```

Backend runs at `http://localhost:5000`

### 2. Frontend Setup

```bash
cd client
npm install
```

Create a `.env` file (copy from `.env.example`):

```
REACT_APP_API_URL=http://localhost:5000/api
```

Start the React app:

```bash
npm start
```

Frontend runs at `http://localhost:3000`

## Demo Admin Login

After running the seeder:

- Email: `admin@mobileshop.com`
- Password: `admin123`

## MongoDB Atlas Setup (Quick Guide)

1. Create a free account at mongodb.com/cloud/atlas
2. Create a new Cluster (free tier M0)
3. Create a Database User (username/password)
4. Whitelist your IP (or 0.0.0.0/0 for development)
5. Click "Connect" → "Connect your application" → copy the connection string
6. Paste it into `server/.env` as `MONGO_URI`, replacing `<username>` and `<password>`

## API Endpoints

| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET | /api/products | Public |
| GET | /api/products/:id | Public |
| POST | /api/products | Admin |
| PUT | /api/products/:id | Admin |
| DELETE | /api/products/:id | Admin |
| GET | /api/cart | Private |
| POST | /api/cart | Private |
| PUT | /api/cart/:id | Private |
| DELETE | /api/cart/:id | Private |
| POST | /api/orders | Private |
| GET | /api/orders | Private (own) / Admin (all) |
| PUT | /api/orders/:id | Admin |
| GET | /api/users | Admin |
| GET | /api/users/stats | Admin |
| PUT | /api/users/profile | Private |

## Notes

- Passwords are hashed with bcrypt.js before storing.
- JWT tokens are used to protect private/admin routes.
- Product images use placeholder URLs (picsum.photos) via the seeder — replace with real image URLs in the admin panel as needed.
