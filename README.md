# 🌀 Spiral Sounds

Spiral Sounds is a full-stack classic vinyl records store web application. It lets users browse, search, and filter vinyl records by genre, sign up and log in, and manage a persistent shopping cart.

---

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js, SQLite3 (`sqlite` & `sqlite3`), `express-session`, `bcryptjs`
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES Modules)

---

## 🚀 How to Run

### Prerequisites
Make sure you have **Node.js** (v14+ recommended) installed on your system.

### 1. Install Dependencies
Open your terminal in the project root directory and run:
```bash
npm install
```

### 2. Set Up the Database
Create the database tables and seed initial vinyl records data into SQLite:
```bash
# Create database tables (products, users, cart_items)
node createTable.js

# Seed initial product data
node seedTable.js
```

### 3. Start the Server
Run the application using the start script:
```bash
npm start
```
*Or directly via Node:*
```bash
node server.js
```

### 4. View in Browser
Open your browser and navigate to:
👉 **`http://localhost:8000`**

---

## 📁 Project Structure

```text
Fullstack_ExpressApp/
├── controllers/       # Route controllers (auth, cart, me, products)
├── db/                # Database connection helper
├── middleware/        # Express middleware (requireAuth)
├── public/            # Static frontend assets (HTML, CSS, JS, Images)
│   ├── css/           # CSS styles
│   ├── js/            # Client-side JavaScript ES modules
│   └── images/        # Album artwork and UI icons
├── routes/            # Express route modules
├── createTable.js     # Database table initialization script
├── data.js            # Initial seed dataset for vinyl products
├── seedTable.js       # Database seeder script
├── server.js          # Main Express application entry point
├── package.json       # Node.js project manifest & scripts
└── README.md          # Project documentation
```

---

## 🌐 API Endpoints

### 🎵 Products (`/api/products`)
- `GET /api/products`: Retrieve products. Supports query parameters:
  - `?genre=xyz`: Filter products by exact genre.
  - `?search=xyz`: Search title, artist, or genre.
- `GET /api/products/genres`: Retrieve list of all distinct product genres.

### 🔑 Authentication (`/api/auth`)
- `POST /api/auth/register`: Register a new user account.
  - **Body**: `{ "name": "...", "email": "...", "username": "...", "password": "..." }`
- `POST /api/auth/login`: Authenticate and log in user (starts session).
  - **Body**: `{ "username": "...", "password": "..." }`
- `GET /api/auth/logout`: Log out current user (destroys session).
- `GET /api/auth/me`: Check current authentication status and retrieve logged-in user details.

### 🛒 Cart (`/api/cart`) *(Requires Authentication)*
- `GET /api/cart`: Retrieve all items in the user's cart.
- `POST /api/cart/add`: Add a product to the user's cart.
  - **Body**: `{ "productId": 1 }`
- `GET /api/cart/cart-count`: Get the total count of items in the cart.
- `DELETE /api/cart/all`: Clear all items from the cart.
- `DELETE /api/cart/:itemId`: Remove a specific item from the cart by cart item ID.
