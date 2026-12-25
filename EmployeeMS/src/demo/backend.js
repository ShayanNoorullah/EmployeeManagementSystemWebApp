// In-browser stand-in for the Express + MySQL API, used for the hosted demo
// (build with VITE_DEMO=true). It answers the same routes with the same
// response shapes, keeps its data in localStorage and starts from sample data,
// so every screen works without a server.
import axios from 'axios'
import { seed, avatar } from './seed'

const KEY = 'ems.demo.v1'
const SESSION = 'ems.demo.session'

let db = load()

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    if (saved && saved.version === 1) return saved
  } catch { /* fall through to fresh data */ }
  const fresh = seed()
  localStorage.setItem(KEY, JSON.stringify(fresh))
  return fresh
}
const save = () => localStorage.setItem(KEY, JSON.stringify(db))
export function resetDemo() { db = seed(); save(); localStorage.removeItem(SESSION); localStorage.removeItem('valid') }

const session = () => { try { return JSON.parse(localStorage.getItem(SESSION)) } catch { return null } }

// Route names the frontend uses, mapped to tables.
const TABLES = {
  department: 'department', payroll: 'payroll', performance: 'performance', leaves: 'leaves',
  attendance: 'attendance', training: 'training', benefits: 'benefits', meetings: 'meetings',
  disciplinaryaction: 'disciplinaryaction', position: 'empposition', project: 'project',
  task: 'task', employee: 'employee',
}
const NUMERIC = new Set(['salary', 'department_id', 'position_id', 'meeting_id', 'emp_id', 'employee_id',
  'project_id', 'numberofemployees', 'basicsalary', 'bonus', 'deduction', 'netsalary', 'payperiod',
  'ratings', 'duration', 'minsalary', 'maxsalary'])

const ok = (extra = {}) => ({ Status: true, ...extra })
const fail = (Error) => ({ Status: false, Error })
const publicRow = (row) => { const { password, ...rest } = row; return rest } // never return passwords

function clean(table, body) {
  const row = {}
  for (const [k, v] of Object.entries(body || {})) {
    if (k === 'id') continue
    row[k] = NUMERIC.has(k) && v !== '' && v != null && !isNaN(Number(v)) ? Number(v) : v
  }
  if (table === 'payroll' && ('basicsalary' in row || 'bonus' in row || 'deduction' in row)) {
    row.netsalary = (Number(row.basicsalary) || 0) + (Number(row.bonus) || 0) - (Number(row.deduction) || 0)
  }
  return row
}

function validate(table, row) {
  if (table === 'employee') {
    if (!row.name || !row.email) return 'Name and email are required.'
    if (db.employee.some(e => e.email.toLowerCase() === String(row.email).toLowerCase() && e.id !== row.id))
      return 'An employee with that email already exists.'
  }
  return null
}

const fileToDataUrl = (file) => new Promise((resolve) => {
  if (!(file instanceof Blob)) return resolve('')
  const r = new FileReader()
  r.onload = () => resolve(r.result)
  r.onerror = () => resolve('')
  r.readAsDataURL(file)
})

async function bodyOf(config) {
  const d = config.data
  if (d instanceof FormData) {
    const out = {}
    for (const [k, v] of d.entries()) out[k] = v instanceof Blob ? await fileToDataUrl(v) : v
    return out
  }
  if (typeof d === 'string') { try { return JSON.parse(d) } catch { return {} } }
  return d || {}
}

async function handle(method, path, body) {
  // Session routes
  if (path === '/verify') {
    const s = session()
    return s ? ok({ role: s.role, id: s.id }) : fail('Not autheticated')
  }
  if (path === '/auth/adminlogin') {
    const a = db.admin.find(x => x.email.toLowerCase() === String(body.email || '').toLowerCase() && x.password === body.password)
    if (!a) return { loginStatus: false, Error: 'wrong email or password' }
    localStorage.setItem(SESSION, JSON.stringify({ role: 'admin', id: a.id }))
    return { loginStatus: true }
  }
  if (path === '/employee/employee_login') {
    const e = db.employee.find(x => x.email.toLowerCase() === String(body.email || '').toLowerCase())
    if (!e) return { loginStatus: false, Error: 'Email not found.' }
    if (e.password !== body.password) return { loginStatus: false, Error: 'Incorrect password.' }
    localStorage.setItem(SESSION, JSON.stringify({ role: 'employee', id: e.id }))
    return { loginStatus: true, id: e.id }
  }
  if (path === '/auth/logout' || path === '/employee/logout') { localStorage.removeItem(SESSION); return ok() }
  let m = path.match(/^\/employee\/detail\/(\d+)$/)
  if (m) return db.employee.filter(e => e.id === +m[1]).map(publicRow)

  // Dashboard figures
  if (path === '/auth/admin_count') return ok({ Result: [{ admin: db.admin.length }] })
  if (path === '/auth/employee_count') return ok({ Result: [{ employee: db.employee.length }] })
  if (path === '/auth/salary_count') return ok({ Result: [{ salaryOFEmp: db.employee.reduce((s, e) => s + (Number(e.salary) || 0), 0) }] })
  if (path === '/auth/admin_records') return ok({ Result: db.admin.map(publicRow) })

  // Generic CRUD: /auth/<route>, /auth/<route>/:id, add_<route>, edit_<route>/:id, delete_<route>/:id
  m = path.match(/^\/auth\/(add_|edit_|delete_)?([a-z]+)(?:\/(\d+))?$/)
  if (m && TABLES[m[2]]) {
    const [, op, route, idStr] = m
    const table = TABLES[route]
    const rows = db[table]
    const id = idStr ? Number(idStr) : null
    if (!op && method === 'get') {
      const list = id == null ? rows : rows.filter(r => r.id === id)
      return ok({ Result: list.map(publicRow) })
    }
    if (op === 'add_' && method === 'post') {
      const row = { id: (db.seq[table] = (db.seq[table] || rows.length) + 1), ...clean(table, body) }
      const err = validate(table, row); if (err) return fail(err)
      if (table === 'employee' && !row.image) row.image = avatar(row.name, row.id)
      rows.push(row); save(); return ok()
    }
    if (op === 'edit_' && method === 'put') {
      const row = rows.find(r => r.id === id); if (!row) return fail('Record not found')
      const next = { ...row, ...clean(table, body), id }
      if (table === 'employee' && !next.image) next.image = row.image
      const err = validate(table, next); if (err) return fail(err)
      Object.assign(row, next); save(); return ok({ Result: { affectedRows: 1 } })
    }
    if (op === 'delete_' && method === 'delete') {
      const i = rows.findIndex(r => r.id === id); if (i < 0) return fail('Record not found')
      rows.splice(i, 1); save(); return ok({ Result: { affectedRows: 1 } })
    }
  }
  return null
}

export function installDemoBackend() {
  axios.defaults.adapter = async (config) => {
    const url = new URL(config.url, 'http://demo.local')
    const method = (config.method || 'get').toLowerCase()
    const body = await bodyOf(config)
    await new Promise(r => setTimeout(r, 60)) // feel like a network call
    const data = await handle(method, url.pathname.replace(/\/+$/, '') || '/', body)
    if (data == null) {
      return Promise.reject(Object.assign(new Error('Not found'), { config, response: { status: 404, data: 'Not found', config } }))
    }
    return { data, status: 200, statusText: 'OK', headers: {}, config, request: {} }
  }
}
