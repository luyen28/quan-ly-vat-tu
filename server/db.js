const initSqlJs = require('sql.js')
const fs        = require('fs')
const path      = require('path')

const DB_PATH = path.join(__dirname, 'data.db')

let _db   = null
let _save = null

async function getDb() {
  if (_db) return _db

  const SQL = await initSqlJs()

  // Load existing file or create new
  _db = fs.existsSync(DB_PATH)
    ? new SQL.Database(fs.readFileSync(DB_PATH))
    : new SQL.Database()

  // Persist to disk after every write
  _save = () => {
    const buf = _db.export()
    fs.writeFileSync(DB_PATH, Buffer.from(buf))
  }

  // Create tables
  _db.run(`
    CREATE TABLE IF NOT EXISTS assets (
      id          TEXT PRIMARY KEY,
      name        TEXT NOT NULL,
      category    TEXT NOT NULL DEFAULT 'Thiết bị',
      status      TEXT NOT NULL DEFAULT 'Kho',
      assigned_to TEXT NOT NULL DEFAULT '',
      location    TEXT NOT NULL DEFAULT '',
      value       INTEGER NOT NULL DEFAULT 0,
      purchased   TEXT NOT NULL DEFAULT '',
      serial      TEXT NOT NULL DEFAULT '',
      created_at  TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS categories (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT NOT NULL UNIQUE,
    icon       TEXT NOT NULL DEFAULT '📦',
    sort_order INTEGER NOT NULL DEFAULT 0
  );

  -- Seed default categories if empty
  INSERT OR IGNORE INTO categories (name, icon, sort_order) VALUES
    ('Máy tính', '💻', 1),
    ('Văn phòng', '🪑', 2),
    ('Xe cộ',    '🚗', 3),
    ('Thiết bị', '📱', 4),
    ('Phần mềm', '💿', 5);

  CREATE TABLE IF NOT EXISTS maintenance (
      id         TEXT PRIMARY KEY,
      asset_id   TEXT NOT NULL,
      type       TEXT NOT NULL DEFAULT 'Bảo trì',
      date       TEXT NOT NULL,
      tech       TEXT NOT NULL DEFAULT '',
      desc       TEXT NOT NULL DEFAULT '',
      cost       INTEGER NOT NULL DEFAULT 0,
      result     TEXT NOT NULL DEFAULT 'Đang xử lý',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `)
  _save()

  return _db
}

// Helper: run a write statement and persist
function exec(db, sql, params = []) {
  db.run(sql, params)
  _save()
}

// Helper: query all rows as objects
function all(db, sql, params = []) {
  const stmt = db.prepare(sql)
  stmt.bind(params)
  const rows = []
  while (stmt.step()) rows.push(stmt.getAsObject())
  stmt.free()
  return rows
}

// Helper: query first row
function get(db, sql, params = []) {
  return all(db, sql, params)[0] ?? null
}

module.exports = { getDb, exec, all, get }
