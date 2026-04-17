export default function PlanBadge({ plan }) {
  const styles = {
    FREE: { background: '#6b7280', color: '#fff' },
    PRO: { background: '#2563eb', color: '#fff' },
    ENTERPRISE: { background: '#7c3aed', color: '#fff' },
  }

  const style = styles[plan] || styles.FREE

  return (
    <span className="plan-badge" style={style}>
      {plan || 'FREE'}
    </span>
  )
}
