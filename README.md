# 🌀 Spiral Sounds

Spiral Sounds is a classic vinyl records store web app. It lets you browse, search, and filter vinyl records by genre.

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js, SQLite3
- **Frontend**: HTML5, CSS3, Vanilla JavaScript

## 🚀 Getting Started

1. **Install dependencies**: `npm install`
2. **Setup the Database**:
   - Create tables: `node createTable.js`
   - Seed data: `node seedTable.js`
3. **Run the App**: `npm start`
4. **View**: Open `http://localhost:8000`

## 🗄️ Database

- `node logTable.js` prints out what's currently in the database.

## 🌐 API

### Products
- `GET /api/products`: Get products (optionally filter by `?genre=xyz` or search by `?search=xyz`)
- `GET /api/products/genres`: Get a list of all available genres.

### Authentication
- `POST /api/auth/register`: Register a new user
- `POST /api/auth/login`: Login user
- `GET /api/auth/logout`: Logout user
- `GET /api/auth/me`: Get current authenticated user details

### Cart (Requires Auth)
- `GET /api/cart`: Get all items in the cart
- `POST /api/cart/add`: Add an item to the cart
- `GET /api/cart/cart-count`: Get the number of items in the cart
- `DELETE /api/cart/all`: Delete all items from the cart
- `DELETE /api/cart/:itemId`: Delete a specific item from the cart
