import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { API } from '../config'

const money = (n) => 'Rs ' + Number(n || 0).toLocaleString('en-PK')
const list = (path) => axios.get(API + path).then(r => (r.data.Status ? r.data.Result : [])).catch(() => [])

const Home = () => {
  const [adminTotal, setAdminTotal] = useState(0)
  const [employeeTotal, setemployeeTotal] = useState(0)
  const [salaryTotal, setSalaryTotal] = useState(0)
  const [admins, setAdmins] = useState([])
  const [extra, setExtra] = useState({ departments: [], tasks: [], leaves: [], meetings: [] })

  useEffect(() => {
    axios.get(API + '/auth/admin_count').then(r => { if (r.data.Status) setAdminTotal(r.data.Result[0].admin) })
    axios.get(API + '/auth/employee_count').then(r => { if (r.data.Status) setemployeeTotal(r.data.Result[0].employee) })
    axios.get(API + '/auth/salary_count').then(r => { if (r.data.Status) setSalaryTotal(r.data.Result[0].salaryOFEmp) })
    axios.get(API + '/auth/admin_records').then(r => { if (r.data.Status) setAdmins(r.data.Result) })
    Promise.all([list('/auth/department'), list('/auth/task'), list('/auth/leaves'), list('/auth/meetings')])
      .then(([departments, tasks, leaves, meetings]) => setExtra({ departments, tasks, leaves, meetings }))
  }, [])

  const today = new Date().toISOString().slice(0, 10)
  const openTasks = extra.tasks.filter(t => String(t.status).toLowerCase() !== 'completed')
  const upcoming = extra.meetings.filter(m => String(m.date).slice(0, 10) >= today)
    .sort((a, b) => String(a.date).localeCompare(String(b.date))).slice(0, 4)

  const stats = [
    { label: 'Employees', value: employeeTotal, icon: 'people', to: '/dashboard/employee', tone: 'blue' },
    { label: 'Monthly salaries', value: money(salaryTotal), icon: 'cash-stack', to: '/dashboard/payroll', tone: 'green' },
    { label: 'Departments', value: extra.departments.length, icon: 'diagram-3', to: '/dashboard/department', tone: 'violet' },
    { label: 'Open tasks', value: openTasks.length, icon: 'list-check', to: '/dashboard/task', tone: 'amber' },
  ]

  return (
    <div className='home'>
      <div className='stat-grid'>
        {stats.map(s => (
          <Link to={s.to} key={s.label} className={`stat-card tone-${s.tone}`}>
            <span className='stat-icon'><i className={`bi bi-${s.icon}`}></i></span>
            <div>
              <div className='stat-label'>{s.label}</div>
              <div className='stat-value'>{s.value}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className='home-grid'>
        <section className='panel'>
          <div className='panel-head'><h3>Upcoming meetings</h3><Link to='/dashboard/meetings'>View all</Link></div>
          {upcoming.length === 0 ? <p className='empty'>No meetings scheduled.</p> : (
            <ul className='simple-list'>
              {upcoming.map(m => (
                <li key={m.id}>
                  <div><strong>{m.title}</strong><span>{m.location}</span></div>
                  <span className='pill'>{String(m.date).slice(0, 10)} · {m.starttime}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className='panel'>
          <div className='panel-head'><h3>Open tasks</h3><Link to='/dashboard/task'>View all</Link></div>
          {openTasks.length === 0 ? <p className='empty'>Nothing open right now.</p> : (
            <ul className='simple-list'>
              {openTasks.slice(0, 4).map(t => (
                <li key={t.id}>
                  <div><strong>{t.name}</strong><span>Due {String(t.duedate).slice(0, 10)}</span></div>
                  <span className={`pill ${String(t.status).toLowerCase().includes('progress') ? 'pill-blue' : 'pill-amber'}`}>{t.status}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className='panel'>
          <div className='panel-head'><h3>Administrators</h3><span className='muted'>{adminTotal} total</span></div>
          <ul className='simple-list'>
            {admins.map(a => (
              <li key={a.id || a.email}><div><strong>{a.email}</strong><span>Full access</span></div><span className='pill pill-green'>Admin</span></li>
            ))}
          </ul>
        </section>
        <section className='panel'>
          <div className='panel-head'><h3>Leave requests</h3><Link to='/dashboard/leaves'>View all</Link></div>
          {extra.leaves.length === 0 ? <p className='empty'>No leave requests.</p> : (
            <ul className='simple-list'>
              {extra.leaves.slice(0, 4).map(l => (
                <li key={l.id}><div><strong>{l.type}</strong><span>{l.reason}</span></div><span className='pill'>{String(l.startdate).slice(0, 10)}</span></li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}

export default Home
