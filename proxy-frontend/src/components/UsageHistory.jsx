import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p>{label}</p>
        <p>Tokens: {payload[0]?.value}</p>
        <p>Requests: {payload[0]?.payload?.requestCount}</p>
      </div>
    )
  }
  return null
}

export default function UsageHistory({ history }) {
  if (!history || history.length === 0) {
    return (
      <div className="usage-history">
        <h3>Historial de uso (últimos 7 días)</h3>
        <p className="no-data">Sin historial disponible</p>
      </div>
    )
  }

  return (
    <div className="usage-history">
      <h3>Historial de uso (últimos 7 días)</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={history} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="tokensUsed" fill="#2563eb" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
