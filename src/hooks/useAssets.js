import { useState, useCallback } from 'react'
import { INITIAL_ASSETS, INITIAL_HISTORY } from '../data/assets'

export function useAssets() {
  const [assets, setAssets] = useState(INITIAL_ASSETS)
  const [history, setHistory] = useState(INITIAL_HISTORY)

  const addAsset = useCallback((asset) => {
    setAssets(prev => [...prev, asset])
  }, [])

  const updateAsset = useCallback((id, asset) => {
    setAssets(prev => prev.map(a => a.id === id ? asset : a))
  }, [])

  const deleteAsset = useCallback((id) => {
    setAssets(prev => prev.filter(a => a.id !== id))
  }, [])

  const addHistory = useCallback((assetId, record) => {
    setHistory(prev => ({
      ...prev,
      [assetId]: [...(prev[assetId] || []), record],
    }))
  }, [])

  const nextAssetId = () =>
    'TS' + String(assets.length + 1).padStart(3, '0')

  const nextHistoryId = () => {
    const allIds = Object.values(history).flat()
    return 'BT' + String(allIds.length + 1).padStart(3, '0')
  }

  return { assets, history, addAsset, updateAsset, deleteAsset, addHistory, nextAssetId, nextHistoryId }
}
