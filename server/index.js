const express = require('express')
const cors    = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

// ── Routes ──────────────────────────────────────────────────────
app.use('/api/assets',      require('./routes/assets'))
app.use('/api/maintenance', require('./routes/maintenance'))
app.use('/api/categories',  require('./routes/categories'))

// Health check
app.get('/api/health', (_, res) => res.json({ ok: true }))

// ── Start ───────────────────────────────────────────────────────
const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`✅ Server chạy tại http://localhost:${PORT}`)
})
