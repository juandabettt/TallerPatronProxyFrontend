import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL

const client = axios.create({ baseURL })

export async function generateText(prompt) {
  try {
    const res = await client.post('/api/ai/generate', { prompt })
    return res.data
  } catch (err) {
    const error = new Error(err.response?.data?.message || 'Error de conexión, intenta de nuevo')
    error.status = err.response?.status
    throw error
  }
}

export async function getQuotaStatus() {
  try {
    const res = await client.get('/api/quota/status')
    return res.data
  } catch (err) {
    const error = new Error(err.response?.data?.message || 'Error de conexión, intenta de nuevo')
    error.status = err.response?.status
    throw error
  }
}

export async function getQuotaHistory() {
  try {
    const res = await client.get('/api/quota/history')
    return res.data
  } catch (err) {
    const error = new Error(err.response?.data?.message || 'Error de conexión, intenta de nuevo')
    error.status = err.response?.status
    throw error
  }
}

export async function upgradePlan() {
  try {
    const res = await client.post('/api/quota/upgrade')
    return res.data
  } catch (err) {
    const error = new Error(err.response?.data?.message || 'Error de conexión, intenta de nuevo')
    error.status = err.response?.status
    throw error
  }
}
