import { apiGet } from './client.js'

export function getStudents() {
  return apiGet('/students')
}