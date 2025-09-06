// src/pages/BlogPostDetail.jsx
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config'; // ← yahan bhi

const BlogPostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      const docRef = doc(db, 'posts', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setPost(docSnap.data());
      } else {
        setPost(null);
      }
    };
    fetchPost();
  }, [id]);

  if (!post) return <div className="text-center py-10">Loading post...</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <img src={post.image} alt={post.title} className="w-full h-64 object-cover rounded-xl mb-6 shadow" />
      <h1 className="text-3xl font-bold text-green-800 mb-4">{post.title}</h1>
      <p className="text-lg text-gray-700 leading-relaxed mb-6">{post.excerpt}</p>
      <div className="text-sm text-gray-500 border-t pt-4">
        <p>By: <span className="font-medium">{post.author}</span> • {post.date} • {post.readTime}</p>
        <p>Tags: <span className="text-green-600">{post.tags.join(', ')}</span></p>
      </div>
    </div>
  );
};

export default BlogPostDetail;