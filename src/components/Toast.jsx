export function Toast({ toast }) {
  if (!toast) return null
  return (
    <div style={{
      position: 'fixed', bottom: 28, left: '50%', transform: 'translateX(-50%)',
      background: toast.type === 'error' ? '#dc2626' : '#10b981',
      color: '#fff', padding: '12px 24px', borderRadius: 12,
      fontWeight: 600, fontSize: 14,
      boxShadow: '0 4px 20px #0003', zIndex: 999,
      pointerEvents: 'none',
    }}>
      {toast.msg}
    </div>
  )
}
