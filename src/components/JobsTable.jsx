import React, { useState } from 'react';
import { FiEdit2, FiTrash2, FiEye, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const JobsTable = ({ jobs, onEdit, onDelete, onView }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentJobs = jobs.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(jobs.length / itemsPerPage);

  const getStatusBadge = (status) => {
    const statusClasses = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
    };
    return statusClasses[status] || 'bg-gray-100 text-gray-800';
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Frontend': 'bg-blue-100 text-blue-800',
      'Backend': 'bg-purple-100 text-purple-800',
      'Full Stack': 'bg-pink-100 text-pink-800',
      'AI/ML': 'bg-green-100 text-green-800',
      'UI/UX': 'bg-orange-100 text-orange-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-100 shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
      {/* Table Header */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-gray-900 to-gray-800 border-b border-gray-700">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Job Title</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Company</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Category</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-center text-xs font-bold text-white uppercase tracking-wider">Applicants</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Posted Date</th>
              <th className="px-6 py-4 text-center text-xs font-bold text-white uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {currentJobs.length > 0 ? (
              currentJobs.map((job) => (
                <tr key={job.id} className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 transition-all duration-200 border-b border-gray-100 last:border-0 group">
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-gray-900">{job.title}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-600">{job.company}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getCategoryColor(job.category)}`}>
                      {job.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusBadge(job.status)}`}>
                      {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-sm font-semibold text-gray-900">{job.applicants}</span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-600">{new Date(job.postedDate).toLocaleDateString()}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center items-center space-x-3">
                      <button
                        onClick={() => onView(job)}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-all duration-200 hover:scale-110 group/btn"
                        title="View"
                      >
                        <FiEye size={16} className="group-hover/btn:text-blue-700" />
                      </button>
                      <button
                        onClick={() => onEdit(job)}
                        className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-all duration-200 hover:scale-110 group/btn"
                        title="Edit"
                      >
                        <FiEdit2 size={16} className="group-hover/btn:text-green-700" />
                      </button>
                      <button
                        onClick={() => onDelete(job.id)}
                        className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all duration-200 hover:scale-110 group/btn"
                        title="Delete"
                      >
                        <FiTrash2 size={16} className="group-hover/btn:text-red-700" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="px-6 py-12 text-center">
                  <p className="text-gray-500">No jobs found</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="bg-gradient-to-r from-gray-50 to-blue-50 border-t border-gray-100 px-6 py-4 flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">
            Page <span className="font-bold text-primary">{currentPage}</span> of <span className="font-bold text-primary">{totalPages}</span>
          </span>
          <div className="flex space-x-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 text-gray-600 hover:bg-gradient-to-r hover:from-blue-200 hover:to-cyan-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-110"
            >
              <FiChevronLeft size={18} />
            </button>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-2 text-gray-600 hover:bg-gradient-to-r hover:from-blue-200 hover:to-cyan-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-110"
            >
              <FiChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobsTable;
