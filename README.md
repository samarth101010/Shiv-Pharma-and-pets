# Shiv Pharma & Pet Shop - 100% Market-Ready Full-Stack Platform
### Kedgaon, Ahmednagar (Ahilyanagar), Maharashtra, India

A complete, production-grade e-commerce storefront and veterinary chemist web platform built with a modern mobile-first frontend, a native Node.js REST API backend, secure customer & admin authentication, persistent database storage, and a full-featured Admin Control Center.

---

## 🌟 Accessing the Platform

- **Customer Storefront**: [http://localhost:3000/](http://localhost:3000/)
- **Admin Control Center**: [http://localhost:3000/admin](http://localhost:3000/admin)
- **REST API Endpoint**: [http://localhost:3000/api/products](http://localhost:3000/api/products)

### Default Accounts & Credentials

| Role | Login Identifier | Password | Access Rights |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin@shivpetshop.com` | `admin123` | Complete store management, product CRUD, orders, prescription approvals, analytics |
| **Demo Customer** | `customer@shivpetshop.com` | `user123` | Order history, address book, basket checkout, prescription uploads |

---

## 🚀 Key Features

### 1. Frontend Customer Experience (`index.html`)
- **Brand & Aesthetics**: Supertails-style layout with `#EF6C00` orange and `#1B5E20` veterinary green accents, Poppins/Nunito typography, rounded cards, and soft shadows.
- **Mobile-First Experience**: Desktop mega-menus, mobile hamburger drawer, bottom sticky navigation tab bar, and mobile filter sheet.
- **13 Homepage Sections**:
  1. Auto-sliding 4-slide hero banner with touch swipe
  2. "Who are you shopping for?" pet avatar row
  3. 4-icon trust strip
  4. Shop by Category grid (8 categories)
  5. Bestsellers horizontal scroll shelf
  6. Veterinary Pharmacy banner with Rx chips & prescription modal
  7. Shop by Brand row (Royal Canin, Pedigree, Whiskas, Farmina, etc.)
  8. Shop by Breed row (Golden Retriever, Labrador, Persian Cat, etc.)
  9. Vet consultation banner
  10. Loved by Pet Parents review slider & Google review link
  11. Pet care guides/blog
  12. About story + collapsible FAQ accordion
  13. Complete footer with Google Maps directions & store hours
- **Live Search & Autocomplete**: Real-time dropdown search suggesting matching foods, dewormers, and brands.
- **User Authentication**: Sign In / Register modal with phone/email and live header profile state.
- **Full Checkout & Payment System**:
  - **UPI Instant Pay**: Dynamic QR Code for GPay, PhonePe, Paytm with UPI ID `shivpetshop@oksbi`.
  - **Cash on Delivery (COD)**: Doorstep delivery for Kedgaon and Ahmednagar.
  - **WhatsApp Order**: 1-click fallback order message to WhatsApp.
- **My Orders Modal**: Live order history with real-time status tracking (`Pending` ➔ `Confirmed` ➔ `Out for Delivery` ➔ `Delivered`).
- **Prescription Upload**: Direct file/photo upload with base64 storage on server, generating tracked reference ID `RX-2026-XXX`.
- **Multi-Language**: Toggle between **English**, **मराठी (Marathi)**, and **हिंदी (Hindi)**.

### 2. Admin Control Center (`/admin` / `admin.html`)
- **Overview Dashboard**: Real-time sales metrics, total orders, pending deliveries, pending prescriptions, and active products.
- **Orders Management**: Live list of customer orders with customer phone, Kedgaon delivery address, items, payment method, and 1-click status updater.
- **Product Catalog Management**: Add new products, update prices, MRP, sizes, images, prescription tags, or delete items.
- **Prescription Verification**: Inspect uploaded veterinary prescription files, customer notes, and mark prescriptions as `Approved` or `Rejected`.

### 3. Backend REST API (`server.js` & `db.js`)
- **Zero NPM Dependencies**: Built on pure Node.js standard libraries (`http`, `fs`, `crypto`, `path`, `url`), ensuring 100% portability and zero install failures across any OS.
- **Secure Password Hashing**: PBKDF2 with unique salts.
- **Atomic Persistent Storage**: In-memory database with atomic disk writes to `data/store.json`.
- **Prescription Storage**: File uploads saved to `uploads/prescriptions/`.

---

## 🛠️ API Reference

### Authentication
- `POST /api/auth/register` — Create a new customer account
- `POST /api/auth/login` — Sign in with email/phone and password
- `GET /api/auth/me` — Retrieve active session profile & order history
- `POST /api/auth/logout` — Terminate session token

### Products
- `GET /api/products` — Retrieve products (supports `?category=`, `?petType=`, `?search=`, `?rxOnly=`)
- `GET /api/products/:id` — Retrieve single product details
- `POST /api/products` — Add a new product (Admin only)
- `PUT /api/products/:id` — Update existing product (Admin only)
- `DELETE /api/products/:id` — Remove product (Admin only)

### Orders
- `POST /api/orders` — Place a new customer order
- `GET /api/orders` — List orders (Admin gets all, Customer gets theirs)
- `GET /api/orders/track/:orderNumber` — Public order tracking by order code
- `PATCH /api/orders/:id/status` — Update order delivery status (Admin only)

### Prescriptions
- `POST /api/prescriptions` — Submit vet prescription with image/PDF
- `GET /api/prescriptions` — List prescriptions (Admin only)
- `PATCH /api/prescriptions/:id/status` — Verify and update status (Admin only)

### Admin Analytics
- `GET /api/admin/stats` — Revenue, order counts, product metrics (Admin only)

---

## 📦 Deployment Instructions

### Option 1: Render / Railway / Fly.io (Recommended for 1-Click Cloud Hosting)
1. Push this folder to a GitHub repository.
2. In Render or Railway, create a **New Web Service** pointing to the repository.
3. Build Command: *(leave empty)*
4. Start Command: `node server.js`
5. The application will bind to `process.env.PORT` automatically with free SSL!

### Option 2: VPS / Linux Server (Ubuntu / Debian / CentOS)
```bash
# Clone and enter project directory
cd shiv-pharma-pet-shop

# Start using PM2 (for 24/7 background uptime)
npm install -g pm2
pm2 start server.js --name "shiv-pet-shop"
pm2 save
pm2 startup
```

### Option 3: Shared Hosting / cPanel (Hostinger, GoDaddy, Bluehost)
1. Go to **Setup Node.js App** in cPanel.
2. Set Application root to your folder and Application startup file to `server.js`.
3. Click **Start App**.
