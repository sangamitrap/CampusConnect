import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Image, Video, Hash, Send } from 'lucide-react';
// Mock Firebase imports removed
import { useAuth } from '../contexts/AuthContext';

const CreatePost = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'general',
    tags: ''
  });
  const [media, setMedia] = useState(null);
  const [mediaPreview, setMediaPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { currentUser, userProfile } = useAuth();
  const navigate = useNavigate();

  const postTypes = [
    { value: 'general', label: 'General Post' },
    { value: 'project', label: 'Project Showcase' },
    { value: 'announcement', label: 'Announcement' },
    { value: 'opportunity', label: 'Opportunity' }
  ];

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleMediaChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setMedia(file);
      const reader = new FileReader();
      reader.onload = (e) => setMediaPreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const uploadMedia = async (file) => {
    const fileName = `posts/${Date.now()}_${file.name}`;
    const storageRef = ref(storage, fileName);
    await uploadBytes(storageRef, file);
    return await getDownloadURL(storageRef);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let mediaUrl = null;
      let mediaType = null;

      if (media) {
        mediaUrl = await uploadMedia(media);
        mediaType = media.type.startsWith('image/') ? 'image' : 'video';
      }

      const postData = {
        title: formData.title,
        description: formData.description,
        type: formData.type,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        mediaUrl,
        mediaType,
        authorId: currentUser.uid,
        authorName: userProfile?.name || 'Anonymous',
        authorYear: userProfile?.year || '',
        authorDepartment: userProfile?.department || '',
        likes: 0,
        comments: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      // Mock post creation - in real app this would save to database
      console.log('Post created:', postData);
      alert('Post created successfully! (Demo mode)');
      navigate('/');
    } catch (error) {
      setError('Failed to create post. Please try again.');
      console.error('Error creating post:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Create New Post</h2>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Post Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Post Type
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {postTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="What's your post about?"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Share more details..."
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              required
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tags
            </label>
            <div className="relative">
              <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="AI, Web Development, React (comma separated)"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Media Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Media (Optional)
            </label>
            <div className="flex space-x-4">
              <label className="flex-1 cursor-pointer">
                <div className="flex items-center justify-center px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 transition-colors">
                  <Image className="w-5 h-5 text-gray-400 mr-2" />
                  <span className="text-gray-600">Upload Image</span>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleMediaChange}
                  className="hidden"
                />
              </label>
              <label className="flex-1 cursor-pointer">
                <div className="flex items-center justify-center px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 transition-colors">
                  <Video className="w-5 h-5 text-gray-400 mr-2" />
                  <span className="text-gray-600">Upload Video</span>
                </div>
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleMediaChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Media Preview */}
          {mediaPreview && (
            <div className="rounded-lg overflow-hidden">
              {media?.type.startsWith('image/') ? (
                <img src={mediaPreview} alt="Preview" className="w-full h-48 object-cover" />
              ) : (
                <video src={mediaPreview} controls className="w-full h-48 object-cover" />
              )}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            <Send className="w-5 h-5" />
            <span>{loading ? 'Publishing...' : 'Publish Post'}</span>
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default CreatePost;