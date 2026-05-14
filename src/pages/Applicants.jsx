import React, { useState, useEffect } from 'react';
import { FiAlertCircle } from 'react-icons/fi';
import ApplicantsTable from '../components/ApplicantsTable';
import SearchFilter from '../components/SearchFilter';
import { getApplicants, updateApplicant, deleteApplicant } from '../utils/localStorageHelper';

const Applicants = () => {
  const [applicants, setApplicants] = useState([]);
  const [filteredApplicants, setFilteredApplicants] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterValue, setFilterValue] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  useEffect(() => {
    loadApplicants();
  }, []);

  useEffect(() => {
    filterApplicants();
  }, [searchTerm, filterValue, applicants]);

  const loadApplicants = () => {
    const allApplicants = getApplicants();
    setApplicants(allApplicants);
  };

  const filterApplicants = () => {
    let filtered = applicants;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(app =>
        app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (filterValue) {
      filtered = filtered.filter(app => app.status === filterValue);
    }

    setFilteredApplicants(filtered);
  };

  const handleApprove = (id) => {
    updateApplicant(id, { status: 'approved' });
    loadApplicants();
  };

  const handleReject = (id) => {
    updateApplicant(id, { status: 'rejected' });
    loadApplicants();
  };

  const handleDelete = (id) => {
    setDeleteConfirm(id);
  };

  const confirmDelete = (id) => {
    deleteApplicant(id);
    loadApplicants();
    setDeleteConfirm(null);
  };

  const handleDownload = (resumeName) => {
    console.log('Downloading:', resumeName);
    // In a real app, this would trigger a download
  };

  const filterOptions = [
    { value: 'pending', label: 'Pending' },
    { value: 'approved', label: 'Approved' },
    { value: 'rejected', label: 'Rejected' },
  ];

  // Calculate stats
  const stats = {
    total: applicants.length,
    pending: applicants.filter(a => a.status === 'pending').length,
    approved: applicants.filter(a => a.status === 'approved').length,
    rejected: applicants.filter(a => a.status === 'rejected').length,
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Applicants Management</h1>
        <p className="text-gray-600 mt-2 font-medium">Review and manage job applications with ease</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl border border-blue-100 p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 group">
          <p className="text-blue-600 text-xs font-bold uppercase tracking-wider">Total Applicants</p>
          <p className="text-3xl font-black text-blue-900 mt-2">{stats.total}</p>
          <div className="h-1 bg-blue-200 rounded-full mt-3 overflow-hidden"><div className="h-full bg-gradient-to-r from-blue-500 to-blue-600 w-4/5"></div></div>
        </div>
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl border border-yellow-100 p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 group">
          <p className="text-yellow-600 text-xs font-bold uppercase tracking-wider">Pending</p>
          <p className="text-3xl font-black text-yellow-900 mt-2">{stats.pending}</p>
          <div className="h-1 bg-yellow-200 rounded-full mt-3 overflow-hidden"><div className="h-full bg-gradient-to-r from-yellow-500 to-yellow-600 w-2/5"></div></div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-100 p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 group">
          <p className="text-green-600 text-xs font-bold uppercase tracking-wider">Approved</p>
          <p className="text-3xl font-black text-green-900 mt-2">{stats.approved}</p>
          <div className="h-1 bg-green-200 rounded-full mt-3 overflow-hidden"><div className="h-full bg-gradient-to-r from-green-500 to-green-600 w-1/2"></div></div>
        </div>
        <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl border border-red-100 p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 group">
          <p className="text-red-600 text-xs font-bold uppercase tracking-wider">Rejected</p>
          <p className="text-3xl font-black text-red-900 mt-2">{stats.rejected}</p>
          <div className="h-1 bg-red-200 rounded-full mt-3 overflow-hidden"><div className="h-full bg-gradient-to-r from-red-500 to-red-600 w-1/3"></div></div>
        </div>
      </div>

      {/* Search and Filter */}
      <SearchFilter
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        filterValue={filterValue}
        onFilterChange={setFilterValue}
        filterOptions={filterOptions}
        placeholder="Search by name or email..."
        filterLabel="Filter by status"
      />

      {/* Applicants Table */}
      <ApplicantsTable
        applicants={filteredApplicants}
        onApprove={handleApprove}
        onReject={handleReject}
        onDelete={handleDelete}
        onDownload={handleDownload}
      />

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-sm w-full animate-fade-in">
            <div className="p-6 border-b border-gray-200 flex items-center space-x-3">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <FiAlertCircle className="text-red-600" size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Delete Applicant?</h3>
            </div>
            <p className="p-6 text-gray-600">
              Are you sure you want to delete this applicant record? This action cannot be undone.
            </p>
            <div className="p-6 border-t border-gray-200 flex space-x-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-gray-700 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => confirmDelete(deleteConfirm)}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white font-medium transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Applicants;
