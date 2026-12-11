import { Routes, Route, Navigate } from 'react-router-dom'
import DashboardPage from './pages/Dashboard/DashboardPage.jsx'
import LoginPage from './pages/Auth/LoginPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/login" element={<LoginPage />} />
    </Routes>
  )
}