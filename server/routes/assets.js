const express       = require('express')
const router        = express.Router()
const { getDb, exec, all, get } = require('../db')

const toRow = (r) => ({
  id:         r.id,
  name:       r.name,
  category:   r.category,
  status:     r.status,
  assignedTo: r.assigned_to,
  location:   r.location,
  value:      r.value,
  purchased:  r.purchased,
  serial:     r.serial,
  createdAt:  r.created_at,
  updatedAt:  r.updated_at,
})

// GET /api/assets
router.get('/', async (req, res) => {
  try {
    const db   = await getDb()
    const rows = all(db, 'SELECT * FROM assets ORDER BY created_at DESC')
    res.json(rows.map(toRow))
  } catch (e) { res.status(500).json({ error: e.message }) }
})

// POST /api/assets
router.post('/', async (req, res) => {
  try {
    const { id, name, category, status, assignedTo, location, value, purchased, serial } = req.body
    if (!id || !name) return res.status(400).json({ error: 'id và name là bắt buộc' })
    const db = await getDb()
    if (get(db, 'SELECT id FROM assets WHERE id = ?', [id]))
      return res.status(409).json({ error: `Mã ${id} đã tồn tại` })
    exec(db,
      `INSERT INTO assets (id,name,category,status,assigned_to,location,value,purchased,serial)
       VALUES (?,?,?,?,?,?,?,?,?)`,
      [id, name, category ?? 'Thiết bị', status ?? 'Kho', assignedTo ?? '', location ?? '', value ?? 0, purchased ?? '', serial ?? '']
    )
    res.status(201).json(toRow(get(db, 'SELECT * FROM assets WHERE id = ?', [id])))
  } catch (e) { res.status(500).json({ error: e.message }) }
})

// PUT /api/assets/:id
router.put('/:id', async (req, res) => {
  try {
    const db = await getDb()
    if (!get(db, 'SELECT id FROM assets WHERE id = ?', [req.params.id]))
      return res.status(404).json({ error: 'Không tìm thấy tài sản' })
    const { name, category, status, assignedTo, location, value, purchased, serial } = req.body
    exec(db,
      `UPDATE assets SET name=?,category=?,status=?,assigned_to=?,location=?,value=?,purchased=?,serial=?,updated_at=datetime('now') WHERE id=?`,
      [name, category, status, assignedTo ?? '', location ?? '', value ?? 0, purchased ?? '', serial ?? '', req.params.id]
    )
    res.json(toRow(get(db, 'SELECT * FROM assets WHERE id = ?', [req.params.id])))
  } catch (e) { res.status(500).json({ error: e.message }) }
})

// DELETE /api/assets/:id
router.delete('/:id', async (req, res) => {
  try {
    const db = await getDb()
    if (!get(db, 'SELECT id FROM assets WHERE id = ?', [req.params.id]))
      return res.status(404).json({ error: 'Không tìm thấy tài sản' })
    exec(db, 'DELETE FROM maintenance WHERE asset_id = ?', [req.params.id])
    exec(db, 'DELETE FROM assets WHERE id = ?', [req.params.id])
    res.json({ deleted: req.params.id })
  } catch (e) { res.status(500).json({ error: e.message }) }
})

module.exports = router
