const express = require('express')
const router  = express.Router()
const { getDb, exec, all, get } = require('../db')

// GET /api/categories
router.get('/', async (req, res) => {
  try {
    const db   = await getDb()
    const rows = all(db, 'SELECT * FROM categories ORDER BY sort_order ASC, name ASC')
    res.json(rows)
  } catch (e) { res.status(500).json({ error: e.message }) }
})

// POST /api/categories
router.post('/', async (req, res) => {
  try {
    const { name, icon } = req.body
    if (!name?.trim()) return res.status(400).json({ error: 'Tên loại là bắt buộc' })
    const db = await getDb()
    if (get(db, 'SELECT id FROM categories WHERE name = ?', [name.trim()]))
      return res.status(409).json({ error: `Loại "${name}" đã tồn tại` })
    const maxOrder = get(db, 'SELECT MAX(sort_order) as m FROM categories')?.m ?? 0
    exec(db, 'INSERT INTO categories (name, icon, sort_order) VALUES (?, ?, ?)',
      [name.trim(), icon?.trim() || '📦', maxOrder + 1])
    const row = get(db, 'SELECT * FROM categories WHERE name = ?', [name.trim()])
    res.status(201).json(row)
  } catch (e) { res.status(500).json({ error: e.message }) }
})

// PUT /api/categories/:id
router.put('/:id', async (req, res) => {
  try {
    const db = await getDb()
    if (!get(db, 'SELECT id FROM categories WHERE id = ?', [req.params.id]))
      return res.status(404).json({ error: 'Không tìm thấy loại tài sản' })
    const { name, icon } = req.body
    exec(db, 'UPDATE categories SET name = ?, icon = ? WHERE id = ?',
      [name.trim(), icon?.trim() || '📦', req.params.id])
    res.json(get(db, 'SELECT * FROM categories WHERE id = ?', [req.params.id]))
  } catch (e) { res.status(500).json({ error: e.message }) }
})

// DELETE /api/categories/:id
router.delete('/:id', async (req, res) => {
  try {
    const db = await getDb()
    const cat = get(db, 'SELECT * FROM categories WHERE id = ?', [req.params.id])
    if (!cat) return res.status(404).json({ error: 'Không tìm thấy loại tài sản' })
    const inUse = get(db, 'SELECT id FROM assets WHERE category = ?', [cat.name])
    if (inUse) return res.status(400).json({ error: `Không thể xóa: có tài sản đang dùng loại "${cat.name}"` })
    exec(db, 'DELETE FROM categories WHERE id = ?', [req.params.id])
    res.json({ deleted: req.params.id })
  } catch (e) { res.status(500).json({ error: e.message }) }
})

module.exports = router
