import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/Auth/LoginPage.jsx'
import SignupPage from './pages/Auth/SignupPage.jsx'
import DashboardPage from './pages/Dashboard/DashboardPage.jsx'
import StudentsPage from './pages/Students/StudentsPage.jsx'
import AcademicsPage from './pages/Academics/AcademicsPage.jsx'
import ExamsPage from './pages/Academics/ExamsPage.jsx'
import ResultsPage from './pages/Academics/ResultsPage.jsx'
import TimetablePage from './pages/Academics/TimetablePage.jsx'
import FeesPage from './pages/Finance/FeesPage.jsx'
import StaffPage from './pages/Staff/StaffPage.jsx'
import TeachersPage from './pages/Teachers/TeachersPage.jsx'
import ParentsPage from './pages/Parents/ParentsPage.jsx'
import HostelPage from './pages/Hostel/HostelPage.jsx'
import LibraryPage from './pages/Library/LibraryPage.jsx'
import SettingsPage from './pages/Settings/SettingsPage.jsx'
import SupportPage from './pages/Support/SupportPage.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

// After login, send user to dashboard based on their role
function RoleRedirect() {
  const user = JSON.parse(localStorage.getItem('schoolos_user') || 'null')
  if (!user) return <Navigate to="/login" replace />
  // For now all roles go to /dashboard, but DashboardPage will show
  // different content per role in FIX 2. Admin is default.
  if (user.role === 'teacher') return <Navigate to="/dashboard" replace />
  if (user.role === 'parent') return <Navigate to="/dashboard" replace />
  if (user.role === 'student') return <Navigate to="/dashboard" replace />
  return <Navigate to="/dashboard" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/home" element={<RoleRedirect />} />

        {/* Protected */}
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/students" element={<ProtectedRoute><StudentsPage /></ProtectedRoute>} />
        <Route path="/academics" element={<ProtectedRoute><AcademicsPage /></ProtectedRoute>} />
        <Route path="/academics/exams" element={<ProtectedRoute><ExamsPage /></ProtectedRoute>} />
        <Route path="/academics/results" element={<ProtectedRoute><ResultsPage /></ProtectedRoute>} />
        <Route path="/academics/timetable" element={<ProtectedRoute><TimetablePage /></ProtectedRoute>} />
        <Route path="/finance" element={<ProtectedRoute><FeesPage /></ProtectedRoute>} />
        <Route path="/staff" element={<ProtectedRoute><StaffPage /></ProtectedRoute>} />
        <Route path="/teachers" element={<ProtectedRoute><TeachersPage /></ProtectedRoute>} />
        <Route path="/parents" element={<ProtectedRoute><ParentsPage /></ProtectedRoute>} />
        <Route path="/hostel" element={<ProtectedRoute><HostelPage /></ProtectedRoute>} />
        <Route path="/library" element={<ProtectedRoute><LibraryPage /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
        <Route path="/support" element={<ProtectedRoute><SupportPage /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  )
} 