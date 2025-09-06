// src/components/AdminDashboard.jsx

import { useState } from 'react';
import { collection, addDoc, getDocs } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebase/config';
import { useNavigate } from 'react-router-dom';

// Import CreatePostTab
import CreatePostTab from './CreatePostTab'; // ✅ Ye line add karein
import MessagesTab from './MessagesTab'; // ✅ Yeh bhi

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('create-post');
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
      
      // ✅ Form Reset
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

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-green-900 text-white p-6">
        <h1 className="text-2xl font-bold mb-8">Admin Panel</h1>
        <nav className="space-y-4">
          <button
            onClick={() => setActiveTab('create-post')}
            className={`w-full text-left px-4 py-3 rounded-lg transition ${
              activeTab === 'create-post' ? 'bg-green-700' : 'hover:bg-green-800'
            }`}
          >
            ✍️ Create Post
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            className={`w-full text-left px-4 py-3 rounded-lg transition ${
              activeTab === 'messages' ? 'bg-green-700' : 'hover:bg-green-800'
            }`}
          >
            📬 Messages
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        {activeTab === 'create-post' && (
          <CreatePostTab
            title={title}
            setTitle={setTitle}
            excerpt={excerpt}
            setExcerpt={setExcerpt}
            author={author}
            setAuthor={setAuthor}
            date={date}
            setDate={setDate}
            readTime={readTime}
            setReadTime={setReadTime}
            tags={tags}
            setTags={setTags}
            imageFile={imageFile}
            setImageFile={setImageFile}
            imageUrl={imageUrl}
            setImageUrl={setImageUrl}
            loading={loading}
            onSubmit={handleAddPost}
          />
        )}

        {activeTab === 'messages' && <MessagesTab />}
      </div>
    </div>
  );
};

export default AdminDashboard;