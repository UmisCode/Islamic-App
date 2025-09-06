// src/components/UserProfile.jsx
import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Settings,
  LogOut,
  Bookmark,
  Heart,
  Calendar,
  Camera,
  X,
  BookOpen,
  Star
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { getFirestore, doc, getDoc } from 'firebase/firestore';

const UserProfile = ({ isOpen, onClose }) => {
  const { currentUser, updateProfile, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [displayName, setDisplayName] = useState(currentUser?.displayName || '');
  const [photoURL, setPhotoURL] = useState(currentUser?.photoURL || '');
  const [uploading, setUploading] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [likedAyahs, setLikedAyahs] = useState([]);
  const [loading, setLoading] = useState(false);
  const db = getFirestore();
  const fileInputRef = useRef(null);

  // Fetch user data
  useEffect(() => {
    const fetchUserData = async () => {
      if (!currentUser || !isOpen) return;
      
      setLoading(true);
      try {
        const userDoc = doc(db, 'users', currentUser.uid);
        const docSnap = await getDoc(userDoc);
        
        if (docSnap.exists()) {
          const userData = docSnap.data();
          setFavorites(userData.favorites || []);
          setLikedAyahs(userData.likedAyahs || []);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
      setLoading(false);
    };

    fetchUserData();
  }, [currentUser, isOpen, db]);

  if (!isOpen) return null;

  const handleLogout = async () => {
    try {
      await logout();
      onClose();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateProfile({
        displayName,
        photoURL,
      });
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Update error:', error);
      alert('Error updating profile: ' + error.message);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert('Image size should be less than 5MB');
      return;
    }

    setUploading(true);
    try {
      const reader = new FileReader();
      reader.onload = (event) => {
        setPhotoURL(event.target.result);
        setUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Upload error:', error);
      setUploading(false);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Sample surah data for favorites display
  const surahNames = {
    1: "Al-Faatiha", 2: "Al-Baqara", 3: "Aal-i-Imraan", 4: "An-Nisaa", 5: "Al-Maaida",
    6: "Al-An'aam", 7: "Al-A'raaf", 8: "Al-Anfaal", 9: "At-Tawba", 10: "Yunus",
    11: "Hud", 12: "Yusuf", 13: "Ar-Ra'd", 14: "Ibrahim", 15: "Al-Hijr",
    16: "An-Nahl", 17: "Al-Israa", 18: "Al-Kahf", 19: "Maryam", 20: "Taa-Haa",
    // Add more as needed
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-4 sm:p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">User Profile</h2>
              <p className="opacity-90 text-sm">Apna account manage karein</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition"
              aria-label="Close profile"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Body - Responsive Layout */}
        <div className="flex flex-col md:flex-row h-[calc(90vh-80px)] overflow-hidden">
          {/* Sidebar - Scrollable */}
          <div className="w-full md:w-1/3 bg-gray-50 p-4 overflow-y-auto border-b md:border-b-0 md:border-r">
            <div className="text-center mb-6">
              <div className="relative inline-block">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 overflow-hidden">
                  {photoURL ? (
                    <img src={photoURL} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <User className="h-10 w-10 text-green-600" />
                  )}
                </div>
                <button
                  onClick={triggerFileInput}
                  className="absolute bottom-0 right-0 bg-green-600 text-white p-1 rounded-full shadow-md hover:bg-green-700 transition"
                  aria-label="Change profile picture"
                >
                  <Camera className="h-4 w-4" />
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />
              </div>
              <h3 className="font-bold text-lg text-gray-800 truncate">
                {displayName || 'User'}
              </h3>
              <p className="text-sm text-gray-600 truncate">{currentUser?.email}</p>
            </div>

            {/* Navigation */}
            <nav className="space-y-1">
              {[
                { id: 'profile', label: 'Profile', icon: User },
                { id: 'favorites', label: 'Favorites', icon: Bookmark },
                { id: 'likes', label: 'Liked Ayahs', icon: Heart },
                { id: 'activity', label: 'Activity', icon: Calendar },
                { id: 'settings', label: 'Settings', icon: Settings },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center px-4 py-3 rounded-xl text-left transition-colors text-sm sm:text-base ${
                      activeTab === item.id
                        ? 'bg-green-100 text-green-800'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="h-5 w-5 mr-3" />
                    {item.label}
                  </button>
                );
              })}

              {/* Logout Button - Always Visible */}
              <button
                onClick={handleLogout}
                className="w-full flex items-center px-4 py-3 rounded-xl text-left text-red-600 hover:bg-red-50 mt-4 transition font-medium"
              >
                <LogOut className="h-5 w-5 mr-3" />
                Logout
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="w-full md:w-2/3 p-4 sm:p-6 overflow-y-auto bg-white">
            {activeTab === 'profile' && (
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Profile Information</h3>
                <form onSubmit={handleProfileUpdate}>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        value={currentUser?.email || ''}
                        disabled
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-gray-100 text-gray-600"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={uploading}
                      className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 transition"
                    >
                      {uploading ? 'Updating...' : 'Update Profile'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === 'favorites' && (
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Favorite Surahs</h3>
                {loading ? (
                  <div className="space-y-3">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="h-12 bg-gray-200 rounded-lg animate-pulse"></div>
                    ))}
                  </div>
                ) : favorites.length > 0 ? (
                  <div className="space-y-2">
                    {favorites.map((surahNumber) => (
                      <div key={surahNumber} className="flex items-center p-3 bg-green-50 rounded-lg border border-green-100">
                        <Star className="h-5 w-5 text-yellow-500 mr-3" />
                        <span className="font-medium">
                          {surahNames[surahNumber] || `Surah ${surahNumber}`}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Bookmark className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-600">Abhi tak koi surah favorite nahi kiya gaya</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'likes' && (
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Liked Ayahs</h3>
                {loading ? (
                  <div className="space-y-3">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="h-12 bg-gray-200 rounded-lg animate-pulse"></div>
                    ))}
                  </div>
                ) : likedAyahs.length > 0 ? (
                  <div className="space-y-2">
                    {likedAyahs.slice(0, 10).map((ayahId) => (
                      <div key={ayahId} className="flex items-center p-3 bg-red-50 rounded-lg border border-red-100">
                        <Heart className="h-5 w-5 text-red-500 mr-3 fill-current" />
                        <span className="font-medium">Ayah ID: {ayahId}</span>
                      </div>
                    ))}
                    {likedAyahs.length > 10 && (
                      <p className="text-sm text-gray-500 text-center mt-2">
                        Aur {likedAyahs.length - 10} liked ayahs...
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Heart className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-600">Abhi tak koi ayah like nahi ki gayi</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'activity' && (
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Recent Activity</h3>
                <p className="text-gray-600">Aapki pichli gatividhi yahan dikhayi jayegi.</p>
              </div>
            )}

            {activeTab === 'settings' && (
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Email Notifications</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Dark Mode</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default UserProfile;