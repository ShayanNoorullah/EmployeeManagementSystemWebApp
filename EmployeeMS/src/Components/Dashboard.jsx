import React, { useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import axios from "axios";
import { API, DEMO } from '../config'

const NAV = [
  { group: 'Overview', items: [
    { to: '/dashboard', icon: 'speedometer2', label: 'Dashboard', end: true },
  ]},
  { group: 'Organisation', items: [
    { to: '/dashboard/employee', icon: 'people', label: 'Employees' },
    { to: '/dashboard/department', icon: 'diagram-3', label: 'Departments' },
    { to: '/dashboard/position', icon: 'briefcase', label: 'Positions' },
  ]},
  { group: 'Work', items: [
    { to: '/dashboard/project', icon: 'kanban', label: 'Projects' },
    { to: '/dashboard/task', icon: 'list-check', label: 'Tasks' },
    { to: '/dashboard/meetings', icon: 'calendar-event', label: 'Meetings' },
    { to: '/dashboard/attendance', icon: 'clock-history', label: 'Attendance' },
  ]},
  { group: 'People ops', items: [
    { to: '/dashboard/payroll', icon: 'cash-stack', label: 'Payroll' },
    { to: '/dashboard/performance', icon: 'graph-up-arrow', label: 'Performance' },
    { to: '/dashboard/leaves', icon: 'airplane', label: 'Leave requests' },
    { to: '/dashboard/training', icon: 'mortarboard', label: 'Training' },
    { to: '/dashboard/benefits', icon: 'gift', label: 'Benefits' },
    { to: '/dashboard/disciplinaryaction', icon: 'exclamation-octagon', label: 'Disciplinary' },
  ]},
]

const titleFor = (path) => {
  for (const g of NAV) for (const i of g.items) if (i.to === path) return i.label
  if (path.includes('/add_')) return 'Add record'
  if (path.includes('/edit_')) return 'Edit record'
  return 'Dashboard'
}

const Dashboard = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  axios.defaults.withCredentials = true
  const handleLogout = () => {
    axios.get(API + '/auth/logout')
    .then(result => {
      if(result.data.Status) {
        localStorage.removeItem("valid")
        navigate('/')
      }
    })
  }
  return (
    <div className={`app-shell ${open ? 'nav-open' : ''}`}>
      <aside className="sidebar">
        <Link to="/dashboard" className="brand-mark" onClick={() => setOpen(false)}>
          <span className="brand-logo"><i className="bi bi-people-fill"></i></span> Workforce EMS
        </Link>
        <nav>
          {NAV.map(g => (
            <div key={g.group} className="nav-group">
              <div className="nav-group-label">{g.group}</div>
              {g.items.map(i => (
                <NavLink key={i.to} to={i.to} end={i.end} className="side-link" onClick={() => setOpen(false)}>
                  <i className={`bi bi-${i.icon}`}></i><span>{i.label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <button className="side-link logout" onClick={handleLogout}>
          <i className="bi bi-box-arrow-left"></i><span>Sign out</span>
        </button>
      </aside>
      <div className="scrim" onClick={() => setOpen(false)}></div>
      <div className="main-col">
        <header className="topbar">
          <button className="menu-btn" aria-label="Open menu" onClick={() => setOpen(!open)}><i className="bi bi-list"></i></button>
          <h1 className="page-title">{titleFor(pathname)}</h1>
          <div className="topbar-right">
            {DEMO && <span className="demo-badge" title="Changes are saved in this browser only">Demo data</span>}
            <span className="avatar-sm"><i className="bi bi-person"></i></span>
          </div>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
