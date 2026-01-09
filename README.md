# MERN Blog System – Frontend

This repository contains the **frontend implementation** of a MERN-based Blog Application built using **React.js**.  
The frontend provides user authentication, post and comment management, an admin panel, protected routes, and real-time notifications.

---

## 🚀 Tech Stack

- **React.js (Functional Components & Hooks)**
- **React Router**
- **Context API (Global State Management)**
- **Axios**
- **Socket.io Client**
- **Tailwind CSS**
- **React Hot Toast (Notifications)**

---

## 📂 Folder Structure

src/
├── api/ # Axios configuration
├── assets/ # Images & static files
├── components/ # Reusable UI components
├── context/ # Auth & global contexts
├── hooks/ # Custom hooks
├── pages/ # Page-level components
├── routes/ # Protected & role-based routes
├── styles/ # Global & modular CSS
├── utils/ # Helper functions
├── App.jsx # App root
└── main.jsx # Entry point

yaml
Copy code

---

## 🔐 Authentication & Authorization

- User registration, login, and logout
- JWT-based authentication
- Access token handling via Axios interceptors
- Persistent login using LocalStorage
- OAuth login:
  - Google
  - Facebook
- Role-based UI rendering (Admin vs User)
- Fully protected routes

---

## 🔒 Protected Routes

- Public routes:
  - Login
  - Register
- Protected routes:
  - User dashboard
  - Post creation & editing
- Admin-only routes:
  - Admin dashboard
  - User management
  - Post & comment moderation

Access control is enforced using:
- Auth Context
- Protected Route Components

---

## 📝 Post Management (UI)

- Create, edit, delete posts
- View all posts
- View only logged-in user’s posts
- Slug-based routing
- Soft-deleted posts hidden from UI
- Pagination for improved performance

---

## 💬 Comment System

- Add comments to posts
- Edit/delete own comments
- Admin override permissions
- Clean and interactive UI
- Real-time comment updates

---

## 🧑‍💼 Admin Panel

- Dedicated Admin Dashboard
- Displays:
  - Total users
  - Total posts
  - Total comments
- User management:
  - Ban / Unban users
- Post moderation
- Role-based UI protection

---

## 🔔 Real-Time Notifications

- Implemented using **Socket.io Client**
- Notifications shown as toast alerts
- Triggered when:
  - A user comments on another user’s post
- Toast notifications appear for 5 seconds (top-left)

---

## 🎨 UI & UX

- Responsive layout
- Clean and modern design
- Tailwind CSS utility-first styling
- Icon-based actions for better UX
- Consistent error & success feedback

---

yaml
Copy code

> Note: Frontend environment variables must start with `VITE_`.

---

## ▶️ Running the Frontend

Install dependencies:
```bash
npm install
Run the development server:

bash
Copy code
npm run dev
Application runs at:

arduino
Copy code
http://localhost:5173
🧪 Testing (Optional)
Component testing can be added using:

Jest

React Testing Library

Test structure supports easy scalability

📌 Best Practices Followed
Separation of concerns

Reusable components

Centralized API handling

Clean folder structure

Secure authentication flow

Performance-optimized rendering

📜 License
This project is licensed under the MIT License.