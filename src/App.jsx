// src/App.jsx

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import QuranViewer from './pages/QuranViewer';
import HadithBrowserPage from './pages/HadithBrowserPage';
import Blog from './pages/Blog';
import Channels from './pages/Channels';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import UserProfile from './components/UserProfile';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import BlogPostDetail from './pages/BlogPostDetail';
import AdminRoute from './components/AdminRoute';       // ← Humne banaya tha
import ProtectedRoute from './components/ProtectedRoute'; // ✅ Sahi import
import AdminMessages from './components/AdminMessages';
import CreatePostTab from './components/CreatePostTab';
import MessagesTab from './components/MessagesTab';

// Agar user login hai to login page pe na jae
const RedirectIfLoggedIn = ({ children }) => {
  const { currentUser } = useAuth();
  return currentUser ? <Navigate to="/" /> : children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-b from-green-50 to-amber-50 flex flex-col">
          <Header />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/quran" element={<QuranViewer />} />
              <Route path="/hadith" element={<HadithBrowserPage />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogPostDetail />} />
              <Route path="/channels" element={<Channels />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />

              {/* Auth Routes - Redirect if already logged in */}
              <Route
                path="/login"
                element={
                  <RedirectIfLoggedIn>
                    <Login />
                  </RedirectIfLoggedIn>
                }
              />

              {/* Protected User Routes */}
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <UserProfile />
                  </ProtectedRoute>
                }
              />

              {/* Admin Routes */}
              <Route
                path="/admin/login"
                element={
                  <RedirectIfLoggedIn>
                    <AdminLogin />
                  </RedirectIfLoggedIn>
                }
              />
              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/messages"
                element={
                  <AdminRoute>
                    <AdminMessages />
                  </AdminRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                }
              />

              {/* Fallback Route */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;