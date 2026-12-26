/* Spiderclimbs 3D Sudoku server: the small API between embed/sudoku.js and your MySQL (or MariaDB) database.
 * Setup:  npm install  ->  copy .env.example to .env (or set the same variables in your host's panel)  ->  npm start
 * The tables are created on start if they are missing (or run sudoku-mysql.sql yourself in phpMyAdmin).
 * Then point the embed at it:  <div data-spiderclimbs-sudoku data-api="https://your-site.com/sudoku-api"></div>
 * The browser sends POST {"fn": "sudoku_login" | "sudoku_save" | "sudoku_finish", "args": {...}} to any path and gets
 * JSON back, or {"message": "..."} with status 400 on an error. The PIN is checked on every call (bcrypt hashes only),
 * and a name is locked for 10 minutes after 5 wrong PINs. */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

// read .env next to this file, without overriding variables the host already set
try {
  fs.readFileSync(path.join(__dirname, '.env'), 'utf8').split(/\r?\n/).forEach((l) => {
    const m = l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  });
} catch (e) { /* no .env file: use the environment */ }

const env = process.env;
const pool = mysql.createPool({
  host: env.DB_HOST || '127.0.0.1', port: +(env.DB_PORT || 3306), database: env.DB_NAME,
  user: env.DB_USER, password: env.DB_PASSWORD, connectionLimit: 5, charset: 'utf8mb4', multipleStatements: false
});
const ORIGINS = (env.ALLOWED_ORIGINS || '*').split(',').map((o) => o.trim().replace(/\/$/, '')).filter(Boolean);
const NET_ERR = 'Could not reach the server. Try again, or play without saving.';

class UserError extends Error {}

// checks name + PIN and returns {id, name, is_new}; creates the user when create is true and the name is free
async function auth(name, pin, create) {
  if (typeof name !== 'string' || !/^[A-Za-z0-9_]{3,20}$/.test(name)) throw new UserError('Username must be 3-20 letters, numbers or _');
  if (typeof pin !== 'string' || !/^[0-9]{4,6}$/.test(pin)) throw new UserError('PIN must be 4-6 digits');
  const [rows] = await pool.execute('SELECT id, name, pin_hash, fails, locked_until > NOW() AS locked FROM sudoku_users WHERE name = ?', [name]);
  const u = rows[0];
  if (!u) {
    if (!create) throw new UserError('Unknown username');
    try {
      const [r] = await pool.execute('INSERT INTO sudoku_users (name, pin_hash) VALUES (?, ?)', [name, await bcrypt.hash(pin, 10)]);
      return { id: r.insertId, name, is_new: true };
    } catch (e) {
      if (e.code === 'ER_DUP_ENTRY') return auth(name, pin, false); // someone took the name a moment ago
      throw e;
    }
  }
  if (u.locked) throw new UserError('Too many wrong PINs. Try again in 10 minutes');
  if (!(await bcrypt.compare(pin, u.pin_hash))) {
    // MySQL applies SET left to right, so fails is already the new count when locked_until is worked out
    await pool.execute('UPDATE sudoku_users SET fails = fails + 1, locked_until = IF(fails >= 5, NOW() + INTERVAL 10 MINUTE, NULL) WHERE id = ?', [u.id]);
    throw new UserError('Wrong PIN');
  }
  if (u.fails > 0) await pool.execute('UPDATE sudoku_users SET fails = 0, locked_until = NULL WHERE id = ?', [u.id]);
  return { id: u.id, name: u.name, is_new: false };
}

