# 🌀 Spiral Sounds

Spiral Sounds is a modern, responsive full-stack web application designed for a classic vinyl records store. It features a catalog page where users can browse, search, and filter vinyl records by genre, built with an Express.js backend and a SQLite database.

---

## 📋 Table of Contents

1. [Features](#-features)
2. [Tech Stack](#-tech-stack)
3. [Project Structure](#-project-structure)
4. [Database Architecture & Schema](#-database-architecture--schema)
5. [API Documentation](#-api-documentation)
6. [Getting Started & Installation](#-getting-started--installation)
7. [Database Commands](#-database-commands)
8. [Frontend Features](#-frontend-features)

---

## ✨ Features

- **Dynamic Product Catalog**: Browse a variety of classic vinyl records with attributes like artist, year, price, and stock levels.
- **Instant Search**: Search through records instantly by title, artist, or genre.
- **Genre Filtering**: View records matching specific genres with dropdown filtering populated dynamically from the database.
- **Responsive Web Design**: Clean, modern dark-themed frontend with glassmorphism touches and a mobile-friendly slide-out drawer menu.
- **SQLite Database Integration**: Powered by a robust local database containing pre-seeded catalog data.

---

## 🛠️ Tech Stack

### Backend
- **Node.js**: JavaScript runtime environment.
- **Express.js**: Fast, minimalist web framework for the routing and static file serving.
- **SQLite / SQLite3**: Lightweight, file-based SQL database engine (`sqlite` / `sqlite3` packages).

### Frontend
- **Vanilla HTML5 & CSS3**: Custom modern styling using Google Fonts (`Poppins` and `Plaster`) without heavy frontend dependencies.
- **Vanilla JavaScript**: Pure JS for DOM manipulation, search/filter logic, and asynchronous API calls.

---

## 📂 Project Structure

```text
Fullstack_ExpressApp/
│
├── controllers/
│   └── productsControllers.js  # Request handlers for products and genres
│
├── db/
│   └── db.js                   # Database connection helper utility
│
├── public/                     # Static assets served by Express
│   ├── images/                 # Vinyl album covers and logo images
│   ├── index.css               # Main stylesheet (styling and animations)
│   ├── index.html              # Main application page structure
│   └── index.js                # Frontend client logic and event handlers
│
├── routes/
│   └── products.js             # API endpoint routes for products
│
├── createTable.js              # Script to initialize database schema
├── data.js                     # Seed data array containing initial records
├── database.db                 # SQLite database file (generated automatically)
├── logTable.js                 # Command-line utility to print database contents
├── package.json                # Project configuration and dependencies
├── seedTable.js                # Script to seed database from data.js
└── server.js                   # Application entry point
```

---

## 🗄️ Database Architecture & Schema

The application uses an SQLite database (`database.db`) containing a `products` table.

### `products` Table Schema

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PRIMARY KEY AUTOINCREMENT` | Unique product identifier |
| `title` | `TEXT` | `NOT NULL` | Album title |
| `artist` | `TEXT` | `NOT NULL` | Band or solo artist |
| `price` | `REAL` | `NOT NULL` | Unit price in USD |
| `image` | `TEXT` | `NOT NULL` | Image filename (stored in `public/images/`) |
| `year` | `INTEGER` | - | Release year |
| `genre` | `TEXT` | - | Album genre (e.g. rock, indie, ambient) |
| `stock` | `INTEGER` | - | Available stock count |

---

## 🌐 API Documentation

All API endpoints are prefixed with `/api/products`.

### 1. Get Products
Returns a list of products. Supports filtering by genre or fuzzy search.

- **URL**: `/api/products`
- **Method**: `GET`
- **Query Parameters**:
  - `genre` (optional): Filter products exactly matching the genre string.
  - `search` (optional): Fuzzy search matching titles, artists, or genres.
- **Success Response** (200 OK):
  ```json
  [
    {
      "id": 1,
      "title": "Selling Dogma",
      "artist": "The Clouds",
      "price": 44.99,
      "image": "vinyl1.png",
      "year": 2003,
      "genre": "rock",
      "stock": 12
    }
  ]
  ```

### 2. Get Genres
Returns a list of all distinct genres available in the database. Used to populate filters.

- **URL**: `/api/products/genres`
- **Method**: `GET`
- **Success Response** (200 OK):
  ```json
  ["rock", "indie", "ambient", "folk", "punk"]
  ```

---

## 🚀 Getting Started & Installation

To run this application locally, follow these steps:

### Prerequisites
- [Node.js](https://nodejs.org/) installed (v16+ recommended).

### Installation
1. Navigate to the root directory of the application:
   ```bash
   cd Fullstack_ExpressApp
   ```
2. Install the required Node modules:
   ```bash
   npm install
   ```

### Running the App
1. Start the Express server:
   ```bash
   npm start
   ```
2. Open your web browser and navigate to:
   ```text
   http://localhost:8000
   ```

---

## 💾 Database Commands

The application provides utility scripts for setting up, seeding, and displaying database records.

### 1. Create the Database Table
To initialize the SQLite database and create the empty `products` table, run:
```bash
node createTable.js
```

### 2. Seed the Table
To populate the `products` table with mock records from `data.js`, run:
```bash
node seedTable.js
```

### 3. Log Database Contents
To print the current database records directly in your terminal in a clean table format, run:
```bash
node logTable.js
```

---

## 🖥️ Frontend Features

- **Search Event Listeners**: The search input triggers automatic filtering as you type, with forms configured to prevent default page refreshes.
- **Dynamic CSS Grid Layout**: The product grid uses custom responsive styling that adjusts columns seamlessly depending on viewport dimensions.
- **Interactive Buttons**: Hover animations and transitions on buttons for "Add to Cart" and filters.
