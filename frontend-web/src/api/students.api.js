import { api } from './client.js'
export const getStudents = (search = '') => api.get(`/api/students?search=${search}`)
export const addStudent = (data) => api.post('/api/students', data)
export const deleteStudent = (id) => api.del(`/api/students/${id}`)