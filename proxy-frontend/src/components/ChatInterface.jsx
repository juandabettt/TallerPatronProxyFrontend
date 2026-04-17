import { useState, useRef, useEffect } from 'react'
import { generateText } from '../services/api'

export default function ChatInterface({ onSuccess, onRateLimit, onQuotaExhausted, rateLimitActive }) {
  const [prompt, setPrompt] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const bottomRef = useRef(null)

  const estimatedTokens = Math.ceil(prompt.length / 4)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function handleSend() {
    if (!prompt.trim() || loading || rateLimitActive) return
    const userPrompt = prompt.trim()
    setPrompt('')
    setError('')
    setMessages(prev => [...prev, { role: 'user', text: userPrompt }])
    setLoading(true)

    try {
      const data = await generateText(userPrompt)
      setMessages(prev => [...prev, { role: 'ai', text: data.generatedText }])
      onSuccess(data.tokensUsed)
    } catch (err) {
      if (err.status === 429) {
        onRateLimit()
        setError('Rate limit alcanzado. Espera 60 segundos.')
      } else if (err.status === 402) {
        onQuotaExhausted()
      } else {
        setError('Error de conexión, intenta de nuevo')
      }
    } finally {
      setLoading(false)
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="chat-interface">
      <div className="messages">
        {messages.map((msg, i) => (
          <div key={i} className={`message message-${msg.role}`}>
            <span className="message-label">{msg.role === 'user' ? 'Tú' : 'IA'}</span>
            <p>{msg.text}</p>
          </div>
        ))}
        {loading && (
          <div className="message message-ai">
            <span className="message-label">IA</span>
            <p className="loading-dots">Generando respuesta<span>...</span></p>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {error && <p className="chat-error">{error}</p>}

      <div className="chat-input-area">
        <textarea
          placeholder="Escribe tu prompt aquí..."
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading || rateLimitActive}
          rows={3}
        />
        <p className="token-estimate">~{estimatedTokens} tokens estimados</p>
        <button
          className="btn-primary send-btn"
          onClick={handleSend}
          disabled={loading || rateLimitActive || !prompt.trim()}
        >
          {rateLimitActive ? 'Rate limit activo' : loading ? 'Enviando...' : 'Enviar'}
        </button>
      </div>
    </div>
  )
}
