import { useState, useEffect, useCallback } from 'react'
import { api } from '../services/api'

export function useAssets() {
  const [assets,     setAssets]     = useState([])
  const [history,    setHistory]    = useState({})
  const [categories, setCategories] = useState([])
  const [loading,    setLoading]    = useState(true)
  const [error,      setError]      = useState(null)

  useEffect(() => {
    Promise.all([api.assets.list(), api.maintenance.list(), api.categories.list()])
      .then(([assetList, maintList, catList]) => {
        setAssets(assetList)
        setCategories(catList)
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
    setHistory(prev => { const n = { ...prev }; delete n[id]; return n })
  }, [])

  // ── Maintenance ──────────────────────────────────────────────
  const addHistory = useCallback(async (assetId, record) => {
    const saved = await api.maintenance.create({ ...record, assetId })
    setHistory(prev => ({ ...prev, [assetId]: [...(prev[assetId] || []), saved] }))
    return saved
  }, [])

  const updateHistory = useCallback(async (id, assetId, record) => {
    const saved = await api.maintenance.update(id, record)
    setHistory(prev => ({
      ...prev,
      [assetId]: (prev[assetId] || []).map(r => r.id === id ? saved : r),
    }))
    return saved
  }, [])

  const deleteHistory = useCallback(async (id, assetId) => {
    await api.maintenance.delete(id)
    setHistory(prev => ({
      ...prev,
      [assetId]: (prev[assetId] || []).filter(r => r.id !== id),
    }))
  }, [])

  // ── Categories ───────────────────────────────────────────────
  const addCategory = useCallback(async (body) => {
    const saved = await api.categories.create(body)
    setCategories(prev => [...prev, saved])
    return saved
  }, [])

  const updateCategory = useCallback(async (id, body) => {
    const saved = await api.categories.update(id, body)
    setCategories(prev => prev.map(c => c.id === id ? saved : c))
    return saved
  }, [])

  const deleteCategory = useCallback(async (id) => {
    await api.categories.delete(id)
    setCategories(prev => prev.filter(c => c.id !== id))
  }, [])

  // ── ID helpers ───────────────────────────────────────────────
  const nextAssetId = () => 'TS' + String(assets.length + 1).padStart(3, '0')
  const nextHistoryId = () => {
    const total = Object.values(history).reduce((s, arr) => s + arr.length, 0)
    return 'BT' + String(total + 1).padStart(3, '0')
  }

  return {
    assets, history, categories, loading, error,
    addAsset, updateAsset, deleteAsset,
    addHistory, updateHistory, deleteHistory,
    addCategory, updateCategory, deleteCategory,
    nextAssetId, nextHistoryId,
  }
}
