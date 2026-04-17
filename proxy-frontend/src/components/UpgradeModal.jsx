import { useState } from 'react'
import { upgradePlan } from '../services/api'

export default function UpgradeModal({ onClose, onUpgraded }) {
  const [cardNumber, setCardNumber] = useState('')
  const [expDate, setExpDate] = useState('')
  const [cvv, setCvv] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleUpgrade() {
    setLoading(true)
    setError('')
    try {
      await upgradePlan()
      onUpgraded()
    } catch {
      setError('Error al actualizar el plan. Intenta de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2>Cuota Agotada</h2>
        <p>Has alcanzado tu límite de tokens. Actualiza a PRO para continuar.</p>

        <div className="modal-field">
          <label>Número de tarjeta</label>
          <input
            type="text"
            placeholder="1234 5678 9012 3456"
            value={cardNumber}
            onChange={e => setCardNumber(e.target.value)}
            maxLength={19}
          />
        </div>
        <div className="modal-row">
          <div className="modal-field">
            <label>Fecha de vencimiento</label>
            <input
              type="text"
              placeholder="MM/AA"
              value={expDate}
              onChange={e => setExpDate(e.target.value)}
              maxLength={5}
            />
          </div>
          <div className="modal-field">
            <label>CVV</label>
            <input
              type="text"
              placeholder="123"
              value={cvv}
              onChange={e => setCvv(e.target.value)}
              maxLength={3}
            />
          </div>
        </div>

        {error && <p className="modal-error">{error}</p>}

        <div className="modal-actions">
          <button className="btn-secondary" onClick={onClose} disabled={loading}>
            Cancelar
          </button>
          <button className="btn-primary" onClick={handleUpgrade} disabled={loading}>
            {loading ? 'Procesando...' : 'Actualizar a PRO'}
          </button>
        </div>
      </div>
    </div>
  )
}
