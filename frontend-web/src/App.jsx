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

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/academics" element={<AcademicsPage />} />
        <Route path="/academics/exams" element={<ExamsPage />} />
        <Route path="/academics/results" element={<ResultsPage />} />
        <Route path="/academics/timetable" element={<TimetablePage />} />
        <Route path="/finance" element={<FeesPage />} />
        <Route path="/staff" element={<StaffPage />} />
        <Route path="/hostel" element={<HostelPage />} />
        <Route path="/library" element={<LibraryPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  )
}