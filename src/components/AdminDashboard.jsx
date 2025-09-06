// src/components/AdminDashboard.jsx

import { useState,useEffect } from 'react';
import { collection, addDoc, getDocs } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebase/config';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('create-post');
  const [sidebarOpen, setSidebarOpen] = useState(false); // Mobile sidebar toggle
  const [loading, setLoading] = useState(false);

  // Form fields
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [author, setAuthor] = useState('');
  const [date, setDate] = useState('');
  const [readTime, setReadTime] = useState('');
  const [tags, setTags] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState('');

  const navigate = useNavigate();

  // Handle Image Upload
  const uploadImage = async () => {
    if (!imageFile) throw new Error("No image selected");
    const imageRef = ref(storage, `blog-images/${Date.now()}_${imageFile.name}`);
    const snapshot = await uploadBytes(imageRef, imageFile);
    return await getDownloadURL(snapshot.ref);
  };

  // Add Post
  const handleAddPost = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const imageUrl = await uploadImage();
      await addDoc(collection(db, 'posts'), {
        title,
        excerpt,
        author,
        date,
        readTime,
        tags: tags.split(',').map(t => t.trim()).filter(t => t),
        image: imageUrl,
        likes: 0,
        createdAt: new Date()
      });

      alert("Post successfully added!");
      
      // Reset form
      setTitle('');
      setExcerpt('');
      setAuthor('');
      setDate('');
      setReadTime('');
      setTags('');
      setImageFile(null);
      setImageUrl('');

    } catch (err) {
      alert("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Messages Tab
  const [messages, setMessages] = useState([]);
  const [messagesLoading, setMessagesLoading] = useState(true);

  useEffect(() => {
    const loadMessages = async () => {
      setMessagesLoading(true);
      try {
        const querySnapshot = await getDocs(collection(db, 'messages'));
        const msgs = querySnapshot.docs
          .map(doc => ({ id: doc.id, ...doc.data() }))
          .sort((a, b) => (b.timestamp?.seconds || 0) - (a.timestamp?.seconds || 0));
        setMessages(msgs);
      } catch (err) {
        console.error("Error loading messages:", err);
      } finally {
        setMessagesLoading(false);
      }
    };

    if (activeTab === 'messages') {
      loadMessages();
    }
  }, [activeTab]);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar (Mobile: hidden by default) */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-green-900 text-white transform ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } md:relative md:translate-x-0 transition duration-300 ease-in-out`}>
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-8">Admin Panel</h1>
          <nav className="space-y-4">
            <button
              onClick={() => {
                setActiveTab('create-post');
                setSidebarOpen(false);
              }}
              className={`w-full text-left px-4 py-3 rounded-lg transition ${
                activeTab === 'create-post' ? 'bg-green-700' : 'hover:bg-green-800'
              }`}
            >
              ✍️ Create Post
            </button>
            <button
              onClick={() => {
                setActiveTab('messages');
                setSidebarOpen(false);
              }}
              className={`w-full text-left px-4 py-3 rounded-lg transition ${
                activeTab === 'messages' ? 'bg-green-700' : 'hover:bg-green-800'
              }`}
            >
              📬 Messages
            </button>
          </nav>
        </div>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between mb-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded bg-green-900 text-white"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <h2 className="text-xl font-bold text-green-800">
            {activeTab === 'create-post' ? 'Create Post' : 'Messages'}
          </h2>
          <div className="w-8"></div> {/* Spacer */}
        </div>

        {/* Create Post Tab */}
        {activeTab === 'create-post' && (
          <div>
            <h2 className="text-3xl font-bold text-green-800 mb-2">Create New Blog Post</h2>
            <p className="text-gray-600 mb-8">Write a new blog post for your community</p>

            <form onSubmit={handleAddPost} className="bg-white p-6 rounded-2xl shadow-lg space-y-6">
              <input
                placeholder="Post Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-4 border border-gray-300 rounded-xl"
                required
              />
              <textarea
                placeholder="Post Description / Excerpt"
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                rows="3"
                className="w-full p-4 border border-gray-300 rounded-xl"
                required
              />
              <input
                placeholder="Author Name"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full p-4 border border-gray-300 rounded-xl"
                required
              />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full p-4 border border-gray-300 rounded-xl"
                required
              />
              <input
                placeholder="Read Time (e.g. 5 min read)"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                className="w-full p-4 border border-gray-300 rounded-xl"
                required
              />
              <input
                placeholder="Tags (comma separated)"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full p-4 border border-gray-300 rounded-xl"
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  setImageFile(e.target.files[0]);
                  if (e.target.files[0]) {
                    setImageUrl(URL.createObjectURL(e.target.files[0]));
                  }
                }}
                className="w-full p-4 border border-gray-300 rounded-xl"
                required
              />
              {imageUrl && (
                <div className="mt-2">
                  <img src={imageUrl} alt="Preview" className="h-32 object-cover rounded" />
                </div>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 disabled:opacity-70"
              >
                {loading ? 'Uploading...' : '✅ Publish Post'}
              </button>
            </form>
          </div>
        )}

        {/* Messages Tab */}
        {activeTab === 'messages' && (
          <div>
            <h2 className="text-3xl font-bold text-green-800 mb-6">📬 Messages</h2>
            {messagesLoading ? (
              <p className="text-center py-4">Loading messages...</p>
            ) : messages.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Abhi tak koi message nahi aaya.</p>
            ) : (
              <div className="space-y-6">
                {messages.map(msg => (
                  <div
                    key={msg.id}
                    className="bg-white p-6 rounded-xl shadow border-l-6 border-blue-500"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">{msg.subject}</h3>
                        <p className="text-gray-600 mt-1">
                          From: <strong>{msg.name}</strong> ({msg.email})
                        </p>
                      </div>
                      <span className="text-xs px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
                        New
                      </span>
                    </div>
                    <p className="text-gray-800 mt-4">{msg.message}</p>
                    <p className="text-sm text-gray-500 mt-4">
                      {new Date(msg.timestamp?.seconds * 1000).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;