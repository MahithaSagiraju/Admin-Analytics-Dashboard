// LocalStorage Helper Functions

// Jobs Management
export const getJobs = () => {
  try {
    return JSON.parse(localStorage.getItem('jobs')) || [];
  } catch (error) {
    console.error('Error reading jobs from localStorage:', error);
    return [];
  }
};

export const saveJobs = (jobs) => {
  try {
    localStorage.setItem('jobs', JSON.stringify(jobs));
  } catch (error) {
    console.error('Error saving jobs to localStorage:', error);
  }
};

export const addJob = (job) => {
  const jobs = getJobs();
  const newJob = {
    ...job,
    id: Math.max(...jobs.map(j => j.id), 0) + 1
  };
  jobs.push(newJob);
  saveJobs(jobs);
  return newJob;
};

export const updateJob = (id, updatedJob) => {
  const jobs = getJobs();
  const index = jobs.findIndex(job => job.id === id);
  if (index !== -1) {
    jobs[index] = { ...jobs[index], ...updatedJob };
    saveJobs(jobs);
    return jobs[index];
  }
  return null;
};

export const deleteJob = (id) => {
  let jobs = getJobs();
  jobs = jobs.filter(job => job.id !== id);
  saveJobs(jobs);
};

// Applicants Management
export const getApplicants = () => {
  try {
    return JSON.parse(localStorage.getItem('applicants')) || [];
  } catch (error) {
    console.error('Error reading applicants from localStorage:', error);
    return [];
  }
};

export const saveApplicants = (applicants) => {
  try {
    localStorage.setItem('applicants', JSON.stringify(applicants));
  } catch (error) {
    console.error('Error saving applicants to localStorage:', error);
  }
};

export const updateApplicant = (id, updatedApplicant) => {
  const applicants = getApplicants();
  const index = applicants.findIndex(app => app.id === id);
  if (index !== -1) {
    applicants[index] = { ...applicants[index], ...updatedApplicant };
    saveApplicants(applicants);
    return applicants[index];
  }
  return null;
};

export const deleteApplicant = (id) => {
  let applicants = getApplicants();
  applicants = applicants.filter(app => app.id !== id);
  saveApplicants(applicants);
};

// Users Management
export const getUsers = () => {
  try {
    return JSON.parse(localStorage.getItem('users')) || [];
  } catch (error) {
    console.error('Error reading users from localStorage:', error);
    return [];
  }
};

export const saveUsers = (users) => {
  try {
    localStorage.setItem('users', JSON.stringify(users));
  } catch (error) {
    console.error('Error saving users to localStorage:', error);
  }
};

// Analytics Helpers
export const getJobStats = () => {
  const jobs = getJobs();
  return {
    total: jobs.length,
    active: jobs.filter(j => j.status === 'active').length,
    inactive: jobs.filter(j => j.status === 'inactive').length,
    totalApplicants: jobs.reduce((sum, job) => sum + job.applicants, 0)
  };
};

export const getApplicationStats = () => {
  const applicants = getApplicants();
  return {
    total: applicants.length,
    pending: applicants.filter(a => a.status === 'pending').length,
    approved: applicants.filter(a => a.status === 'approved').length,
    rejected: applicants.filter(a => a.status === 'rejected').length
  };
};

export const getUserStats = () => {
  const users = getUsers();
  return {
    total: users.length,
    jobseekers: users.filter(u => u.role === 'jobseeker').length,
    employers: users.filter(u => u.role === 'employer').length
  };
};

// Chart Data Helpers
export const getApplicationsPerJob = () => {
  const jobs = getJobs();
  return jobs
    .sort((a, b) => b.applicants - a.applicants)
    .slice(0, 10)
    .map(job => ({
      name: job.title.substring(0, 15) + (job.title.length > 15 ? '...' : ''),
      applicants: job.applicants,
      jobId: job.id
    }));
};

export const getJobsByCategory = () => {
  const jobs = getJobs();
  const categories = {};
  
  jobs.forEach(job => {
    categories[job.category] = (categories[job.category] || 0) + 1;
  });

  return Object.keys(categories).map(category => ({
    name: category,
    value: categories[category]
  }));
};

export const getApplicationTrends = () => {
  const applicants = getApplicants();
  const trends = {};

  // Create weekly data
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const week = `Week ${Math.ceil(date.getDate() / 7)}`;
    trends[week] = 0;
  }

  applicants.forEach(app => {
    const appDate = new Date(app.appliedDate);
    const week = `Week ${Math.ceil(appDate.getDate() / 7)}`;
    if (trends[week] !== undefined) {
      trends[week]++;
    }
  });

  return Object.keys(trends).map(week => ({
    week,
    applications: trends[week]
  }));
};
