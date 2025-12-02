import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import PostCard from '../components/PostCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Mock posts data
    const mockPosts = [
      {
        id: '1',
        title: 'Smart Campus Navigation App',
        description: 'An AI-powered mobile app to help students navigate the campus efficiently. Looking for team members with React Native and AI/ML experience.',
        type: 'project',
        tags: ['React Native', 'AI/ML', 'Firebase'],
        authorName: 'Arjun Patel',
        authorYear: '3rd Year',
        authorDepartment: 'Computer Science Engineering',
        likes: 15,
        comments: 8,
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
      },
      {
        id: '2',
        title: 'SECE TechFest 2024 Registration Open!',
        description: '48-hour hackathon focusing on sustainable technology solutions. Register before March 10th. Prize pool: ₹50,000',
        type: 'announcement',
        tags: ['Hackathon', 'Competition', 'Tech'],
        authorName: 'College Admin',
        authorYear: 'Faculty',
        authorDepartment: 'Administration',
        likes: 42,
        comments: 15,
        createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000) // 6 hours ago
      },
      {
        id: '3',
        title: 'IoT-based Smart Classroom Project',
        description: 'Completed project on automated classroom management using IoT sensors. Check out our demo and source code!',
        type: 'project',
        tags: ['IoT', 'Arduino', 'Python'],
        authorName: 'Sneha Reddy',
        authorYear: '4th Year',
        authorDepartment: 'Electronics and Communication Engineering',
        likes: 28,
        comments: 12,
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000) // 1 day ago
      }
    ];
    
    setPosts(mockPosts);
    setLoading(false);
  }, []);

  const filteredPosts = posts.filter(post => {
    if (filter === 'all') return true;
    if (filter === 'projects') return post.type === 'project';
    if (filter === 'announcements') return post.type === 'announcement';
    return true;
  });

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Welcome to CampusConnect! 👋
        </h2>
        <p className="text-gray-600">
          Discover projects, connect with peers, and stay updated with campus activities.
        </p>
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {[
          { key: 'all', label: 'All Posts' },
          { key: 'projects', label: 'Projects' },
          { key: 'announcements', label: 'Announcements' }
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all duration-200 ${
              filter === key
                ? 'bg-blue-600 text-white shadow-lg'
                : 'glass hover:bg-white/30 text-gray-700'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Posts Feed */}
      <div className="space-y-4">
        {filteredPosts.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card text-center py-12"
          >
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No posts yet</h3>
            <p className="text-gray-600">Be the first to share something with the community!</p>
          </motion.div>
        ) : (
          filteredPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <PostCard post={post} />
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default Home;