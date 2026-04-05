# Finance Data Processing and Access Control Backend

A backend project for managing financial records with role-based access control, dashboard summaries, and secure authentication.

---

# Features

* User registration and login
* JWT based authentication
* Role based access control
* Financial records CRUD operations
* Record filtering by type, category, and date
* Dashboard summary APIs
* MongoDB database integration
* Proper validation and error handling

---

# Tech Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT (jsonwebtoken)
* bcryptjs
* dotenv
* cors

---

# Project Structure

```text
finance-backend/
│
├── server.js
├── .env
├── package.json
├── config/
│   └── db.js
├── models/
│   ├── User.js
│   └── Record.js
├── controllers/
│   ├── userController.js
│   ├── recordController.js
│   └── dashboardController.js
├── routes/
│   ├── userRoutes.js
│   ├── recordRoutes.js
│   └── dashboardRoutes.js
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
└── README.md
```

---

# Roles and Permissions

| Role    | Permissions                                              |
| ------- | -------------------------------------------------------- |
| Viewer  | Can view financial records only                          |
| Analyst | Can view records and dashboard summary                   |
| Admin   | Can create, update, delete records and manage everything |

---

# Setup Instructions

## 1. Clone the Repository

```bash
git clone <your-github-repo-link>
cd finance-backend
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Create .env File

Create a `.env` file in the root folder and add:

```env
PORT=5000
MONGO_URI=mongodb+srv://your_username:your_password@cluster0.xxxxx.mongodb.net/financeDB?retryWrites=true&w=majority
JWT_SECRET=mysecretkey
```

---

# Running the Project

```bash
npm run dev
```

If everything works correctly, terminal output should be:

```text
MongoDB Connected
Server running on port 5000
```

---

# Authentication

This project uses JWT token authentication.

After login, a token is returned. Pass the token in the request header:

```text
Authorization: Bearer your_token_here
```

---

# API Endpoints

## User APIs

### Register User

```http
POST /api/users/register
```

Request Body:

```json
{
  "name": "Admin User",
  "email": "admin@gmail.com",
  "password": "123456",
  "role": "admin"
}
```

Response:

```json
{
  "_id": "...",
  "name": "Admin User",
  "email": "admin@gmail.com",
  "role": "admin"
}
```

---

### Login User

```http
POST /api/users/login
```

Request Body:

```json
{
  "email": "admin@gmail.com",
  "password": "123456"
}
```

Response:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "role": "admin"
}
```

---

# Financial Record APIs

## Create Record

Only admin can access.

```http
POST /api/records
```

Headers:

```text
Authorization: Bearer your_token_here
```

Request Body:

```json
{
  "amount": 5000,
  "type": "income",
  "category": "Salary",
  "date": "2026-04-05",
  "note": "April salary"
}
```

Response:

```json
{
  "_id": "...",
  "amount": 5000,
  "type": "income",
  "category": "Salary"
}
```

---

## Get All Records

```http
GET /api/records
```

---

## Filter by Type

```http
GET /api/records?type=income
```

---

## Filter by Category

```http
GET /api/records?category=Salary
```

---

## Filter by Date Range

```http
GET /api/records?startDate=2026-04-01&endDate=2026-04-30
```

---

## Update Record

Only admin can access.

```http
PUT /api/records/:id
```

Request Body:

```json
{
  "amount": 8000
}
```

---

## Delete Record

Only admin can access.

```http
DELETE /api/records/:id
```

---

# Dashboard APIs

## Get Summary

Only analyst and admin can access.

```http
GET /api/dashboard/summary
```

Example Response:

```json
{
  "totalIncome": 10000,
  "totalExpense": 3000,
  "netBalance": 7000
}
```

---

# Access Control Logic

The project uses middleware to restrict access.

Examples:

* Viewer cannot create, update, or delete records
* Analyst can only view records and summary
* Admin has full access

Example:

```js
router.post('/', auth, role('admin'), createRecord);
```

---

# Validation and Error Handling

The backend includes:

* Required field validation
* Invalid login handling
* Duplicate email check
* Unauthorized access handling
* Invalid token handling

Example Error Response:

```json
{
  "message": "Access Denied"
}
```

---

# Assumptions Made

* Only admin users can create, update, and delete financial records
* Viewer users cannot access dashboard summary
* JWT token expires after 1 day
* MongoDB Atlas is used for data persistence

---

# Optional Enhancements Added

* JWT authentication
* Role-based middleware
* Filtering support
* Date range filtering

Future improvements can include:

* Pagination
* Search
* Soft delete
* Unit testing
* Swagger API documentation

---

# Sample Test Flow

1. Register an admin user
2. Login and get token
3. Use token to create financial records
4. Fetch records
5. View dashboard summary
6. Test restricted access using viewer role

---

# Author

Name: Niyati Nagar

Role: Backend Developer Assignment Submission
