import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const validateSeceEmail = (email) => {
    return email.endsWith('@sece.ac.in');
  };

  const signup = async (email, password, profileData) => {
    if (!validateSeceEmail(email)) {
      throw new Error('Only SECE students can access CampusConnect');
    }
    
    // Mock user creation
    const mockUser = {
      uid: 'user_' + Date.now(),
      email: email
    };
    
    const mockProfile = {
      ...profileData,
      email,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    // Store in localStorage
    localStorage.setItem('campusconnect_user', JSON.stringify(mockUser));
    localStorage.setItem('campusconnect_profile', JSON.stringify(mockProfile));
    
    setCurrentUser(mockUser);
    setUserProfile(mockProfile);
    
    return { user: mockUser };
  };

  const login = async (email, password) => {
    if (!validateSeceEmail(email)) {
      throw new Error('Only SECE students can access CampusConnect');
    }
    
    // Mock login - create demo user
    const mockUser = {
      uid: 'demo_user',
      email: email
    };
    
    const mockProfile = {
      name: 'Demo Student',
      email: email,
      department: 'Computer Science Engineering',
      year: '3rd Year',
      bio: 'Welcome to CampusConnect! This is a demo account.',
      skills: ['React', 'JavaScript', 'Firebase'],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    localStorage.setItem('campusconnect_user', JSON.stringify(mockUser));
    localStorage.setItem('campusconnect_profile', JSON.stringify(mockProfile));
    
    setCurrentUser(mockUser);
    setUserProfile(mockProfile);
    
    return { user: mockUser };
  };

  const logout = () => {
    localStorage.removeItem('campusconnect_user');
    localStorage.removeItem('campusconnect_profile');
    setCurrentUser(null);
    setUserProfile(null);
  };

  const fetchUserProfile = async (uid) => {
    const stored = localStorage.getItem('campusconnect_profile');
    if (stored) {
      setUserProfile(JSON.parse(stored));
    }
  };

  useEffect(() => {
    // Check for stored user on app load
    const storedUser = localStorage.getItem('campusconnect_user');
    const storedProfile = localStorage.getItem('campusconnect_profile');
    
    if (storedUser && storedProfile) {
      setCurrentUser(JSON.parse(storedUser));
      setUserProfile(JSON.parse(storedProfile));
    }
    
    setLoading(false);
  }, []);

  const value = {
    currentUser,
    userProfile,
    signup,
    login,
    logout,
    fetchUserProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};