import React from 'react';

const StatCard = ({ icon: Icon, label, value, change, color = 'primary' }) => {
  const colorClasses = {
    primary: 'bg-blue-50 text-blue-600',
    green: 'bg-emerald-50 text-emerald-600',
    purple: 'bg-violet-50 text-violet-600',
    orange: 'bg-orange-50 text-orange-600',
  };

  const barClasses = {
    primary: 'bg-blue-500',
    green: 'bg-emerald-500',
    purple: 'bg-violet-500',
    orange: 'bg-orange-500',
  };

  const sparkline = [18, 24, 16, 28, 22];
  const changeColor = change >= 0 ? 'text-emerald-600' : 'text-rose-600';

  return (
    <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-card transition-transform duration-300 hover:-translate-y-1 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 opacity-90"></div>
      <div className="relative z-10">
        <div className={`${colorClasses[color]} inline-flex items-center justify-center rounded-3xl p-4 shadow-sm mb-5`}>
          <Icon size={24} />
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400 mb-2">{label}</p>
        <p className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">{value.toLocaleString()}</p>

        <div className="flex items-center justify-between gap-4">
          {change !== undefined ? (
            <div className={`rounded-2xl px-3 py-2 text-sm font-semibold ${changeColor} ${change >= 0 ? 'bg-emerald-100/80 dark:bg-emerald-900/20' : 'bg-rose-100/80 dark:bg-rose-900/20'}`}>
              {change >= 0 ? '↑' : '↓'} {Math.abs(change)}%
            </div>
          ) : (
            <div className="h-8" />
          )}
          <span className="text-xs text-slate-400 dark:text-slate-500">vs last month</span>
        </div>

        <div className="mt-5 flex items-end gap-1 h-12">
          {sparkline.map((height, index) => (
            <div
              key={index}
              className={`w-1.5 rounded-full ${barClasses[color]}`}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
