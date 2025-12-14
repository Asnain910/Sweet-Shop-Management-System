# 🍬 Sweet Shop Management System

**Full-Stack | Secure | TDD-Driven | Role-Based Access**

---

## 📌 Project Overview

The **Sweet Shop Management System** is a secure, full-stack web application designed to manage sweets inventory, user authentication, and purchasing workflows.

The system implements **role-based access control**, where:

* **Normal users** can browse, search, filter, and purchase sweets.
* **Admin users** can manage inventory (add, delete, restock sweets).

The application is built using **modern development practices**, including **Test-Driven Development (TDD)**, clean architecture, secure authentication, and responsible use of **AI tools**.

This project is suitable for **production-grade use** and client delivery.

---

## 🛠️ Technology Stack

### Backend

* **Node.js (JavaScript)**
* **Express.js**
* **MongoDB** with **Mongoose**
* **JWT (JSON Web Tokens)** for authentication
* **Jest + Supertest** for testing

### Frontend

* **React.js (Vite)**
* **Axios**
* **Pure CSS**

  * Sweet-shop themed
  * Responsive (mobile, tablet, desktop)
  * Subtle animations

### Tooling

* Git & GitHub
* Postman / Thunder Client
* MongoDB Compass / mongosh

---

## ✨ Key Features

### 🔐 Authentication & Security

* User registration and login
* Secure password hashing
* JWT-based authentication
* Role-based authorization (`user` / `admin`)
* Admin-only protected APIs and UI routes

### 🍭 User Features

* View all available sweets
* Search sweets by:

  * Name
  * Category
  * Price range
* Purchase sweets
* Purchase button disabled if stock is zero
* Clean, responsive UI

### 👑 Admin Features

* Add new sweets
* Delete sweets
* Restock inventory
* View inventory list
* Admin panel accessible **only to admins**

---

## 🔄 User Flow (End-to-End)

### 🧑 Normal User Flow

```
Register → Login
   ↓
Dashboard
   ↓
Browse sweets
   ↓
Search / Filter sweets
   ↓
Purchase sweet (if in stock)
   ↓
Stock auto-updates
```

### 👑 Admin User Flow

```
Admin Login
   ↓
Admin Panel
   ↓
Add / Delete / Restock sweets
   ↓
Inventory updates immediately
   ↓
Users see updated stock in real time
```

---

## 🔒 Admin Route Protection (IMPORTANT)

### Backend Protection

* All sensitive routes are protected using:

  * **JWT authentication middleware**
  * **Admin authorization middleware**
* Example:

  * `POST /api/sweets` → **Admin only**
  * `DELETE /api/sweets/:id` → **Admin only**
  * `POST /api/sweets/:id/restock` → **Admin only**

If a non-admin user attempts access:

```
403 Forbidden
```

### Frontend Protection

* Admin routes (`/admin`) are:

  * Hidden from normal users
  * Accessible only if JWT role is `admin`
* UI automatically redirects unauthorized users

✅ **Double-layer security** (frontend + backend)

---

## 📁 Project Structure

```
sweet-shop/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── tests/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── components/
│   ├── pages/
│   ├── utils/
│   ├── styles.css
│   └── main.jsx
│
└── README.md
```

---

## 🚀 Setup & Installation (Local)

### 1️⃣ Clone Repository

```bash
git clone <repository-url>
cd sweet-shop
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/sweetshop
JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm run dev
```

Backend URL:

```
http://localhost:5000
```

---

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```
http://localhost:5173
```

---

## 👑 Creating an Admin User

Admins are **not created from the UI** for security reasons.

Create admin via API:

```http
POST /api/auth/register
```

```json
{
  "name": "Admin User",
  "email": "admin@gmail.com",
  "password": "admin123",
  "role": "admin"
}
```

⚠️ Logout and login again to refresh JWT role.

---

## 🧪 Test-Driven Development (TDD)

This project follows **Red → Green → Refactor** methodology.

### Testing Tools

* Jest
* Supertest

### Test Coverage

* Authentication (register/login)
* Authorization (admin vs user)
* Sweet CRUD operations
* Inventory purchase & restock
* Error handling (out of stock, unauthorized access)


### Test Report

* High coverage on core business logic
* API behavior validated independently
* Edge cases handled

---

## 🧹 Clean Coding Practices

* Modular architecture
* SOLID principles
* Clear naming conventions
* Separation of concerns
* Reusable components
* Centralized API handling
* Well-documented logic




## 🤖 My AI Usage (MANDATORY)

### AI Tools Used

* **ChatGPT**
* GitHub Copilot

### How AI Was Used

* Brainstorming API design
* Generating boilerplate code
* Assisting in writing test cases
* Debugging errors
* Improving UI/UX design ideas

### Human Oversight

All AI-generated content was:

* Reviewed
* Modified
* Tested
* Integrated manually

### Reflection

AI improved development speed and idea validation.
All architectural decisions and business logic were consciously designed and understood by me.







