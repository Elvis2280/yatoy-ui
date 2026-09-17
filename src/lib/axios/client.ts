import axios from 'axios'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'https://api.example.com',
  headers: {
    Accept: 'application/json',
  },
  timeout: 10_000,
})
