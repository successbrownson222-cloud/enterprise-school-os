import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import LoginPage from './pages/Auth/LoginPage.jsx'
import SignupPage from './pages/Auth/SignupPage.jsx'
import DashboardPage from './pages/Dashboard/DashboardPage.jsx'
import StudentsPage from './pages/Students/StudentsPage.jsx'
import ExamsPage from './pages/Academics/ExamsPage.jsx'
import ResultsPage from './pages/Academics/ResultsPage.jsx'
import TimetablePage from './pages/Academics/TimetablePage.jsx'
import FeesPage from './pages/Finance/FeesPage.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/academics/exams" element={<ExamsPage />} />
        <Route path="/academics/results" element={<ResultsPage />} />
        <Route path="/academics/timetable" element={<TimetablePage />} />
        <Route path="/finance" element={<FeesPage />} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  )
}