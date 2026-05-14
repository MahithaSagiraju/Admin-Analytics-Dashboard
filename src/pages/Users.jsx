import React, { useEffect, useState } from 'react';
import { FiUser, FiShield, FiUsers } from 'react-icons/fi';
import { getUsers, getUserStats } from '../utils/localStorageHelper';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({ total: 0, jobseekers: 0, employers: 0 });

  useEffect(() => {
    setUsers(getUsers());
    setStats(getUserStats());
  }, []);

  return (
    <div className="space-y-8">
      <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-cyan-500">User management</p>
            <h1 className="mt-3 text-3xl font-bold text-slate-950">Manage your talent network</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
              Review active users, filter by role, and keep an eye on your team growth.
            </p>
          </div>
          <button className="inline-flex items-center justify-center rounded-3xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-950/20 hover:bg-slate-800 transition-colors">
            Invite new user
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
          <div className="flex items-center justify-between text-slate-600">
            <p className="text-sm font-semibold uppercase tracking-[0.3em]">Total</p>
            <FiUsers size={20} />
          </div>
          <p className="mt-4 text-4xl font-black text-slate-950">{stats.total}</p>
          <p className="mt-2 text-sm text-slate-500">All registered users in the portal.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
          <div className="flex items-center justify-between text-slate-600">
            <p className="text-sm font-semibold uppercase tracking-[0.3em]">Jobseekers</p>
            <FiUser size={20} />
          </div>
          <p className="mt-4 text-4xl font-black text-slate-950">{stats.jobseekers}</p>
          <p className="mt-2 text-sm text-slate-500">Candidates applying for roles.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
          <div className="flex items-center justify-between text-slate-600">
            <p className="text-sm font-semibold uppercase tracking-[0.3em]">Employers</p>
            <FiShield size={20} />
          </div>
          <p className="mt-4 text-4xl font-black text-slate-950">{stats.employers}</p>
          <p className="mt-2 text-sm text-slate-500">Companies hiring through CareerConnect.</p>
        </div>
      </div>

      <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/10">
        <div className="flex items-center justify-between pb-5">
          <div>
            <h2 className="text-2xl font-semibold text-slate-950">Recent users</h2>
            <p className="text-sm text-slate-500">Latest signups and active accounts.</p>
          </div>
          <span className="rounded-full bg-cyan-100 px-3 py-1 text-sm font-semibold text-cyan-700">Updated now</span>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 font-semibold text-slate-500 uppercase tracking-[0.16em]">Name</th>
                <th className="px-6 py-4 font-semibold text-slate-500 uppercase tracking-[0.16em]">Email</th>
                <th className="px-6 py-4 font-semibold text-slate-500 uppercase tracking-[0.16em]">Role</th>
                <th className="px-6 py-4 font-semibold text-slate-500 uppercase tracking-[0.16em]">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {users.slice(0, 8).map((user) => (
                <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{user.name}</td>
                  <td className="px-6 py-4 text-slate-500">{user.email}</td>
                  <td className="px-6 py-4 text-slate-500">{user.role}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${user.role === 'employer' ? 'bg-emerald-100 text-emerald-700' : 'bg-sky-100 text-sky-700'}`}>
                      {user.role}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;
