import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'
const PAGE_SIZE = 30

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
})

export const fetchUsers = async (skip = 0, limit = PAGE_SIZE) => {
  const { data } = await apiClient.get('/users', {
    params: { skip, limit },
  })
  return { users: data.users ?? [], total: data.total ?? 0 }
}

export default apiClient