const FN = {
  // returns {name, is_new, save, best:{easy,medium,hard}}
  async sudoku_login(a) {
    const u = await auth(a.p_name, a.p_pin, true);
    const [s] = await pool.execute('SELECT state FROM sudoku_saves WHERE user_id = ?', [u.id]);
    const [t] = await pool.execute('SELECT diff, MIN(seconds) AS m FROM sudoku_times WHERE user_id = ? GROUP BY diff', [u.id]);
    const best = {}; t.forEach((r) => { best[r.diff] = Number(r.m); });
    return { name: u.name, is_new: u.is_new, save: s[0] ? JSON.parse(s[0].state) : null, best };
  },
  async sudoku_save(a) {
    const u = await auth(a.p_name, a.p_pin, false);
    if (!a.p_state || typeof a.p_state !== 'object' || Array.isArray(a.p_state)) throw new UserError('Nothing to save');
    const state = JSON.stringify(a.p_state);
    if (Buffer.byteLength(state) > 4000) throw new UserError('Save too large');
    await pool.execute('INSERT INTO sudoku_saves (user_id, state) VALUES (?, ?) ON DUPLICATE KEY UPDATE state = VALUES(state), updated_at = NOW()', [u.id, state]);
    return null;
  },
  // records a finished game, clears the save, returns the best time for that level
  async sudoku_finish(a) {
    const u = await auth(a.p_name, a.p_pin, false);
    const diff = a.p_diff, secs = Number(a.p_seconds);
    if (!['easy', 'medium', 'hard'].includes(diff)) throw new UserError('Unknown level');
    if (!Number.isInteger(secs) || secs < 20 || secs > 86400) throw new UserError('That time looks wrong');
    const c = await pool.getConnection();
    try {
      await c.beginTransaction();
      await c.execute('INSERT INTO sudoku_times (user_id, diff, seconds) VALUES (?, ?, ?)', [u.id, diff, secs]);
      await c.execute('DELETE FROM sudoku_saves WHERE user_id = ?', [u.id]);
      await c.commit();
    } catch (e) { await c.rollback(); throw e; } finally { c.release(); }
    const [r] = await pool.execute('SELECT MIN(seconds) AS m FROM sudoku_times WHERE user_id = ? AND diff = ?', [u.id, diff]);
    return Number(r[0].m);
  }
};

function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(status === 204 ? undefined : JSON.stringify(data === undefined ? null : data));
}

const server = http.createServer((req, res) => {
  const origin = (req.headers.origin || '').replace(/\/$/, '');
  if (ORIGINS.includes('*')) res.setHeader('Access-Control-Allow-Origin', '*');
  else if (origin && ORIGINS.includes(origin)) { res.setHeader('Access-Control-Allow-Origin', origin); res.setHeader('Vary', 'Origin'); }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Max-Age', '86400');
  if (req.method === 'OPTIONS') return send(res, 204);
  if (req.method === 'GET') return send(res, 200, { ok: true, service: 'spiderclimbs sudoku' }); // health check
  if (req.method !== 'POST') return send(res, 405, { message: 'Use POST' });

  let body = '', size = 0;
  req.setEncoding('utf8');
  req.on('data', (d) => { size += d.length; if (size > 20000) { send(res, 413, { message: 'Too large' }); req.destroy(); } else body += d; });
  req.on('end', async () => {
    if (res.writableEnded) return;
    let q; try { q = JSON.parse(body); } catch (e) { return send(res, 400, { message: 'Bad request' }); }
    const fn = q && typeof q.fn === 'string' && Object.prototype.hasOwnProperty.call(FN, q.fn) ? FN[q.fn] : null;
    if (!fn) return send(res, 400, { message: 'Unknown function' });
    try {
      send(res, 200, await fn(q.args && typeof q.args === 'object' ? q.args : {}));
    } catch (e) {
      if (e instanceof UserError) return send(res, 400, { message: e.message });
      console.error('sudoku-server:', e.message);
      const down = ['ECONNREFUSED', 'ETIMEDOUT', 'ENOTFOUND', 'PROTOCOL_CONNECTION_LOST', 'ER_ACCESS_DENIED_ERROR', 'ER_BAD_DB_ERROR'].includes(e.code);
      send(res, down ? 503 : 500, { message: down ? NET_ERR : 'Server error. Try again later.' });
    }
  });
});

async function setup() {
  const sql = fs.readFileSync(path.join(__dirname, 'sudoku-mysql.sql'), 'utf8').replace(/^--.*$/gm, '');
  for (const st of sql.split(';').map((s) => s.trim()).filter(Boolean)) await pool.query(st);
  console.log('Sudoku tables are ready in database ' + env.DB_NAME + '.');
}

if (process.argv.includes('--setup')) setup().then(() => pool.end(), (e) => { console.error('Setup failed: ' + e.message); process.exit(1); });
else {
  // create missing tables, but start anyway if the database is down for now (calls then answer "could not reach")
  setup().catch((e) => console.error('Could not prepare the tables yet: ' + e.message));
  server.listen(+(env.PORT || 3000), () => console.log('Sudoku server listening on port ' + (env.PORT || 3000)));
}
