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
import HostelPage from './pages/Hostel/HostelPage.jsx'
import LibraryPage from './pages/Library/LibraryPage.jsx'
import SettingsPage from './pages/Settings/SettingsPage.jsx'
import SupportPage from './pages/Support/SupportPage.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public - No login needed */}
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Protected - Must login first, else bounce to /login */}
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/students" element={<ProtectedRoute><StudentsPage /></ProtectedRoute>} />
        <Route path="/academics" element={<ProtectedRoute><AcademicsPage /></ProtectedRoute>} />
        <Route path="/academics/exams" element={<ProtectedRoute><ExamsPage /></ProtectedRoute>} />
        <Route path="/academics/results" element={<ProtectedRoute><ResultsPage /></ProtectedRoute>} />
        <Route path="/academics/timetable" element={<ProtectedRoute><TimetablePage /></ProtectedRoute>} />
        <Route path="/finance" element={<ProtectedRoute><FeesPage /></ProtectedRoute>} />
        <Route path="/staff" element={<ProtectedRoute><StaffPage /></ProtectedRoute>} />
        <Route path="/hostel" element={<ProtectedRoute><HostelPage /></ProtectedRoute>} />
        <Route path="/library" element={<ProtectedRoute><LibraryPage /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
        <Route path="/support" element={<ProtectedRoute><SupportPage /></ProtectedRoute>} />

        {/* Anything else -> go to login */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  )
}