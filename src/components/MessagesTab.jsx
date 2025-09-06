// src/components/MessagesTab.jsx

import { useEffect, useState } from 'react';
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';
import { db } from '../firebase/config';

const MessagesTab = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Messages load karein
  const loadMessages = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, 'messages'));
      const msgs = querySnapshot.docs
        .map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
        .sort((a, b) => (b.timestamp?.seconds || 0) - (a.timestamp?.seconds || 0)); // Newest first
      setMessages(msgs);
    } catch (err) {
      console.error("Error loading messages:", err);
    } finally {
      setLoading(false);
    }
  };

  // Mark as Read
  const markAsRead = async (id) => {
    const msgRef = doc(db, 'messages', id);
    await updateDoc(msgRef, { read: true });
    setMessages(prev => prev.map(m => m.id === id ? { ...m, read: true } : m));
  };

  useEffect(() => {
    loadMessages();
  }, []);

  if (loading) return <p className="text-center py-4">Loading messages...</p>;

  return (
    <div>
      <h2 className="text-3xl font-bold text-green-800 mb-6">📬 Messages</h2>

      {messages.length === 0 ? (
        <p className="text-gray-500 text-center py-8">Abhi tak koi message nahi aaya.</p>
      ) : (
        <div className="space-y-6">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`bg-white p-6 rounded-xl shadow border-l-6 ${
                msg.read ? 'border-green-500 bg-green-50' : 'border-blue-500 bg-blue-50'
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{msg.subject}</h3>
                  <p className="text-gray-600 mt-1">
                    From: <strong>{msg.name}</strong> ({msg.email})
                  </p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full ${
                  msg.read ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                }`}>
                  {msg.read ? 'Read' : 'New'}
                </span>
              </div>

              <p className="text-gray-800 mt-4 whitespace-pre-wrap">{msg.message}</p>

              <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
                <span>
                  {new Date(msg.timestamp?.seconds * 1000).toLocaleString()}
                </span>
                {!msg.read && (
                  <button
                    onClick={() => markAsRead(msg.id)}
                    className="text-green-600 hover:text-green-800 font-medium"
                  >
                    Mark as Read
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MessagesTab;