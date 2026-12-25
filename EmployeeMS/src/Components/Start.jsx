import axios from "axios";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API } from '../config'
import AuthShell from './AuthShell'

const Start = () => {
  const navigate = useNavigate()
  axios.defaults.withCredentials = true;
  useEffect(() => {
    axios.get(API + '/verify')
    .then(result => {
      if(result.data.Status) {
        if(result.data.role === "admin") {
          navigate('/dashboard')
        } else {
          navigate('/employee_detail/'+result.data.id)
        }
      }
    }).catch(err =>console.log(err))
  }, [])

  return (
    <AuthShell title='Welcome back' subtitle='Choose how you want to sign in.'>
      <div className='role-grid'>
        <button type='button' className='role-card' onClick={() => navigate('/adminlogin')}>
          <i className='bi bi-shield-lock'></i>
          <strong>Admin</strong>
          <span>Manage staff, payroll and records</span>
        </button>
        <button type='button' className='role-card' onClick={() => navigate('/employee_login')}>
          <i className='bi bi-person-badge'></i>
          <strong>Employee</strong>
          <span>View your profile and details</span>
        </button>
      </div>
    </AuthShell>
  );
};

export default Start;
