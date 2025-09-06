// src/components/Header.jsx

import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  BookOpen,
  Home,
  Book,
  Users,
  Mail,
  Heart,
  User,
  LogIn,
  ChevronDown,
  PlusCircle
} from "lucide-react";
import { useAuth } from '../contexts/AuthContext';
import UserProfile from './UserProfile';

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [specialOpen, setSpecialOpen] = useState(false);
  const [mobileSpecialOpen, setMobileSpecialOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  
  const dropdownRef = useRef(null);
  const profileDropdownRef = useRef(null);
  const location = useLocation();

  // Auth check
  let currentUser;
  try {
    const auth = useAuth();
    currentUser = auth.currentUser;
  } catch (error) {
    console.error("Auth context error:", error);
    currentUser = null;
  }

  // Admin check
  const isAdmin = currentUser && [
    'umair.bhai.id@gmail.com',           // ← Yahan apni admin email daalein
    // 'youremail@gmail.com'           // ← Aur koi admin email
  ].includes(currentUser.email);

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setSpecialOpen(false);
      }
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setProfileDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const navigation = [
    { name: "Home", href: "/", icon: Home },
    { name: "Quran", href: "/quran", icon: BookOpen },
    { name: "Hadith", href: "/hadith", icon: Book },
    { name: "Channels", href: "/channels", icon: Users },
  ];

  const specialLinks = [
    { name: "Blog", href: "/blog", icon: Heart },
    { name: "About", href: "/about", icon: Heart },
    { name: "Contact", href: "/contact", icon: Mail },
  ];

  const handleLogout = async () => {
    try {
      await useAuth().logout();
      setProfileDropdownOpen(false);
      setProfileOpen(false);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <>
      <header className="bg-green-900/95 backdrop-blur text-white sticky top-0 z-50 shadow-md">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link 
              to="/" 
              className="text-xl md:text-2xl font-bold flex items-center gap-2"
              onClick={() => setMobileOpen(false)}
            >
              <BookOpen className="h-6 w-6" />
              <span className="hidden sm:inline">Allah Tala Se Jurne Ka Safar</span>
              <span className="sm:hidden">ATJSKS</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition
                      hover:bg-green-800/70 ${active ? "bg-green-950" : ""}`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.name}
                  </Link>
                );
              })}

              {/* Special Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  className="flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition hover:bg-green-800/70"
                  onClick={() => setSpecialOpen(!specialOpen)}
                  onMouseEnter={() => setSpecialOpen(true)}
                >
                  Special <ChevronDown className="h-4 w-4" />
                </button>

                {specialOpen && (
                  <div 
                    className="absolute left-0 mt-2 w-44 rounded-md bg-green-900 shadow-lg ring-1 ring-black/10 z-50"
                    onMouseLeave={() => setSpecialOpen(false)}
                  >
                    <ul className="py-1">
                      {specialLinks.map((item) => {
                        const active = location.pathname === item.href;
                        return (
                          <li key={item.name}>
                            <Link
                              to={item.href}
                              className={`flex items-center gap-2 px-3 py-2 text-sm hover:bg-green-800/70 rounded ${
                                active ? "bg-green-800" : ""
                              }`}
                              onClick={() => setSpecialOpen(false)}
                            >
                              <item.icon className="h-4 w-4" />
                              {item.name}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>

              {/* Auth Buttons */}
              {currentUser ? (
                <div className="relative ml-2" ref={profileDropdownRef}>
                  <button 
                    className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium hover:bg-green-800/70"
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  >
                    <div className="w-8 h-8 rounded-full bg-green-700 flex items-center justify-center text-white font-semibold">
                      {currentUser.photoURL ? (
                        <img 
                          src={currentUser.photoURL} 
                          alt="Profile" 
                          className="w-8 h-8 rounded-full object-cover"
                        />
                      ) : (
                        currentUser.displayName ? currentUser.displayName.charAt(0).toUpperCase() : 'U'
                      )}
                    </div>
                    <span className="hidden md:block">
                      {currentUser.displayName || 'User'}
                    </span>
                    <ChevronDown className="h-4 w-4" />
                  </button>

                  {profileDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 rounded-md bg-green-900 shadow-lg ring-1 ring-black/10 z-50">
                      <div className="py-1">
                        <button
                          onClick={() => {
                            setProfileOpen(true);
                            setProfileDropdownOpen(false);
                          }}
                          className="flex items-center gap-2 w-full px-4 py-2 text-sm text-left hover:bg-green-800/70"
                        >
                          <User className="h-4 w-4" />
                          Profile
                        </button>

                        {/* Admin Panel Link */}
                        {isAdmin && (
                          <Link
                            to="/admin"
                            className="flex items-center gap-2 w-full px-4 py-2 text-sm text-left hover:bg-green-800/70"
                            onClick={() => setProfileDropdownOpen(false)}
                          >
                            <PlusCircle className="h-4 w-4" />
                            Admin Panel
                          </Link>
                        )}

                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-2 w-full px-4 py-2 text-sm text-left text-red-300 hover:text-red-100 hover:bg-red-900/20"
                        >
                          <LogIn className="h-4 w-4" />
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link 
                  to="/login" 
                  className="ml-2 flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium hover:bg-green-800/70"
                >
                  <LogIn className="h-4 w-4" />
                  Login
                </Link>
              )}
            </nav>

            {/* Mobile toggles */}
            <div className="md:hidden flex items-center gap-2">
              {currentUser && (
                <button 
                  className="p-2 rounded hover:bg-green-800/70"
                  onClick={() => setProfileOpen(true)}
                >
                  <div className="w-8 h-8 rounded-full bg-green-700 flex items-center justify-center text-white font-semibold">
                    {currentUser.photoURL ? (
                      <img 
                        src={currentUser.photoURL} 
                        alt="Profile" 
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : (
                      currentUser.displayName ? currentUser.displayName.charAt(0).toUpperCase() : 'U'
                    )}
                  </div>
                </button>
              )}
              <button
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle navigation"
                className="p-2 rounded hover:bg-green-800/70"
              >
                {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Nav */}
          {mobileOpen && (
            <div className="md:hidden mt-3 rounded-lg bg-green-900 ring-1 ring-black/10 overflow-hidden">
              <div className="px-2 py-2 flex flex-col">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  const active = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium transition
                        hover:bg-green-800/70 ${active ? "bg-green-950" : ""}`}
                      onClick={() => setMobileOpen(false)}
                    >
                      <Icon className="h-5 w-5" />
                      {item.name}
                    </Link>
                  );
                })}

                {/* Mobile Special accordion */}
                <button
                  className="mt-1 flex items-center justify-between px-3 py-2 rounded-md text-base font-semibold hover:bg-green-800/70"
                  onClick={() => setMobileSpecialOpen((v) => !v)}
                >
                  <span className="flex items-center gap-2">
                    <Heart className="h-5 w-5" />
                    Special
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 transition ${mobileSpecialOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {mobileSpecialOpen && (
                  <div className="mt-1 mb-2 space-y-1 px-2">
                    {specialLinks.map((item) => {
                      const active = location.pathname === item.href;
                      return (
                        <Link
                          key={item.name}
                          to={item.href}
                          className={`flex items-center gap-2 px-3 py-2 rounded-md text-base hover:bg-green-800/70 ${
                            active ? "bg-green-800" : ""
                          }`}
                          onClick={() => {
                            setMobileOpen(false);
                            setMobileSpecialOpen(false);
                          }}
                        >
                          <item.icon className="h-5 w-5" />
                          {item.name}
                        </Link>
                      );
                    })}
                  </div>
                )}

                {/* Mobile Auth Buttons */}
                <div className="mt-4 pt-4 border-t border-green-800">
                  {currentUser ? (
                    <>
                      <button
                        onClick={() => {
                          setProfileOpen(true);
                          setMobileOpen(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium hover:bg-green-800/70"
                      >
                        <User className="h-5 w-5" />
                        Profile
                      </button>

                      {isAdmin && (
                        <Link
                          to="/admin"
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium hover:bg-green-800/70"
                          onClick={() => setMobileOpen(false)}
                        >
                          <PlusCircle className="h-5 w-5" />
                          Admin Panel
                        </Link>
                      )}

                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium hover:bg-green-800/70 text-red-300 hover:text-red-100"
                      >
                        <LogIn className="h-5 w-5" />
                        Logout
                      </button>
                    </>
                  ) : (
                    <Link 
                      to="/login" 
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium hover:bg-green-800/70"
                      onClick={() => setMobileOpen(false)}
                    >
                      <LogIn className="h-5 w-5" />
                      Login
                    </Link>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* User Profile Modal */}
      <UserProfile isOpen={profileOpen} onClose={() => setProfileOpen(false)} />
    </>
  );
};

export default Header;