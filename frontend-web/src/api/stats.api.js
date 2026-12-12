import { api } from './client.js'
export const getDashboardStats = () => api.get('/api/stats/dashboard')
export const getFeesByMonth = () => api.get('/api/stats/fees-by-month')
export const getAtRisk = () => api.get('/api/predict/at-risk')