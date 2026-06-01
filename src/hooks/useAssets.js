import { useState, useEffect, useCallback } from 'react'
import { api } from '../services/api'

export function useAssets() {
  const [assets, setAssets]   = useState([])
  const [history, setHistory] = useState({}) // { assetId: [records] }
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  // ── Initial load ─────────────────────────────────────────────
  useEffect(() => {
    Promise.all([api.assets.list(), api.maintenance.list()])
      .then(([assetList, maintList]) => {
        setAssets(assetList)
        // Group maintenance by assetId
        const grouped = {}
        for (const r of maintList) {
          if (!grouped[r.assetId]) grouped[r.assetId] = []
          grouped[r.assetId].push(r)
        }
        setHistory(grouped)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  // ── Assets ───────────────────────────────────────────────────
  const addAsset = useCallback(async (asset) => {
    const saved = await api.assets.create(asset)
    setAssets(prev => [saved, ...prev])
    return saved
  }, [])

  const updateAsset = useCallback(async (id, asset) => {
    const saved = await api.assets.update(id, asset)
    setAssets(prev => prev.map(a => a.id === id ? saved : a))
    return saved
  }, [])

  const deleteAsset = useCallback(async (id) => {
    await api.assets.delete(id)
    setAssets(prev => prev.filter(a => a.id !== id))
    setHistory(prev => {
      const next = { ...prev }
      delete next[id]
      return next
    })
  }, [])

  // ── Maintenance ──────────────────────────────────────────────
  const addHistory = useCallback(async (assetId, record) => {
    const saved = await api.maintenance.create({ ...record, assetId })
    setHistory(prev => ({
      ...prev,
      [assetId]: [...(prev[assetId] || []), saved],
    }))
    return saved
  }, [])

  // ── ID helpers ───────────────────────────────────────────────
  const nextAssetId = () =>
    'TS' + String(assets.length + 1).padStart(3, '0')

  const nextHistoryId = () => {
    const total = Object.values(history).reduce((s, arr) => s + arr.length, 0)
    return 'BT' + String(total + 1).padStart(3, '0')
  }

  return {
    assets, history, loading, error,
    addAsset, updateAsset, deleteAsset, addHistory,
    nextAssetId, nextHistoryId,
  }
}
