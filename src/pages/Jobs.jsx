import React, { useState, useEffect } from 'react';
import { FiPlus, FiAlertCircle } from 'react-icons/fi';
import JobsTable from '../components/JobsTable';
import SearchFilter from '../components/SearchFilter';
import { getJobs, deleteJob, updateJob } from '../utils/localStorageHelper';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterValue, setFilterValue] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    loadJobs();
  }, []);

  useEffect(() => {
    filterJobs();
  }, [searchTerm, filterValue, jobs]);

  const loadJobs = () => {
    const allJobs = getJobs();
    setJobs(allJobs);
  };

  const filterJobs = () => {
    let filtered = jobs;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (filterValue) {
      filtered = filtered.filter(job => job.status === filterValue);
    }

    setFilteredJobs(filtered);
  };

  const handleDelete = (id) => {
    setDeleteConfirm(id);
  };

  const confirmDelete = (id) => {
    deleteJob(id);
    loadJobs();
    setDeleteConfirm(null);
  };

  const handleEdit = (job) => {
    setSelectedJob(job);
    setShowModal(true);
  };

  const handleView = (job) => {
    setSelectedJob(job);
    setShowModal(true);
  };

  const filterOptions = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
  ];

  const categoryOptions = [
    { value: 'Frontend', label: 'Frontend' },
    { value: 'Backend', label: 'Backend' },
    { value: 'Full Stack', label: 'Full Stack' },
    { value: 'AI/ML', label: 'AI/ML' },
    { value: 'UI/UX', label: 'UI/UX' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-black bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Jobs Management</h1>
          <p className="text-gray-600 mt-2 font-medium">Manage all job postings efficiently</p>
        </div>
        <button className="flex items-center space-x-2 bg-gradient-to-r from-primary to-blue-600 text-white px-6 py-3 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 font-bold shadow-lg">
          <FiPlus size={20} />
          <span>Add New Job</span>
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl border border-blue-100 p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 group">
          <p className="text-blue-600 text-xs font-bold uppercase tracking-wider">Total Jobs</p>
          <p className="text-4xl font-black text-blue-900 mt-2 group-hover:text-blue-600 transition-colors">{jobs.length}</p>
          <p className="text-xs text-blue-500 mt-2 font-semibold">↑ 12% increase</p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-100 p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 group">
          <p className="text-green-600 text-xs font-bold uppercase tracking-wider">Active Jobs</p>
          <p className="text-4xl font-black text-green-900 mt-2 group-hover:text-green-600 transition-colors">
            {jobs.filter(j => j.status === 'active').length}
          </p>
          <p className="text-xs text-green-500 mt-2 font-semibold">Ready to hire</p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-100 p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 group">
          <p className="text-purple-600 text-xs font-bold uppercase tracking-wider">Total Applicants</p>
          <p className="text-4xl font-black text-purple-900 mt-2 group-hover:text-purple-600 transition-colors">
            {jobs.reduce((sum, job) => sum + job.applicants, 0)}
          </p>
          <p className="text-xs text-purple-500 mt-2 font-semibold">Across all jobs</p>
        </div>
      </div>

      {/* Search and Filter */}
      <SearchFilter
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        filterValue={filterValue}
        onFilterChange={setFilterValue}
        filterOptions={filterOptions}
        placeholder="Search by job title or company..."
        filterLabel="Filter by status"
      />

      {/* Jobs Table */}
      <JobsTable
        jobs={filteredJobs}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onView={handleView}
      />

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-sm w-full animate-fade-in">
            <div className="p-6 border-b border-gray-200 flex items-center space-x-3">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <FiAlertCircle className="text-red-600" size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Delete Job?</h3>
            </div>
            <p className="p-6 text-gray-600">
              Are you sure you want to delete this job? This action cannot be undone.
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

      {/* Job Details Modal */}
      {showModal && selectedJob && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-fade-in">
            <div className="p-6 border-b border-gray-200 flex justify-between items-start">
              <h3 className="text-2xl font-bold text-gray-900">{selectedJob.title}</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm font-semibold text-gray-600">Company</label>
                <p className="text-lg text-gray-900">{selectedJob.company}</p>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-600">Category</label>
                <p className="text-lg text-gray-900">{selectedJob.category}</p>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-600">Salary</label>
                <p className="text-lg text-gray-900">{selectedJob.salary}</p>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-600">Description</label>
                <p className="text-lg text-gray-900">{selectedJob.description}</p>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-600">Status</label>
                <p className="text-lg text-gray-900 capitalize">{selectedJob.status}</p>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-600">Applicants</label>
                <p className="text-lg text-gray-900">{selectedJob.applicants}</p>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-600">Posted Date</label>
                <p className="text-lg text-gray-900">
                  {new Date(selectedJob.postedDate).toLocaleDateString()}
                </p>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-gray-700 font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Jobs;
