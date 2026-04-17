import { useState, useEffect } from 'react'
import ChatInterface from './components/ChatInterface'
import QuotaBar from './components/QuotaBar'
import RateLimitCounter from './components/RateLimitCounter'
import UsageHistory from './components/UsageHistory'
import UpgradeModal from './components/UpgradeModal'
import PlanBadge from './components/PlanBadge'
import { getQuotaStatus, getQuotaHistory } from './services/api'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL

export default function App() {
  const [quota, setQuota] = useState({ plan: 'FREE', tokensUsed: 0, tokensRemaining: 0, resetDate: '' })
  const [history, setHistory] = useState([])
  const [rateLimitActive, setRateLimitActive] = useState(false)
  const [requestsUsed, setRequestsUsed] = useState(0)
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)
  const [initError, setInitError] = useState('')

  useEffect(() => {
    if (!API_URL) return
    loadStatus()
    loadHistory()
  }, [])

  async function loadStatus() {
    try {
      const data = await getQuotaStatus()
      setQuota(data)
    } catch {
      setInitError('Error de conexión al cargar el estado de cuota.')
    }
  }

  async function loadHistory() {
    try {
      const data = await getQuotaHistory()
      setHistory(data)
    } catch {
      // historial no crítico
    }
  }

  function handleSuccess() {
    setRequestsUsed(prev => prev + 1)
    loadStatus()
    loadHistory()
  }

  function handleRateLimit() {
    setRateLimitActive(true)
  }

  function handleRateLimitEnd() {
    setRateLimitActive(false)
    setRequestsUsed(0)
  }

  function handleQuotaExhausted() {
    setShowUpgradeModal(true)
  }

  async function handleUpgraded() {
    setShowUpgradeModal(false)
    await loadStatus()
  }

  if (!API_URL) {
    return (
      <div className="env-error">
        Error: VITE_API_URL no configurada. Revisa las variables de entorno.
      </div>
    )
  }

  const tokensTotal = quota.tokensUsed + quota.tokensRemaining

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-title">
          <h1>AI Proxy Platform</h1>
          <PlanBadge plan={quota.plan} />
        </div>
        <QuotaBar tokensUsed={quota.tokensUsed} tokensTotal={tokensTotal} />
        <RateLimitCounter
          requestsUsed={requestsUsed}
          rateLimitActive={rateLimitActive}
          onRateLimitEnd={handleRateLimitEnd}
        />
      </header>

      {initError && <p className="init-error">{initError}</p>}

      <main className="app-main">
        <ChatInterface
          onSuccess={handleSuccess}
          onRateLimit={handleRateLimit}
          onQuotaExhausted={handleQuotaExhausted}
          rateLimitActive={rateLimitActive}
        />
        <UsageHistory history={history} />
      </main>

      {showUpgradeModal && (
        <UpgradeModal
          onClose={() => setShowUpgradeModal(false)}
          onUpgraded={handleUpgraded}
        />
      )}
    </div>
  )
}
