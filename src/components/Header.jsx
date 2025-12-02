import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Calendar, Megaphone } from 'lucide-react';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/20">
      <div className="max-w-4xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">CC</span>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              CampusConnect
            </h1>
          </div>

          {/* Shortcut Icons */}
          <div className="flex items-center space-x-4">
            <Link 
              to="/explore" 
              className="p-2 rounded-lg glass hover:bg-white/30 transition-all duration-200 group"
              title="Team Finder"
            >
              <Users className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
            </Link>
            <Link 
              to="/explore?filter=hackathons" 
              className="p-2 rounded-lg glass hover:bg-white/30 transition-all duration-200 group"
              title="Hackathons"
            >
              <Calendar className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
            </Link>
            <Link 
              to="/?filter=announcements" 
              className="p-2 rounded-lg glass hover:bg-white/30 transition-all duration-200 group"
              title="Announcements"
            >
              <Megaphone className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;