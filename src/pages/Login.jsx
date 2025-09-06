// src/pages/Login.js
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true); // true = login, false = signup
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState(''); // Only for signup
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, signup, updateUserProfile, currentUser } = useAuth();
  const navigate = useNavigate();

  // Agar user already logged in hai, toh redirect kardo
  useEffect(() => {
    if (currentUser) {
      navigate('/');
    }
  }, [currentUser, navigate]);

  const validateForm = () => {
    setError('');
    
    if (!email || !password) {
      setError('Email aur password dono zaroori hain.');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Sahi email daalein.');
      return false;
    }

    if (password.length < 6) {
      setError('Password kam se kam 6 characters ka hona chahiye.');
      return false;
    }

    if (!isLogin) {
      if (!name.trim()) {
        setError('Apna naam daalein.');
        return false;
      }
      if (password !== confirmPassword) {
        setError('Passwords match nahi kar rahe.');
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setError('');

    try {
      let userCredential;
      if (isLogin) {
        userCredential = await login(email, password);
      } else {
        userCredential = await signup(email, password);
        // Signup ke baad user ka displayName set kardo
        await updateUserProfile({ displayName: name.trim() });
      }
      // Success! Ab redirect kardo
      navigate('/');
    } catch (err) {
      const message = err.code === 'auth/email-already-in-use'
        ? 'Email pehle se register hai.'
        : err.code === 'auth/invalid-credential'
        ? 'Email ya password galat hai.'
        : err.code === 'auth/weak-password'
        ? 'Password bahut kamjor hai (kam se kam 6 characters).'
        : err.message || 'Kuch gadbadi ho gayi. Phir koshish karein.';

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-teal-50">
      <div className="max-w-md w-full bg-white rounded-xl shadow-xl p-8 space-y-8">
        {/* Logo/Title */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">
            {isLogin ? 'Login' : 'Register'}
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            {isLogin ? 'Apne hisaab se jurein' : 'Hamare saath safar shuru karein'}
          </p>
        </div>

        {/* Toggle Tabs */}
        <div className="flex border-b">
          <button
            type="button"
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2 text-sm font-medium ${
              isLogin
                ? 'text-green-600 border-b-2 border-green-600'
                : 'text-gray-500 hover:text-green-500'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2 text-sm font-medium ${
              !isLogin
                ? 'text-green-600 border-b-2 border-green-600'
                : 'text-gray-500 hover:text-green-500'
            }`}
          >
            Register
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-sm">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Field (Only for Signup) */}
          {!isLogin && (
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Apna Naam
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Muhammad Ali"
              />
            </div>
          )}

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="you@example.com"
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="••••••••"
            />
          </div>

          {/* Confirm Password (Only for Signup) */}
          {!isLogin && (
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="••••••••"
              />
            </div>
          )}

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 px-4 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-medium rounded-md transition focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {loading ? (isLogin ? 'Logging in...' : 'Creating Account...') : isLogin ? 'Login' : 'Register'}
            </button>
          </div>
        </form>

        {/* Back to Home */}
        <div className="text-center">
          <Link to="/" className="text-green-600 hover:text-green-800 text-sm font-medium">
            ← Home page par wapas jayein
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;