import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config'; // ← yahan bhi
import { motion } from 'framer-motion';
import { Calendar, User, Heart, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const BlogPosts = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'posts'));
        const postsList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setPosts(postsList);
      } catch (err) {
        console.error("Posts load nahi ho saki", err);
      }
    };
    loadPosts();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <h1 className="text-4xl font-bold text-green-800 mb-4">Islamic Blog</h1>
        <p className="text-gray-600">Rohani guroor ke liye mashoor articles</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden group cursor-pointer"
          >
            <div className="relative overflow-hidden">
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm">
                  {post.tags[0] || "General"}
                </span>
              </div>
            </div>

            <div className="p-6">
              <h2 className="text-xl font-bold text-green-800 mb-3 group-hover:text-green-600 transition-colors">
                {post.title}
              </h2>
              <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>

              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1" /> {post.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" /> {post.date}
                  </div>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" /> {post.readTime}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center text-amber-600">
                  <Heart className="h-5 w-5 mr-1" /> {post.likes} likes
                </div>
                <Link to={`/blog/${post.id}`} className="flex items-center text-green-600 font-semibold hover:text-green-800 transition">
                  Read More
                  <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};

export default BlogPosts;