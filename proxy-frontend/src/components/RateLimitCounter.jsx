import { useEffect, useState } from 'react'

export default function RateLimitCounter({ requestsUsed, rateLimitActive, onRateLimitEnd }) {
  const MAX_RPM = 5
  const [seconds, setSeconds] = useState(60)

  useEffect(() => {
    if (!rateLimitActive) {
      setSeconds(60)
      return
    }
    setSeconds(60)
    const interval = setInterval(() => {
      setSeconds(prev => {
        if (prev <= 1) {
          clearInterval(interval)
          onRateLimitEnd()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [rateLimitActive])

  const remaining = Math.max(MAX_RPM - requestsUsed, 0)

  return (
    <div className="rate-limit-counter">
      <span>Requests restantes este minuto: <strong>{remaining}</strong></span>
      {rateLimitActive && (
        <span className="rate-limit-countdown"> — Rate limit activo, espera <strong>{seconds}s</strong></span>
      )}
    </div>
  )
}
