# 🚀 Quick Start Guide - CareerConnect Admin Dashboard

## Prerequisites
Ensure you have Node.js (v14+) and npm (v6+) installed on your system.

### Check your installations:
```bash
node --version
npm --version
```

---

## Installation Steps

### Step 1: Open Terminal
Navigate to the project directory:
```bash
cd "d:\New folder\admin analytics"
```

### Step 2: Install Dependencies
Run the installation command:
```bash
npm install
```

**If you encounter network issues:**
```bash
# Clear npm cache
npm cache clean --force

# Try installation again
npm install
```

---

## Running the Project

### Start Development Server:
```bash
npm run dev
```

The dashboard will automatically open at **http://localhost:3000**

### Build for Production:
```bash
npm run build
```

---

## 📁 Project Structure

```
admin-analytics/
├── public/                  # Static assets
├── src/
│   ├── components/         # Reusable React components
│   │   ├── Sidebar.jsx
│   │   ├── Navbar.jsx
│   │   ├── StatCard.jsx
│   │   ├── JobsTable.jsx
│   │   ├── ApplicantsTable.jsx
│   │   ├── ChartsSection.jsx
│   │   └── SearchFilter.jsx
│   ├── pages/              # Page components
│   │   ├── Dashboard.jsx
│   │   ├── Jobs.jsx
│   │   ├── Applicants.jsx
│   │   ├── Analytics.jsx
│   │   └── Settings.jsx
│   ├── data/               # Sample data
│   │   └── dummyData.js
│   ├── utils/              # Utility functions
│   │   └── localStorageHelper.js
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── index.html              # HTML template
├── package.json            # Dependencies
├── vite.config.js         # Vite config
├── tailwind.config.js     # Tailwind config
├── postcss.config.js      # PostCSS config
└── README.md              # Documentation
```

---

## 🎯 Dashboard Features

### 1. **Dashboard** (Home Page)
- Real-time statistics cards
- Interactive charts (Bar, Pie, Line)
- Recent activity feed
- Quick overview of all metrics

### 2. **Jobs Management**
- View all job postings
- Search by title or company
- Filter by status (Active/Inactive)
- Edit, delete, or view job details
- Pagination support

### 3. **Applicants Management**
- Manage job applications
- Filter by status (Pending/Approved/Rejected)
- Approve or reject applications
- Download resumes
- Pagination support

### 4. **Analytics**
- Detailed job statistics
- Application analytics
- User statistics
- Visual charts and progress bars
- Approval rate analysis

### 5. **Settings**
- General preferences
- Account information
- Theme and language settings
- Data management

---

## 🔧 Available NPM Scripts

```bash
# Start development server (port 3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm preview
```

---

## 💾 Sample Data

The dashboard comes pre-loaded with:
- **20 Job Postings** across 5 categories
- **25 Applicants** with various statuses
- **5 User Accounts**

All data is stored in **LocalStorage** and persists across browser sessions.

---

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## 🔑 Key Sections Explained

### Dashboard Page
**Location:** `src/pages/Dashboard.jsx`

Displays:
- Statistics cards for jobs, applications, and users
- Charts showing applications per job, jobs by category, and weekly trends
- Recent activity timeline

### Jobs Page
**Location:** `src/pages/Jobs.jsx`

Features:
- Search functionality
- Status filtering (Active/Inactive)
- Job listing table with pagination
- Edit, delete, and view actions
- Delete confirmation modal

### Applicants Page
**Location:** `src/pages/Applicants.jsx`

Features:
- Applicant search
- Filter by application status
- Approve/reject pending applications
- Resume download links
- Applicant deletion with confirmation

### Analytics Page
**Location:** `src/pages/Analytics.jsx`

Features:
- Job statistics breakdown
- Application statistics
- User statistics
- Visual charts
- Approval rate analysis

### Settings Page
**Location:** `src/pages/Settings.jsx`

Features:
- General settings (theme, language, timezone)
- Account information management
- Data management options

---

## 🛠 Troubleshooting

### Port 3000 Already in Use
If port 3000 is already in use, you can:
1. Close the application using port 3000, OR
2. Modify `vite.config.js` to use a different port:

```javascript
server: {
  port: 3001,  // Change to any available port
  open: true
}
```

### Dependencies Not Installing
Try these solutions in order:
1. Delete `node_modules` folder and `package-lock.json`
2. Run `npm cache clean --force`
3. Run `npm install` again
4. If still failing, try using `yarn` instead

### Components Not Rendering
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh the page (Ctrl+Shift+R)
- Check browser console for errors (F12)

### LocalStorage Not Working
- Ensure localStorage is not disabled in browser
- Check browser privacy settings
- Open in regular (non-incognito) window

---

## 📚 Component Documentation

### StatCard Component
**Usage:**
```jsx
<StatCard
  icon={FiBriefcase}
  label="Total Jobs"
  value={20}
  change={12}
  color="primary"
/>
```

### SearchFilter Component
**Usage:**
```jsx
<SearchFilter
  searchTerm={searchTerm}
  onSearchChange={setSearchTerm}
  filterValue={filterValue}
  onFilterChange={setFilterValue}
  filterOptions={[
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' }
  ]}
  placeholder="Search..."
/>
```

---

## 🎨 Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#2563eb',    // Change primary color
      secondary: '#64748b',  // Change secondary color
    }
  }
}
```

### Modify Chart Colors
Edit `ChartsSection.jsx`:
```javascript
const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];
```

### Change Sample Data
Edit `dummyData.js` to add or modify sample jobs, applicants, and users.

---

## 📦 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | 18.2 | UI Library |
| react-dom | 18.2 | React DOM |
| react-router-dom | 6.20 | Routing |
| recharts | 2.10 | Charts |
| react-icons | 4.12 | Icons |
| tailwindcss | 3.3 | Styling |
| vite | 5.0 | Build tool |

---

## 🚀 Next Steps

1. **Customize Branding**: Update colors, fonts, and logos
2. **Add More Features**: Extend functionality as needed
3. **Connect Backend**: Integrate with your API instead of LocalStorage
4. **Deploy**: Build and host on Vercel, Netlify, or your server
5. **Add More Pages**: Create additional management pages

---

## 📞 Support

- **Documentation**: See README.md
- **Code Comments**: Check component files for detailed comments
- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **Recharts**: https://recharts.org

---

## ✨ Tips & Tricks

1. **Enable Hot Reload**: Changes save automatically when you edit files
2. **DevTools**: Open browser DevTools (F12) to debug React components
3. **Component Inspector**: Use React DevTools extension for better debugging
4. **CSS Customization**: Edit `index.css` for global style changes

---

**Happy Coding! 🎉**

For more information, see [README.md](./README.md)
