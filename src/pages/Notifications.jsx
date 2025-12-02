import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Users, Calendar, Bell, Check } from 'lucide-react';

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'like',
      title: 'Rahul Kumar liked your post',
      description: 'Smart Campus Navigation App',
      time: '2 minutes ago',
      read: false,
      avatar: 'RK'
    },
    {
      id: 2,
      type: 'comment',
      title: 'Priya Sharma commented on your project',
      description: 'Great work! Would love to collaborate.',
      time: '1 hour ago',
      read: false,
      avatar: 'PS'
    },
    {
      id: 3,
      type: 'project_invite',
      title: 'Vikram Singh invited you to join a project',
      description: 'Student Collaboration Platform',
      time: '3 hours ago',
      read: true,
      avatar: 'VS'
    },
    {
      id: 4,
      type: 'hackathon',
      title: 'SECE TechFest 2024 registration is now open',
      description: 'Register before March 10th to participate',
      time: '1 day ago',
      read: true,
      avatar: null
    },
    {
      id: 5,
      type: 'message',
      title: 'New message from Study Group',
      description: 'Meeting tomorrow at 3 PM',
      time: '2 days ago',
      read: true,
      avatar: 'SG'
    }
  ]);

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'like':
        return <Heart className="w-5 h-5 text-red-500" />;
      case 'comment':
        return <MessageCircle className="w-5 h-5 text-blue-500" />;
      case 'project_invite':
        return <Users className="w-5 h-5 text-green-500" />;
      case 'hackathon':
        return <Calendar className="w-5 h-5 text-purple-500" />;
      case 'message':
        return <MessageCircle className="w-5 h-5 text-blue-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Notifications</h2>
            {unreadCount > 0 && (
              <p className="text-gray-600 mt-1">
                You have {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
              </p>
            )}
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
            >
              <Check className="w-4 h-4" />
              <span>Mark all as read</span>
            </button>
          )}
        </div>
      </motion.div>

      {/* Notifications List */}
      <div className="space-y-2">
        {notifications.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card text-center py-12"
          >
            <div className="text-6xl mb-4">🔔</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No notifications yet</h3>
            <p className="text-gray-600">We'll notify you when something interesting happens!</p>
          </motion.div>
        ) : (
          notifications.map((notification, index) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => !notification.read && markAsRead(notification.id)}
              className={`card cursor-pointer transition-all duration-200 hover:shadow-lg ${
                !notification.read 
                  ? 'bg-blue-50 border-blue-200 hover:bg-blue-100' 
                  : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex items-start space-x-4">
                {/* Avatar or Icon */}
                <div className="flex-shrink-0">
                  {notification.avatar ? (
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">{notification.avatar}</span>
                    </div>
                  ) : (
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                      {getNotificationIcon(notification.type)}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className={`font-medium ${
                        !notification.read ? 'text-gray-900' : 'text-gray-700'
                      }`}>
                        {notification.title}
                      </p>
                      <p className="text-gray-600 text-sm mt-1">
                        {notification.description}
                      </p>
                      <p className="text-gray-500 text-xs mt-2">
                        {notification.time}
                      </p>
                    </div>
                    
                    {/* Unread indicator */}
                    {!notification.read && (
                      <div className="w-3 h-3 bg-blue-600 rounded-full flex-shrink-0 mt-1"></div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action buttons for specific notification types */}
              {notification.type === 'project_invite' && !notification.read && (
                <div className="flex items-center space-x-3 mt-4 pt-4 border-t border-gray-200">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                    Accept
                  </button>
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
                    Decline
                  </button>
                </div>
              )}
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;