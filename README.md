# CareerConnect Admin Dashboard

A modern, fully-featured Admin Analytics Dashboard for the Job Portal project built with React.js and Tailwind CSS.

## 🎯 Project Overview

CareerConnect Admin Dashboard is a professional SaaS-style admin panel that provides comprehensive analytics, management tools, and real-time insights for a job portal application.

### Key Features

- **Dashboard**: Real-time statistics and analytics overview
- **Jobs Management**: Create, edit, delete, and manage job postings
- **Applicants Management**: Track and manage job applications with approval/rejection workflow
- **Analytics**: Detailed insights with interactive charts and metrics
- **Search & Filtering**: Live search and filter capabilities across all sections
- **LocalStorage Integration**: Data persistence without backend requirements
- **Responsive Design**: Mobile-friendly layout that works on all devices
- **Professional UI**: Modern, clean design with smooth animations
- **Data Visualization**: Interactive charts using Recharts

## 🛠 Tech Stack

### Frontend
- **React.js** 18.2 - UI library
- **React Router DOM** 6.20 - Navigation
- **Tailwind CSS** 3.3 - Styling
- **Recharts** 2.10 - Charts and visualization
- **React Icons** 4.12 - Icon library
- **Vite** 5.0 - Build tool

### Storage
- **LocalStorage** - Browser-based data storage

## 📁 Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx          # Navigation sidebar
│   ├── Navbar.jsx           # Top navigation bar
│   ├── StatCard.jsx         # Statistics card component
│   ├── JobsTable.jsx        # Jobs data table
│   ├── ApplicantsTable.jsx  # Applicants data table
│   ├── ChartsSection.jsx    # Analytics charts
│   └── SearchFilter.jsx     # Search and filter controls
├── pages/
│   ├── Dashboard.jsx        # Main dashboard
│   ├── Jobs.jsx             # Jobs management
│   ├── Applicants.jsx       # Applicants management
│   ├── Analytics.jsx        # Analytics dashboard
│   └── Settings.jsx         # Settings page
├── data/
│   └── dummyData.js         # Sample data
├── utils/
│   └── localStorageHelper.js # LocalStorage utilities
├── App.jsx                  # Main app component
├── main.jsx                 # Entry point
└── index.css                # Global styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js 14.0 or higher
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd admin-analytics
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The dashboard will open automatically at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## 📊 Features in Detail

### Dashboard
- **Stats Cards**: Display total jobs, active jobs, applications, and users
- **Interactive Charts**:
  - Bar Chart: Applications per job
  - Pie Chart: Jobs by category
  - Line Chart: Weekly application trends
- **Recent Activity**: Timeline of latest events

### Jobs Management
- **Search & Filter**: By job title, company, or category
- **Status Filter**: Active/Inactive jobs
- **Data Table**: Sortable job listings with pagination
- **Actions**: View, Edit, Delete operations
- **Modal Details**: Full job information view

### Applicants Management
- **Status Tracking**: Pending, Approved, Rejected
- **Quick Actions**: Approve/Reject buttons
- **Resume Download**: Direct access to applicant resumes
- **Search**: By applicant name or email
- **Pagination**: Handle large datasets

### Analytics
- **Comprehensive Metrics**: Jobs, applications, and user statistics
- **Visual Analytics**: Charts and progress bars
- **Approval Rates**: Application approval/rejection metrics
- **Job Status Overview**: Active vs Inactive distribution

### Settings
- **General Settings**: Theme, language, timezone
- **Account Management**: User profile information
- **Data Management**: Reset functionality

## 💾 Data Management

### LocalStorage Structure

```javascript
// Jobs
localStorage.getItem('jobs') // Array of job objects

// Applicants
localStorage.getItem('applicants') // Array of applicant objects

// Users
localStorage.getItem('users') // Array of user objects
```

### Sample Data

The dashboard comes pre-loaded with:
- **20 Job Postings** across multiple categories
- **25 Applicants** with various application statuses
- **5 User Accounts** (admin, jobseekers, employers)

## 🎨 UI Components

### StatCard
Displays key metrics with icons, values, and growth percentages.

### JobsTable
Paginated table with search, filters, and action buttons for job management.

### ApplicantsTable
Dynamic table with status badges and quick action buttons for applicant management.

### ChartsSection
Responsive chart container with Recharts visualizations.

### SearchFilter
Reusable search and filter component with dropdown options.

## 🔧 Utilities

### localStorageHelper.js

**Jobs Functions:**
- `getJobs()` - Retrieve all jobs
- `saveJobs(jobs)` - Save jobs array
- `addJob(job)` - Add new job
- `updateJob(id, updatedJob)` - Update job
- `deleteJob(id)` - Delete job

**Applicants Functions:**
- `getApplicants()` - Retrieve all applicants
- `saveApplicants(applicants)` - Save applicants array
- `updateApplicant(id, updatedApplicant)` - Update applicant
- `deleteApplicant(id)` - Delete applicant

**Analytics Functions:**
- `getJobStats()` - Job statistics
- `getApplicationStats()` - Application statistics
- `getUserStats()` - User statistics
- `getApplicationsPerJob()` - Applications breakdown
- `getJobsByCategory()` - Jobs by category
- `getApplicationTrends()` - Weekly trends

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎯 Key Interactions

### Create Job
Click "Add New Job" button on Jobs page (ready for implementation)

### Manage Applications
- **Approve**: Click checkmark icon for pending applications
- **Reject**: Click X icon for pending applications
- **Delete**: Click trash icon to remove applicant

### Filter Data
Use the search bar and filter dropdown to narrow results

### View Details
Click the eye icon on any row to view complete details

## 🔐 Security Notes

- Data is stored locally in browser (no server required)
- Suitable for demo/educational purposes
- For production, integrate with a backend API
- Implement proper authentication and authorization

## 🌟 Design Highlights

- **Modern Gradient Sidebar**: Dark gradient navigation
- **Sticky Navbar**: Always accessible top navigation
- **Smooth Animations**: Fade-in and slide-up effects
- **Hover Effects**: Interactive visual feedback
- **Color-coded Status**: Quick visual identification
- **Professional Typography**: Clear hierarchy and readability
- **Custom Scrollbars**: Styled scrolling experience

## 📈 Performance Optimizations

- Lazy loading for charts
- Pagination for large datasets
- Efficient state management
- CSS Grid and Flexbox layouts
- Responsive images and icons

## 🤝 Contributing

This is a starter template. Feel free to:
- Customize colors and branding
- Add new pages and features
- Integrate with backend APIs
- Enhance animations and interactions

## 📄 License

This project is open source and available for educational and commercial use.

## 🆘 Support

For issues or questions:
1. Check the code comments for implementation details
2. Review the Tailwind CSS documentation
3. Consult Recharts documentation for chart customization
4. React Router documentation for navigation

## 🚀 Future Enhancements

- Dark mode toggle implementation
- Advanced export/import functionality
- Email notification system
- User role management
- Job recommendation engine
- Resume parsing
- Email templates
- Advanced filtering options
- User activity logs
- Performance monitoring

---

**Built with ❤️ for the CareerConnect Job Portal**
