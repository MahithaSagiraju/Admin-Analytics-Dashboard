import React, { useState } from 'react';
import ThemeToggle from './ThemeToggle';
import {
  FiBell,
  FiSearch,
  FiChevronDown,
  FiLogOut,
} from 'react-icons/fi';

const Navbar = () => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleLogout = () => {
    console.log('Logout from navbar');
  };

  return (
    <nav className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-slate-200 shadow-sm">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between py-4">
          <div className="flex items-center gap-3 md:flex-1">
            <div className="relative w-full max-w-xl">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search jobs, applicants, analytics..."
                className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent bg-slate-50 text-slate-700 shadow-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 justify-end">
            <ThemeToggle />
            <button className="relative inline-flex items-center justify-center p-3 rounded-2xl bg-slate-50 text-slate-600 hover:text-slate-900 shadow-sm hover:shadow-lg transition-all duration-200">
              <FiBell size={20} />
              <span className="absolute top-2 right-2 inline-flex h-2 w-2 rounded-full bg-rose-500 shadow-[0_0_0_6px_rgba(248,113,113,0.15)]"></span>
            </button>

            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-2 shadow-sm hover:shadow-lg transition-all duration-200"
              >
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 grid place-items-center text-white font-semibold">A</div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-semibold text-slate-900">Admin</p>
                  <p className="text-xs text-slate-500">careerconnect.com</p>
                </div>
                <FiChevronDown
                  size={18}
                  className={`text-slate-500 transition-transform duration-200 ${showProfileMenu ? 'rotate-180' : ''}`}
                />
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 rounded-3xl border border-slate-200 bg-white p-3 shadow-2xl">
                  <div className="pb-3 border-b border-slate-200">
                    <p className="text-sm font-semibold text-slate-900">Admin User</p>
                    <p className="text-xs text-slate-500">admin@careerconnect.com</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-rose-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-rose-400 transition-colors"
                  >
                    <FiLogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
