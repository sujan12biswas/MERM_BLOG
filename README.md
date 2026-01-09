# MERN Blog System – Backend

This repository contains the **backend implementation** of a MERN-based Blog Application built using **Node.js, Express.js, MongoDB, and Mongoose**.  
The backend provides secure authentication, role-based access control, post and comment management, admin APIs, and real-time notifications.

---

## 🚀 Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB**
- **Mongoose ODM**
- **JWT Authentication (Access & Refresh Tokens)**
- **Passport.js (Google & Facebook OAuth 2.0)**
- **Socket.io (Real-time Notifications)**
- **Jest & Supertest (Testing)**

---

## 📂 Folder Structure

src/
├── controllers/ # HTTP request handlers
├── services/ # Business logic layer
├── models/ # Mongoose schemas
├── routes/ # Express routers
├── middlewares/ # Auth, RBAC, logging, error handling
├── utils/ # JWT, password helpers, constants
├── sockets/ # Socket.io event handlers
├── validations/ # Joi / Zod validation schemas
├── tests/ # Unit & integration tests
├── app.js # Express app configuration
└── server.js # Server bootstrap

yaml
Copy code

---

## 🔐 Authentication & Security

- User **registration, login, and logout**
- JWT-based authentication:
  - **Access Token** (short-lived)
  - **Refresh Token** (long-lived)
- Password hashing using **bcrypt**
- OAuth login using:
  - Google
  - Facebook
- Rate limiting on authentication routes
- Secure storage of secrets using **environment variables**
- Centralized authentication middleware

---

## 👥 User Roles & Permissions

### Roles
- **ADMIN**
- **USER**

### Permissions

| Action | USER | ADMIN |
|------|------|------|
| Create Post | ✅ (Own) | ✅ |
| Edit/Delete Post | ✅ (Own) | ✅ (All) |
| Comment on Post | ✅ | ✅ |
| Edit/Delete Comment | ✅ (Own) | ✅ (All) |
| Manage Users | ❌ | ✅ |
| Admin Dashboard | ❌ | ✅ |

> Role-Based Access Control (RBAC) is enforced **at the API level**, not only on the frontend.

---

## 📝 Post Management

- Full CRUD operations
- Fields:
  - Title
  - Content
  - Author
  - Slug
  - Timestamps
- URL-friendly slug generation
- Soft delete using `isDeleted`
- Indexed fields for performance
- Pagination for scalable data retrieval

---

## 💬 Comment Management

- Users can comment on posts
- CRUD operations for comments
- Ownership-based access control
- Admin override permissions
- Post–Comment relationship via Mongoose references
- Soft delete support

---

## 🧑‍💼 Admin APIs

Admin-only endpoints allow:
- Viewing dashboard statistics:
  - Total users
  - Total posts
  - Total comments
- Managing users (ban / unban)
- Managing all posts
- Managing all comments

Admin routes are protected using:
authMiddleware → roleMiddleware('ADMIN')

yaml
Copy code

---

## 🔔 Real-Time Notifications

- Implemented using **Socket.io**
- When a user comments on a post:
  - The post owner receives a real-time notification
- Notifications are emitted from backend and consumed by frontend as toast alerts

---

## 🧪 Testing

- **Jest** for unit testing
- **Supertest** for API integration testing
- Separate test database configuration
- Focus on:
  - Authentication
  - RBAC enforcement
  - Post & comment APIs

Run tests:
```bash
npm test
⚙️ Environment Variables
Create a .env file in the root directory:

ini
Copy code
PORT=5000
MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_refresh_secret

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

FACEBOOK_CLIENT_ID=your_facebook_client_id
FACEBOOK_CLIENT_SECRET=your_facebook_client_secret
▶️ Running the Backend
Install dependencies:

bash
Copy code
npm install
Run in development mode:

bash
Copy code
npm run dev
Server runs at:

arduino
Copy code
http://localhost:5000
📌 API Versioning
All APIs are versioned:

bash
Copy code
/api/v1/
📄 Error Handling
Centralized error handler

Consistent JSON error responses

Proper HTTP status codes

📜 License
This project is licensed under the MIT License.