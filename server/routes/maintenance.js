const express       = require('express')
const router        = express.Router()
const { getDb, exec, all, get } = require('../db')

const toRow = (r) => ({
  id:        r.id,
  assetId:   r.asset_id,
  type:      r.type,
  date:      r.date,
  tech:      r.tech,
  desc:      r.desc,
  cost:      r.cost,
  result:    r.result,
  createdAt: r.created_at,
})

// GET /api/maintenance?assetId=
router.get('/', async (req, res) => {
  try {
    const db   = await getDb()
    const rows = req.query.assetId
      ? all(db, 'SELECT * FROM maintenance WHERE asset_id = ? ORDER BY date DESC', [req.query.assetId])
      : all(db, 'SELECT * FROM maintenance ORDER BY date DESC')
    res.json(rows.map(toRow))
  } catch (e) { res.status(500).json({ error: e.message }) }
})

// POST /api/maintenance
router.post('/', async (req, res) => {
  try {
    const { id, assetId, type, date, tech, desc, cost, result } = req.body
    if (!id || !assetId || !date) return res.status(400).json({ error: 'id, assetId, date là bắt buộc' })
    const db = await getDb()
    if (!get(db, 'SELECT id FROM assets WHERE id = ?', [assetId]))
      return res.status(404).json({ error: 'Tài sản không tồn tại' })
    exec(db,
      `INSERT INTO maintenance (id,asset_id,type,date,tech,desc,cost,result) VALUES (?,?,?,?,?,?,?,?)`,
      [id, assetId, type ?? 'Bảo trì', date, tech ?? '', desc ?? '', cost ?? 0, result ?? 'Đang xử lý']
    )
    res.status(201).json(toRow(get(db, 'SELECT * FROM maintenance WHERE id = ?', [id])))
  } catch (e) { res.status(500).json({ error: e.message }) }
})

// PUT /api/maintenance/:id
router.put('/:id', async (req, res) => {
  try {
    const db = await getDb()
    if (!get(db, 'SELECT id FROM maintenance WHERE id = ?', [req.params.id]))
      return res.status(404).json({ error: 'Không tìm thấy bản ghi' })
    const { type, date, tech, desc, cost, result } = req.body
    exec(db,
      `UPDATE maintenance SET type=?,date=?,tech=?,desc=?,cost=?,result=? WHERE id=?`,
      [type, date, tech ?? '', desc ?? '', cost ?? 0, result, req.params.id]
    )
    res.json(toRow(get(db, 'SELECT * FROM maintenance WHERE id = ?', [req.params.id])))
  } catch (e) { res.status(500).json({ error: e.message }) }
})

// DELETE /api/maintenance/:id
router.delete('/:id', async (req, res) => {
  try {
    const db = await getDb()
    if (!get(db, 'SELECT id FROM maintenance WHERE id = ?', [req.params.id]))
      return res.status(404).json({ error: 'Không tìm thấy bản ghi' })
    exec(db, 'DELETE FROM maintenance WHERE id = ?', [req.params.id])
    res.json({ deleted: req.params.id })
  } catch (e) { res.status(500).json({ error: e.message }) }
})

module.exports = router
