import React from 'react';
import { FiSettings, FiToggleRight, FiBell, FiShield, FiDatabase, FiHelpCircle } from 'react-icons/fi';

const Settings = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-2">Manage dashboard preferences and configurations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden">
            <nav className="divide-y divide-gray-200">
              <button className="w-full text-left px-6 py-4 hover:bg-gray-50 transition-colors border-l-4 border-primary text-primary font-medium flex items-center space-x-3">
                <FiSettings size={18} />
                <span>General</span>
              </button>
              <button className="w-full text-left px-6 py-4 hover:bg-gray-50 transition-colors text-gray-600 font-medium flex items-center space-x-3">
                <FiBell size={18} />
                <span>Notifications</span>
              </button>
              <button className="w-full text-left px-6 py-4 hover:bg-gray-50 transition-colors text-gray-600 font-medium flex items-center space-x-3">
                <FiShield size={18} />
                <span>Security</span>
              </button>
              <button className="w-full text-left px-6 py-4 hover:bg-gray-50 transition-colors text-gray-600 font-medium flex items-center space-x-3">
                <FiDatabase size={18} />
                <span>Data Management</span>
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* General Settings */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-card p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">General Settings</h2>
            
            <div className="space-y-6">
              {/* Theme Toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Dark Mode</p>
                  <p className="text-sm text-gray-500 mt-1">Toggle dark theme for dashboard</p>
                </div>
                <button className="relative inline-flex h-8 w-14 items-center rounded-full bg-gray-300">
                  <span className="inline-block h-6 w-6 transform rounded-full bg-white transition-transform duration-200 ml-1"></span>
                </button>
              </div>

              {/* Data Refresh */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <div>
                  <p className="font-medium text-gray-900">Auto Refresh</p>
                  <p className="text-sm text-gray-500 mt-1">Automatically refresh dashboard data</p>
                </div>
                <button className="relative inline-flex h-8 w-14 items-center rounded-full bg-primary">
                  <span className="inline-block h-6 w-6 transform rounded-full bg-white transition-transform duration-200 ml-7"></span>
                </button>
              </div>

              {/* Language Settings */}
              <div className="pt-6 border-t border-gray-200">
                <label className="font-medium text-gray-900 block mb-2">Language</label>
                <select className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>German</option>
                </select>
              </div>

              {/* Timezone */}
              <div className="pt-6 border-t border-gray-200">
                <label className="font-medium text-gray-900 block mb-2">Timezone</label>
                <select className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>UTC (GMT+0)</option>
                  <option>EST (GMT-5)</option>
                  <option>CST (GMT-6)</option>
                  <option>PST (GMT-8)</option>
                  <option>IST (GMT+5:30)</option>
                </select>
              </div>
            </div>

            <button className="mt-8 bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark transition-colors font-medium">
              Save Changes
            </button>
          </div>

          {/* Account Information */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-card p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Account Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className="font-medium text-gray-900 block mb-2">Full Name</label>
                <input
                  type="text"
                  defaultValue="Admin User"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="font-medium text-gray-900 block mb-2">Email Address</label>
                <input
                  type="email"
                  defaultValue="admin@careerconnect.com"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="font-medium text-gray-900 block mb-2">Role</label>
                <input
                  type="text"
                  defaultValue="Administrator"
                  disabled
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-gray-50 text-gray-500"
                />
              </div>
            </div>

            <button className="mt-6 bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark transition-colors font-medium">
              Update Profile
            </button>
          </div>

          {/* Danger Zone */}
          <div className="bg-red-50 rounded-xl border border-red-200 p-6">
            <h2 className="text-xl font-bold text-red-900 mb-4 flex items-center space-x-2">
              <FiShield size={20} />
              <span>Danger Zone</span>
            </h2>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-red-700 mb-3">
                  Clear all local storage data and reset the dashboard to default state
                </p>
                <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium">
                  Reset All Data
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Help Section */}
      <div className="bg-blue-50 rounded-xl border border-blue-200 p-6">
        <div className="flex items-start space-x-4">
          <FiHelpCircle className="text-blue-600 mt-1" size={24} />
          <div>
            <h3 className="font-bold text-blue-900">Need Help?</h3>
            <p className="text-sm text-blue-700 mt-1">
              For support and documentation, please visit our{' '}
              <a href="#" className="underline font-medium hover:text-blue-900">
                help center
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
