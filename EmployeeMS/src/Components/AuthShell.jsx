import React from 'react'
import { Link } from 'react-router-dom'
import { DEMO } from '../config'

// Shared layout for the sign-in screens: brand panel on the left, form card on the right.
const AuthShell = ({ title, subtitle, children, hint }) => (
  <div className='auth-page'>
    <aside className='auth-brand'>
      <Link to='/' className='brand-mark'><span className='brand-logo'><i className='bi bi-people-fill'></i></span> Workforce EMS</Link>
      <div className='auth-brand-copy'>
        <h1>People, payroll and projects in one place.</h1>
        <p>Manage employees, departments, attendance, leave, payroll and performance reviews from a single dashboard.</p>
        <ul>
          <li><i className='bi bi-check2-circle'></i> Role-based access for admins and employees</li>
          <li><i className='bi bi-check2-circle'></i> Payroll with automatic net salary</li>
          <li><i className='bi bi-check2-circle'></i> Tasks, meetings, training and benefits</li>
        </ul>
      </div>
      <small className='auth-foot'>React · Express · MySQL</small>
    </aside>
    <main className='auth-main'>
      <div className='auth-card'>
        <h2>{title}</h2>
        {subtitle && <p className='text-muted mb-4'>{subtitle}</p>}
        {children}
        {DEMO && hint && <div className='demo-hint'><i className='bi bi-info-circle'></i><div>{hint}</div></div>}
      </div>
    </main>
  </div>
)

export default AuthShell
