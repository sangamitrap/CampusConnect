import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Users, Calendar, Code, Zap } from 'lucide-react';

const Explore = () => {
  const [activeTab, setActiveTab] = useState('projects');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    department: 'all',
    year: 'all',
    technology: 'all',
    lookingForMembers: 'all'
  });

  const projects = [
    {
      id: 1,
      title: 'Smart Campus Navigation App',
      description: 'An AI-powered mobile app to help students navigate the campus efficiently.',
      author: 'Arjun Patel',
      department: 'Computer Science Engineering',
      year: '3rd Year',
      technologies: ['React Native', 'AI/ML', 'Firebase'],
      lookingForMembers: true,
      membersNeeded: 2,
      status: 'ongoing',
      image: null
    },
    {
      id: 2,
      title: 'IoT-based Smart Classroom',
      description: 'Automated classroom management system using IoT sensors.',
      author: 'Sneha Reddy',
      department: 'Electronics and Communication Engineering',
      year: '4th Year',
      technologies: ['IoT', 'Arduino', 'Python'],
      lookingForMembers: false,
      status: 'completed',
      image: null
    },
    {
      id: 3,
      title: 'Student Collaboration Platform',
      description: 'A web platform for students to collaborate on projects and share resources.',
      author: 'Vikram Singh',
      department: 'Information Technology',
      year: '2nd Year',
      technologies: ['React', 'Node.js', 'MongoDB'],
      lookingForMembers: true,
      membersNeeded: 3,
      status: 'ongoing',
      image: null
    }
  ];

  const hackathons = [
    {
      id: 1,
      title: 'SECE TechFest 2024',
      description: '48-hour hackathon focusing on sustainable technology solutions.',
      date: '2024-03-15',
      registrationDeadline: '2024-03-10',
      prizes: '₹50,000',
      participants: 120,
      status: 'upcoming'
    },
    {
      id: 2,
      title: 'AI Innovation Challenge',
      description: 'Build AI solutions for real-world problems.',
      date: '2024-04-20',
      registrationDeadline: '2024-04-15',
      prizes: '₹75,000',
      participants: 85,
      status: 'upcoming'
    }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filters.department === 'all' || project.department === filters.department;
    const matchesYear = filters.year === 'all' || project.year === filters.year;
    const matchesTechnology = filters.technology === 'all' || 
                             project.technologies.some(tech => tech.toLowerCase().includes(filters.technology.toLowerCase()));
    const matchesLookingForMembers = filters.lookingForMembers === 'all' || 
                                   (filters.lookingForMembers === 'yes' && project.lookingForMembers) ||
                                   (filters.lookingForMembers === 'no' && !project.lookingForMembers);

    return matchesSearch && matchesDepartment && matchesYear && matchesTechnology && matchesLookingForMembers;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Explore & Connect</h2>
        
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search projects, hackathons, or opportunities..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
          {[
            { key: 'projects', label: 'Projects', icon: Code },
            { key: 'hackathons', label: 'Hackathons', icon: Zap },
            { key: 'opportunities', label: 'Opportunities', icon: Users }
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md font-medium transition-all duration-200 ${
                activeTab === key
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Filters */}
      {activeTab === 'projects' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h3 className="font-semibold text-gray-900">Filters</h3>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <select
              value={filters.department}
              onChange={(e) => setFilters(prev => ({ ...prev, department: e.target.value }))}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Departments</option>
              <option value="Computer Science Engineering">CSE</option>
              <option value="Electronics and Communication Engineering">ECE</option>
              <option value="Information Technology">IT</option>
            </select>

            <select
              value={filters.year}
              onChange={(e) => setFilters(prev => ({ ...prev, year: e.target.value }))}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Years</option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
            </select>

            <select
              value={filters.technology}
              onChange={(e) => setFilters(prev => ({ ...prev, technology: e.target.value }))}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Technologies</option>
              <option value="react">React</option>
              <option value="python">Python</option>
              <option value="ai">AI/ML</option>
              <option value="iot">IoT</option>
            </select>

            <select
              value={filters.lookingForMembers}
              onChange={(e) => setFilters(prev => ({ ...prev, lookingForMembers: e.target.value }))}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Projects</option>
              <option value="yes">Looking for Members</option>
              <option value="no">Team Complete</option>
            </select>
          </div>
        </motion.div>
      )}

      {/* Content */}
      <div className="space-y-4">
        {activeTab === 'projects' && (
          <>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{project.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        project.status === 'ongoing' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {project.status}
                      </span>
                      {project.lookingForMembers && (
                        <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-medium">
                          Looking for {project.membersNeeded} members
                        </span>
                      )}
                    </div>
                    <p className="text-gray-700 mb-3">{project.description}</p>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                      <span>By {project.author}</span>
                      <span>•</span>
                      <span>{project.year}</span>
                      <span>•</span>
                      <span>{project.department}</span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <span 
                          key={index}
                          className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-md font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium">
                    <Users className="w-4 h-4" />
                    <span>View Details</span>
                  </button>
                  {project.lookingForMembers && (
                    <button className="btn-primary">
                      Join Project
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </>
        )}

        {activeTab === 'hackathons' && (
          <>
            {hackathons.map((hackathon, index) => (
              <motion.div
                key={hackathon.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{hackathon.title}</h3>
                    <p className="text-gray-700 mb-3">{hackathon.description}</p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Date:</span>
                        <p className="font-medium">{new Date(hackathon.date).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Registration:</span>
                        <p className="font-medium">{new Date(hackathon.registrationDeadline).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Prize Pool:</span>
                        <p className="font-medium text-green-600">{hackathon.prizes}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Participants:</span>
                        <p className="font-medium">{hackathon.participants}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium">
                    <Calendar className="w-4 h-4" />
                    <span>View Details</span>
                  </button>
                  <button className="btn-primary">
                    Register Now
                  </button>
                </div>
              </motion.div>
            ))}
          </>
        )}

        {activeTab === 'opportunities' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card text-center py-12"
          >
            <div className="text-6xl mb-4">🚀</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Opportunities Coming Soon</h3>
            <p className="text-gray-600">We're working on bringing you internship and job opportunities!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Explore;