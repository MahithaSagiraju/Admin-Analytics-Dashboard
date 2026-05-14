import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FiHome,
  FiBriefcase,
  FiUsers,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiBarChart2,
  FiUser,
  FiStar,
} from 'react-icons/fi';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const handleLogout = () => {
    console.log('Logout clicked');
  };

  const menuItems = [
    { label: 'Dashboard', to: '/', icon: FiHome },
    { label: 'Jobs', to: '/jobs', icon: FiBriefcase },
    { label: 'Applicants', to: '/applicants', icon: FiUsers },
    { label: 'Analytics', to: '/analytics', icon: FiBarChart2 },
    { label: 'Users', to: '/users', icon: FiUser },
    { label: 'Settings', to: '/settings', icon: FiSettings },
  ];

  return (
    <>
      <div className="md:hidden fixed top-4 left-4 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 bg-primary text-white rounded-lg shadow-lg"
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white transition-transform duration-300 z-30 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-6 border-b border-white/10 bg-slate-950/95">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-black tracking-tight drop-shadow-lg">Career</h1>
              <p className="text-xs text-slate-400 mt-1 uppercase tracking-[0.38em] font-semibold">CONNECT</p>
            </div>
            <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 shadow-lg shadow-cyan-500/10">
              <FiStar size={20} className="text-white" />
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-4 leading-5">
            Modern hiring metrics and applicant management in one sleek workspace.
          </p>
        </div>

        <nav className="mt-8 px-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-4 py-3 rounded-2xl transition-all duration-300 font-medium ${
                    isActive
                      ? 'bg-white/10 text-white shadow-lg shadow-cyan-500/10 ring-1 ring-white/10'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                <Icon className="text-xl" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-auto px-4 pb-6 pt-4">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-4 shadow-inner shadow-slate-950/20">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400 mb-3">Premium</p>
            <h3 className="text-lg font-semibold text-white">Pro plan active</h3>
            <p className="text-sm text-slate-400 mt-2">Unlock team analytics, scheduled campaigns, and priority support.</p>
            <button className="mt-4 w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 hover:brightness-105 transition-all">
              Upgrade Plan
            </button>
          </div>

          <button
            onClick={handleLogout}
            className="mt-4 w-full flex items-center justify-center gap-2 rounded-2xl bg-red-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/10 hover:bg-red-500 transition-colors"
          >
            <FiLogOut />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
