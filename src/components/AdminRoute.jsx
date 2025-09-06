// src/components/AdminRoute.jsx

import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';

// Admins ki list — sirf yeh emails CMS access kar sakti hain
const allowedAdmins = ['umair.bhai.id@gmail.com'];

export default function AdminRoute({ children }) {
  const { currentUser } = useAuth();

  // Agar login nahi hai
  if (!currentUser) {
    return <Navigate to="/login" />;
  }

  // Agar email allowed list mein nahi
  if (!allowedAdmins.includes(currentUser.email)) {
    alert('Access denied! Aap admin nahi hain.');
    return <Navigate to="/" />;
  }

  // Agar sab sahi hai, to children (AdminDashboard) dikhao
  return children;
}