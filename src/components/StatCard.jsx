export function StatCard({ label, value, icon, accent }) {
  return (
    <div style={{
      background: '#fff', borderRadius: 16, padding: '20px 24px',
      flex: 1, minWidth: 150,
      boxShadow: '0 1px 4px #0001',
      borderLeft: `4px solid ${accent}`,
      display: 'flex', alignItems: 'center', gap: 16,
    }}>
      <div style={{ fontSize: 28 }}>{icon}</div>
      <div>
        <div style={{ fontSize: 22, fontWeight: 700, color: '#1e293b' }}>{value}</div>
        <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{label}</div>
      </div>
    </div>
  )
}
