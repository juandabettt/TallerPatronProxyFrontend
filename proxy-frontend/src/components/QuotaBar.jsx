export default function QuotaBar({ tokensUsed, tokensTotal }) {
  const total = tokensTotal || 1
  const pct = Math.min((tokensUsed / total) * 100, 100)

  let color = '#16a34a'
  if (pct >= 90) color = '#dc2626'
  else if (pct >= 70) color = '#ca8a04'

  return (
    <div className="quota-bar-container">
      <div className="quota-bar-label">
        {tokensUsed} / {tokensTotal} tokens usados
      </div>
      <div className="quota-bar-track">
        <div
          className="quota-bar-fill"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
    </div>
  )
}
