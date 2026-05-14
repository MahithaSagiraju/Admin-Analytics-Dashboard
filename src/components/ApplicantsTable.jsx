import React, { useState } from 'react';
import { FiEdit2, FiTrash2, FiDownload, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FiCheckCircle, FiXCircle, FiClock } from 'react-icons/fi';

const ApplicantsTable = ({ applicants, onApprove, onReject, onDelete, onDownload }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentApplicants = applicants.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(applicants.length / itemsPerPage);

  const getStatusBadge = (status) => {
    const badgeClasses = {
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: FiClock },
      approved: { bg: 'bg-green-100', text: 'text-green-800', icon: FiCheckCircle },
      rejected: { bg: 'bg-red-100', text: 'text-red-800', icon: FiXCircle },
    };

    const config = badgeClasses[status] || badgeClasses.pending;
    const IconComponent = config.icon;

    return (
      <div className={`flex items-center space-x-1 px-3 py-1 rounded-full ${config.bg} w-fit`}>
        <IconComponent size={14} className={config.text} />
        <span className={`text-xs font-semibold ${config.text}`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-100 shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
      {/* Table Header */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-gray-900 to-gray-800 border-b border-gray-700">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Name</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Applied Job</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Email</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Resume</th>
              <th className="px-6 py-4 text-center text-xs font-bold text-white uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {currentApplicants.length > 0 ? (
              currentApplicants.map((applicant) => (
                <tr key={applicant.id} className="hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 transition-all duration-200 border-b border-gray-100 last:border-0 group">
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-gray-900">{applicant.name}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-600">{applicant.appliedJob}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-600">{applicant.email}</p>
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(applicant.status)}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => onDownload(applicant.resume)}
                      className="flex items-center space-x-1 text-blue-600 hover:bg-blue-50 px-2 py-1 rounded transition-colors"
                    >
                      <FiDownload size={14} />
                      <span className="text-xs">{applicant.resume}</span>
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center items-center space-x-2">
                      {applicant.status === 'pending' && (
                        <>
                          <button
                            onClick={() => onApprove(applicant.id)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            title="Approve"
                          >
                            <FiCheckCircle size={16} />
                          </button>
                          <button
                            onClick={() => onReject(applicant.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Reject"
                          >
                            <FiXCircle size={16} />
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => onDelete(applicant.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center">
                  <p className="text-gray-500">No applicants found</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="bg-gradient-to-r from-gray-50 to-emerald-50 border-t border-gray-100 px-6 py-4 flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">
            Page <span className="font-bold text-primary">{currentPage}</span> of <span className="font-bold text-primary">{totalPages}</span>
          </span>
          <div className="flex space-x-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 text-gray-600 hover:bg-gradient-to-r hover:from-green-200 hover:to-emerald-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-110"
            >
              <FiChevronLeft size={18} />
            </button>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-2 text-gray-600 hover:bg-gradient-to-r hover:from-green-200 hover:to-emerald-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-110"
            >
              <FiChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicantsTable;
