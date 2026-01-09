import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from 'react'
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";

import Dashboard from "./pages/admin/Dashboard";
import Users from "./pages/admin/Users";
import Posts from "./pages/admin/Posts";

import PostDetails from "./pages/PostDetails";
import OAuthSuccess from "./pages/OAuthSuccess";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";

import ProtectedRoute from "./auth/ProtectedRoute";
import Register from './pages/Register';
import socket from './socket';
// import NotificationToast from './components/NotificationToast';
import { Toaster } from 'react-hot-toast';
import useNotifications from './hooks/useNotifications';
import './index.css';



const App = () => {
  const [notification, setNotification] = useState(null);
  useNotifications();

  // useEffect(() => {
  //   socket.on('new-comment', (data) => {
  //     setNotification(data);
  //   });

  //   return () => socket.off('new-comment');
  // }, []);
  return (
    <BrowserRouter>
      {/* Global navbar */}
      <Toaster
        position="top-left"
        toastOptions={{
          duration: 5000,
          style: {
            background: '#1f2937',
            color: '#fff'
          }
        }}
      />
      <Navbar />
      {/* {notification && (
        <NotificationToast
          notification={notification}
          onClose={() => setNotification(null)}
        />
      )} */}

      <Routes>
        
        {/* ================= PUBLIC ROUTES ================= */}
        <Route path="/login" element={<Login />} />
        <Route path="/oauth-success" element={<OAuthSuccess />} />
        <Route path="/register" element={<Register />} />

        {/* ================= PROTECTED ROUTES ================= */}

        {/* Home / Posts list */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        {/* 🔴 Edit Post (MUST be above /posts/:slug) */}
        <Route
          path="/posts/edit/:postId"
          element={
            <ProtectedRoute>
              <EditPost />
            </ProtectedRoute>
          }
        />

        {/* Post details by slug */}
        <Route
          path="/posts/:slug"
          element={
            <ProtectedRoute>
              <PostDetails />
            </ProtectedRoute>
          }
        />

        {/* Create Post */}
        <Route
          path="/create-post"
          element={
            <ProtectedRoute>
              <CreatePost />
            </ProtectedRoute>
          }
        />

        {/* ================= ADMIN ROUTES ================= */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <ProtectedRoute adminOnly>
              <Users />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/posts"
          element={
            <ProtectedRoute adminOnly>
              <Posts />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
