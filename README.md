# Module 20 Assignment - Course Management System API

A simple Course Management System Backend API built with:

- Express.js
- MongoDB
- JWT Authentication
- Cookie Authentication
- Pino Logger

---

# Features

- User Registration
- User Login
- Get User Profile
- Update User Profile
- Create Course
- Get All Courses
- Get Single Course
- Update Course
- Delete Course

---

# Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Pino Logger

---

# Run Project

## Install Dependencies

```bash
npm install
```

## Run Server

```bash
npm run dev
```

---

# Environment Variables

Create a `.env` file:

```env
PORT=5000

MONGO_URI=your_mongodb_uri

JWT_SECRET=mysecretkey
```

---

# API Endpoints

## Auth Routes

| Method | Route              |
| ------ | ------------------ |
| POST   | /api/auth/register |
| POST   | /api/auth/login    |
| GET    | /api/auth/profile  |
| PUT    | /api/auth/profile  |

---

## Course Routes

| Method | Route            |
| ------ | ---------------- |
| POST   | /api/courses     |
| GET    | /api/courses     |
| GET    | /api/courses/:id |
| PUT    | /api/courses/:id |
| DELETE | /api/courses/:id |

---

# Folder Structure

```bash
src/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── utils/
├── app.js
└── server.js
.env
```
