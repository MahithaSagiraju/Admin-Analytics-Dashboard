import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiHome,
  FiBriefcase,
  FiUsers,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiBarChart2,
} from 'react-icons/fi';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const handleLogout = () => {
    // Handle logout logic
    console.log('Logout clicked');
  };

  return (
    <>
      {/* Mobile menu button */}
      <div className="md:hidden fixed top-4 left-4 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 bg-primary text-white rounded-lg"
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white transition-transform duration-300 z-30 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-700 bg-gradient-to-r from-primary to-primary-dark">
          
          <h1 className="text-3xl font-black text-white drop-shadow-lg">CC</h1>
          <p className="text-xs text-gray-200 mt-2 font-semibold tracking-widest">CAREERCONNECT</p>
        </div>

        {/* Navigation Menu */}
        <nav className="mt-8 px-4 space-y-2">
          <Link
            to="/"
            className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-primary hover:to-primary-dark hover:shadow-lg transition-all duration-300 group font-medium text-gray-300 hover:text-white transform hover:scale-105"
            onClick={() => setIsOpen(false)}
          >
            <FiHome className="text-xl group-hover:text-white transition-colors" />
            <span>Dashboard</span>
          </Link>

          <Link
            to="/jobs"
            className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-500 hover:shadow-lg transition-all duration-300 group font-medium text-gray-300 hover:text-white transform hover:scale-105"
            onClick={() => setIsOpen(false)}
          >
            <FiBriefcase className="text-xl group-hover:text-white transition-colors" />
            <span>Jobs</span>
          </Link>

          <Link
            to="/applicants"
            className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-green-500 hover:to-emerald-500 hover:shadow-lg transition-all duration-300 group font-medium text-gray-300 hover:text-white transform hover:scale-105"
            onClick={() => setIsOpen(false)}
          >
            <FiUsers className="text-xl group-hover:text-white transition-colors" />
            <span>Applicants</span>
          </Link>

          <Link
            to="/analytics"
            className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:shadow-lg transition-all duration-300 group font-medium text-gray-300 hover:text-white transform hover:scale-105"
            onClick={() => setIsOpen(false)}
          >
            <FiBarChart2 className="text-xl group-hover:text-white transition-colors" />
            <span>Analytics</span>
          </Link>

          <Link
            to="/settings"
            className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-orange-500 hover:to-red-500 hover:shadow-lg transition-all duration-300 group font-medium text-gray-300 hover:text-white transform hover:scale-105"
            onClick={() => setIsOpen(false)}
          >
            <FiSettings className="text-xl group-hover:text-white transition-colors" />
            <span>Settings</span>
          </Link>
        </nav>

        {/* Logout Button */}
        <div className="absolute bottom-6 left-0 right-0 px-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 bg-red-600 hover:bg-red-700 rounded-lg transition-colors duration-200 text-white"
          >
            <FiLogOut className="text-lg" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
