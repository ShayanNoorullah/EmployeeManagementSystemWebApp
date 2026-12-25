import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { API, imageUrl } from '../config'

const money = (n) => 'Rs ' + Number(n || 0).toLocaleString('en-PK')
const list = (path) => axios.get(API + path).then(r => (r.data.Status ? r.data.Result : [])).catch(() => [])
const day = (d) => String(d || '').slice(0, 10)

const EmployeeDetail = () => {
    const [employee, setEmployee] = useState(null)
    const [info, setInfo] = useState({ department: null, position: null, tasks: [], leaves: [], payroll: [] })
    const {id} = useParams()
    const navigate = useNavigate()
    axios.defaults.withCredentials = true

    useEffect(() => {
        // Only the signed-in employee (or an admin) may open this page.
        axios.get(API + '/verify').then(r => {
            if (!r.data.Status || (r.data.role === 'employee' && String(r.data.id) !== String(id))) navigate('/employee_login')
        }).catch(() => {})
        axios.get(API + '/employee/detail/'+id)
        .then(result => setEmployee(result.data[0] || {}))
        .catch(err => console.log(err))
    }, [id])

    useEffect(() => {
        if (!employee || !employee.id) return
        Promise.all([list('/auth/department'), list('/auth/position'), list('/auth/task'), list('/auth/leaves'), list('/auth/payroll')])
          .then(([deps, pos, tasks, leaves, payroll]) => setInfo({
            department: deps.find(d => d.id === employee.department_id),
            position: pos.find(p => p.id === employee.position_id),
            tasks: tasks.filter(t => t.employee_id === employee.id),
            leaves: leaves.filter(l => l.emp_id === employee.id),
            payroll: payroll.filter(p => p.emp_id === employee.id),
          }))
    }, [employee])

    const handleLogout = () => {
        axios.get(API + '/employee/logout')
        .then(result => {
          if(result.data.Status) {
            localStorage.removeItem("valid")
            navigate('/')
          }
        }).catch(err => console.log(err))
    }

    if (!employee) return <div className='profile-page'><p className='empty'>Loading…</p></div>
    const pay = info.payroll[info.payroll.length - 1]

  return (
    <div className='profile-page'>
        <header className='profile-top'>
            <span className='brand-mark dark'><span className='brand-logo'><i className='bi bi-people-fill'></i></span> Workforce EMS</span>
            <button className='btn btn-outline-secondary btn-sm' onClick={handleLogout}><i className='bi bi-box-arrow-left me-1'></i>Sign out</button>
        </header>
        <div className='profile-wrap'>
            <section className='panel profile-card'>
                {employee.image ? <img src={imageUrl(employee.image)} alt='' className='emp_det_image'/> : <div className='emp_det_image placeholder-img'><i className='bi bi-person'></i></div>}
                <h2>{employee.name}</h2>
                <p className='muted'>{info.position ? info.position.postitle : 'Employee'}{info.department ? ' · ' + info.department.name : ''}</p>
                <dl className='facts'>
                    <div><dt>Email</dt><dd>{employee.email}</dd></div>
                    <div><dt>Monthly salary</dt><dd>{money(employee.salary)}</dd></div>
                    <div><dt>Address</dt><dd>{employee.address || '—'}</dd></div>
                    {info.department && <div><dt>Office</dt><dd>{info.department.location}</dd></div>}
                </dl>
            </section>
            <div className='profile-side'>
                <section className='panel'>
                    <div className='panel-head'><h3>My tasks</h3></div>
                    {info.tasks.length === 0 ? <p className='empty'>No tasks assigned.</p> : (
                      <ul className='simple-list'>{info.tasks.map(t => (
                        <li key={t.id}><div><strong>{t.name}</strong><span>Due {day(t.duedate)}</span></div><span className='pill'>{t.status}</span></li>
                      ))}</ul>
                    )}
                </section>
                <section className='panel'>
                    <div className='panel-head'><h3>Latest payslip</h3></div>
                    {!pay ? <p className='empty'>No payroll records yet.</p> : (
                      <dl className='facts'>
                        <div><dt>Basic</dt><dd>{money(pay.basicsalary)}</dd></div>
                        <div><dt>Bonus</dt><dd>{money(pay.bonus)}</dd></div>
                        <div><dt>Deductions</dt><dd>{money(pay.deduction)}</dd></div>
                        <div><dt>Net pay</dt><dd><strong>{money(pay.netsalary)}</strong></dd></div>
                      </dl>
                    )}
                </section>
                <section className='panel'>
                    <div className='panel-head'><h3>My leave</h3></div>
                    {info.leaves.length === 0 ? <p className='empty'>No leave on record.</p> : (
                      <ul className='simple-list'>{info.leaves.map(l => (
                        <li key={l.id}><div><strong>{l.type}</strong><span>{l.reason}</span></div><span className='pill'>{day(l.startdate)} to {day(l.enddate)}</span></li>
                      ))}</ul>
                    )}
                </section>
            </div>
        </div>
    </div>
  )
}

export default EmployeeDetail
