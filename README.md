# E-Commerce Application

A full-stack E-Commerce web application built using React, Node.js, Express, and MongoDB.  
The application supports user authentication, product management, cart functionality, order management, and admin features.

## Features

### User Features
- User Registration
- User Login with JWT Authentication
- View Products
- Add Products to Cart
- Place Orders
- View My Orders

### Admin Features
- Admin Login
- View All Orders
- Update Order Status
- Add Products
- Delete Products
- Admin Route Protection

## Technologies Used

### Frontend
- React.js
- Vite
- React Router
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

## Project Structure

```
ECommerceApp
│
├── backend
│   ├── models
│   ├── routes
│   ├── middleware
│   ├── server.js
│   └── .env
│
└── frontend
    ├── src
    ├── pages
    ├── api
    └── App.jsx
```

## Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Go into the project folder:

```bash
cd ECommerceApp
```

## Backend Setup

Open backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Run backend:

```bash
node server.js
```

Backend will run on:

```
http://localhost:5000
```

## Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run frontend:

```bash
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

## API Routes

### Authentication

```
POST /api/auth/register
POST /api/auth/login
```

### Products

```
GET /api/products
```

### Orders

```
POST /api/orders
GET /api/orders
PUT /api/orders/:id
```

### Admin

```
GET /api/admin/orders
GET /api/admin/products
POST /api/admin/products
DELETE /api/admin/products/:id
```

## Database

MongoDB Atlas is used as the database.

Collections:
- Users
- Products
- Orders
- Cart

## Author

Ganesh

## License

This project is created for learning and project submission purposes.
