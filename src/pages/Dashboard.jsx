import React, { useEffect, useState } from 'react';
import {
  FiBriefcase,
  FiUsers,
  FiCheckCircle,
  FiTrendingUp,
} from 'react-icons/fi';
import StatCard from '../components/StatCard';
import ChartsSection from '../components/ChartsSection';
import { getJobs, getApplicants, getUsers } from '../utils/localStorageHelper';
import {
  getApplicationsPerJob,
  getJobsByCategory,
  getApplicationTrends,
} from '../utils/localStorageHelper';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalJobs: 0,
    totalApplications: 0,
    totalUsers: 0,
    activeJobs: 0,
  });

  const [chartData, setChartData] = useState({
    applications: [],
    categories: [],
    trends: [],
  });

  useEffect(() => {
    // Fetch all data
    const jobs = getJobs();
    const applicants = getApplicants();
    const users = getUsers();

    // Calculate stats
    setStats({
      totalJobs: jobs.length,
      totalApplications: applicants.length,
      totalUsers: users.length,
      activeJobs: jobs.filter(job => job.status === 'active').length,
    });

    // Prepare chart data
    setChartData({
      applications: getApplicationsPerJob(),
      categories: getJobsByCategory(),
      trends: getApplicationTrends(),
    });
  }, []);

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-[1.8fr_1fr]">
        <div className="rounded-[32px] bg-gradient-to-r from-slate-900 via-slate-800 to-slate-950 p-8 text-white shadow-2xl shadow-slate-900/40">
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-200/80">Live dashboard</p>
              <h1 className="mt-4 text-4xl font-black tracking-tight">Welcome back, Admin! 👋</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">Track hiring activity, discover high-performing jobs, and manage applicants from a single beautiful workspace.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white/5 border border-white/10 p-5 shadow-lg shadow-slate-950/10">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Open roles</p>
                <p className="mt-4 text-3xl font-bold">{stats.totalJobs}</p>
                <p className="mt-2 text-sm text-slate-300">{stats.activeJobs} active jobs right now.</p>
              </div>
              <div className="rounded-3xl bg-white/5 border border-white/10 p-5 shadow-lg shadow-slate-950/10">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Candidate flow</p>
                <p className="mt-4 text-3xl font-bold">{stats.totalApplications}</p>
                <p className="mt-2 text-sm text-slate-300">Applicants in the pipeline today.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[32px] bg-white border border-slate-200 p-6 shadow-xl shadow-slate-200/10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-[0.3em]">Growth</p>
              <h2 className="mt-3 text-2xl font-bold text-slate-950">+14.6%</h2>
            </div>
            <div className="inline-flex rounded-3xl bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-700">
              Week performance
            </div>
          </div>
          <p className="mt-5 text-sm text-slate-500">Conversion rate continues to improve with stronger applications arriving for your top roles.</p>
          <div className="mt-6 grid gap-4">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">New users</p>
              <p className="mt-3 text-xl font-semibold text-slate-900">{stats.totalUsers}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Active roles</p>
              <p className="mt-3 text-xl font-semibold text-slate-900">{stats.activeJobs}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard
          icon={FiBriefcase}
          label="Total Jobs"
          value={stats.totalJobs}
          change={12}
          color="primary"
        />
        <StatCard
          icon={FiCheckCircle}
          label="Active Jobs"
          value={stats.activeJobs}
          change={8}
          color="green"
        />
        <StatCard
          icon={FiUsers}
          label="Total Applications"
          value={stats.totalApplications}
          change={15}
          color="purple"
        />
        <StatCard
          icon={FiTrendingUp}
          label="Total Users"
          value={stats.totalUsers}
          change={5}
          color="orange"
        />
      </div>

      <ChartsSection
        applicationsData={chartData.applications}
        categoriesData={chartData.categories}
        trendsData={chartData.trends}
      />

      <div className="bg-white rounded-[32px] border border-slate-200 shadow-xl p-6">
        <h3 className="text-2xl font-bold text-slate-950 mb-6">Recent Activity</h3>
        <div className="space-y-4">
          <div className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
                <FiBriefcase size={20} />
              </div>
              <div>
                <p className="font-semibold text-slate-900">New job posted</p>
                <p className="text-sm text-slate-500">Senior React Developer - Tech Corp</p>
              </div>
            </div>
            <span className="text-sm text-slate-400">2 hours ago</span>
          </div>

          <div className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-500 to-lime-500 text-white">
                <FiUsers size={20} />
              </div>
              <div>
                <p className="font-semibold text-slate-900">New application</p>
                <p className="text-sm text-slate-500">John Smith applied for Senior React Developer</p>
              </div>
            </div>
            <span className="text-sm text-slate-400">4 hours ago</span>
          </div>

          <div className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white">
                <FiCheckCircle size={20} />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Application approved</p>
                <p className="text-sm text-slate-500">Sarah Johnson approved for Full Stack Developer</p>
              </div>
            </div>
            <span className="text-sm text-slate-400">1 day ago</span>
          </div>

          <div className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 text-white">
                <FiTrendingUp size={20} />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Weekly report generated</p>
                <p className="text-sm text-slate-500">Check analytics for detailed insights</p>
              </div>
            </div>
            <span className="text-sm text-slate-400">3 days ago</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
