import React, { useState, useEffect } from 'react';
import ChartsSection from '../components/ChartsSection';
import {
  getApplicationsPerJob,
  getJobsByCategory,
  getApplicationTrends,
  getJobStats,
  getApplicationStats,
  getUserStats,
} from '../utils/localStorageHelper';

const Analytics = () => {
  const [chartData, setChartData] = useState({
    applications: [],
    categories: [],
    trends: [],
  });

  const [stats, setStats] = useState({
    jobs: { total: 0, active: 0, inactive: 0, totalApplicants: 0 },
    applications: { total: 0, pending: 0, approved: 0, rejected: 0 },
    users: { total: 0, jobseekers: 0, employers: 0 },
  });

  useEffect(() => {
    // Load chart data
    setChartData({
      applications: getApplicationsPerJob(),
      categories: getJobsByCategory(),
      trends: getApplicationTrends(),
    });

    // Load stats
    setStats({
      jobs: getJobStats(),
      applications: getApplicationStats(),
      users: getUserStats(),
    });
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Analytics Dashboard</h1>
        <p className="text-gray-600 mt-2 font-medium">Deep dive into detailed insights and statistics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Jobs Metrics */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl border border-blue-100 shadow-lg hover:shadow-xl p-6 transition-all hover:scale-105 group">
          <h3 className="text-lg font-bold text-blue-900 mb-6 group-hover:text-blue-600 transition-colors">📊 Job Statistics</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Jobs</span>
              <span className="text-2xl font-bold text-blue-600">{stats.jobs.total}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Active Jobs</span>
              <span className="text-2xl font-bold text-green-600">{stats.jobs.active}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Inactive Jobs</span>
              <span className="text-2xl font-bold text-orange-600">{stats.jobs.inactive}</span>
            </div>
            <div className="border-t border-gray-200 pt-3 flex justify-between items-center">
              <span className="text-gray-600">Total Applicants</span>
              <span className="text-2xl font-bold text-purple-600">{stats.jobs.totalApplicants}</span>
            </div>
          </div>
        </div>

        {/* Applications Metrics */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-100 shadow-lg hover:shadow-xl p-6 transition-all hover:scale-105 group">
          <h3 className="text-lg font-bold text-green-900 mb-6 group-hover:text-green-600 transition-colors">📈 Application Statistics</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Applications</span>
              <span className="text-2xl font-bold text-blue-600">{stats.applications.total}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Pending</span>
              <span className="text-2xl font-bold text-yellow-600">{stats.applications.pending}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Approved</span>
              <span className="text-2xl font-bold text-green-600">{stats.applications.approved}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Rejected</span>
              <span className="text-2xl font-bold text-red-600">{stats.applications.rejected}</span>
            </div>
          </div>
        </div>

        {/* User Metrics */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-100 shadow-lg hover:shadow-xl p-6 transition-all hover:scale-105 group">
          <h3 className="text-lg font-bold text-purple-900 mb-6 group-hover:text-purple-600 transition-colors">👥 User Statistics</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Users</span>
              <span className="text-2xl font-bold text-blue-600">{stats.users.total}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Job Seekers</span>
              <span className="text-2xl font-bold text-green-600">{stats.users.jobseekers}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Employers</span>
              <span className="text-2xl font-bold text-purple-600">{stats.users.employers}</span>
            </div>
            <div className="border-t border-gray-200 pt-3">
              <p className="text-sm text-gray-500">Admin users not included</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <ChartsSection
        applicationsData={chartData.applications}
        categoriesData={chartData.categories}
        trendsData={chartData.trends}
      />

      {/* Additional Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Approval Rate */}
        <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-100 shadow-xl hover:shadow-2xl p-6 transition-all group">
          <h3 className="text-lg font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6">✅ Approval Rate</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Approved Applications</span>
                <span className="text-sm font-semibold text-green-600">
                  {stats.applications.total > 0
                    ? ((stats.applications.approved / stats.applications.total) * 100).toFixed(1)
                    : 0}
                  %
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-600 h-2 rounded-full"
                  style={{
                    width: `${stats.applications.total > 0
                      ? (stats.applications.approved / stats.applications.total) * 100
                      : 0}%`,
                  }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Pending Applications</span>
                <span className="text-sm font-semibold text-yellow-600">
                  {stats.applications.total > 0
                    ? ((stats.applications.pending / stats.applications.total) * 100).toFixed(1)
                    : 0}
                  %
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-yellow-600 h-2 rounded-full"
                  style={{
                    width: `${stats.applications.total > 0
                      ? (stats.applications.pending / stats.applications.total) * 100
                      : 0}%`,
                  }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Rejected Applications</span>
                <span className="text-sm font-semibold text-red-600">
                  {stats.applications.total > 0
                    ? ((stats.applications.rejected / stats.applications.total) * 100).toFixed(1)
                    : 0}
                  %
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-red-600 h-2 rounded-full"
                  style={{
                    width: `${stats.applications.total > 0
                      ? (stats.applications.rejected / stats.applications.total) * 100
                      : 0}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Active vs Inactive */}
        <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-100 shadow-xl hover:shadow-2xl p-6 transition-all group">
          <h3 className="text-lg font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6">🎯 Job Status Overview</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Active Jobs</span>
                <span className="text-sm font-semibold text-green-600">
                  {stats.jobs.total > 0
                    ? ((stats.jobs.active / stats.jobs.total) * 100).toFixed(1)
                    : 0}
                  %
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-600 h-2 rounded-full"
                  style={{
                    width: `${stats.jobs.total > 0
                      ? (stats.jobs.active / stats.jobs.total) * 100
                      : 0}%`,
                  }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Inactive Jobs</span>
                <span className="text-sm font-semibold text-orange-600">
                  {stats.jobs.total > 0
                    ? ((stats.jobs.inactive / stats.jobs.total) * 100).toFixed(1)
                    : 0}
                  %
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-orange-600 h-2 rounded-full"
                  style={{
                    width: `${stats.jobs.total > 0
                      ? (stats.jobs.inactive / stats.jobs.total) * 100
                      : 0}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
