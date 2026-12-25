import React, { useState } from 'react'
import './style.css'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { API } from '../config'
import AuthShell from './AuthShell'
import { DEMO_ADMIN } from '../demo/seed'

const Login = () => {
    const [values, setValues] = useState({ email: '', password: '' })
    const [error, setError] = useState(null)
    const [busy, setBusy] = useState(false)
    const navigate = useNavigate()
    axios.defaults.withCredentials = true;
    const handleSubmit = (event) => {
        event.preventDefault()
        setBusy(true)
        setError(null)
        axios.post(API + '/auth/adminlogin', values)
        .then(result => {
            if(result.data.loginStatus) {
                localStorage.setItem("valid", true)
                navigate('/dashboard')
            } else {
                setError(result.data.Error || 'Sign in failed.')
            }
        })
        .catch(() => setError('Could not reach the server. Please try again.'))
        .finally(() => setBusy(false))
    }
    const fillDemo = () => setValues({ ...DEMO_ADMIN })

  return (
    <AuthShell title='Admin sign in' subtitle='Enter your work email and password.'
      hint={<>Demo account: <code>{DEMO_ADMIN.email}</code> / <code>{DEMO_ADMIN.password}</code>. <button type='button' className='link-btn' onClick={fillDemo}>Fill it in</button></>}>
        {error && <div className='alert alert-danger py-2'>{error}</div>}
        <form onSubmit={handleSubmit}>
            <div className='mb-3'>
                <label htmlFor="email" className='form-label'>Email</label>
                <input type="email" id='email' name='email' autoComplete='username' placeholder='name@company.com' required
                 value={values.email} onChange={(e) => setValues({...values, email : e.target.value})} className='form-control'/>
            </div>
            <div className='mb-3'>
                <label htmlFor="password" className='form-label'>Password</label>
                <input type="password" id='password' name='password' autoComplete='current-password' placeholder='Your password' required
                 value={values.password} onChange={(e) => setValues({...values, password : e.target.value})} className='form-control'/>
            </div>
            <button className='btn btn-primary w-100 mb-3' disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        </form>
        <Link to='/' className='back-link'><i className='bi bi-arrow-left'></i> Choose another role</Link>
    </AuthShell>
  )
}

export default Login
