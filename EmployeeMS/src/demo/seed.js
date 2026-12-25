// Sample company used by the hosted demo. Dates are relative to today so the
// data always looks current.
const day = (offset) => {
  const d = new Date(); d.setDate(d.getDate() + offset)
  return d.toISOString().slice(0, 10)
}

const COLORS = ['#4f6bed', '#0e9f6e', '#d97706', '#9333ea', '#0891b2', '#db2777', '#4b5563', '#2563eb']
export function avatar(name, i = 0) {
  const initials = name.split(' ').map(p => p[0]).join('').slice(0, 2).toUpperCase()
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><rect width="160" height="160" rx="80" fill="${COLORS[i % COLORS.length]}"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="60" font-weight="600" fill="#fff">${initials}</text></svg>`
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
}

export const DEMO_ADMIN = { email: 'admin@northwind.demo', password: 'demo1234' }
export const DEMO_EMPLOYEE = { email: 'ayesha.khan@northwind.demo', password: 'demo1234' }

export function seed() {
  const department = [
    { id: 1, name: 'Engineering', location: 'Karachi, Floor 4', numberofemployees: 4 },
    { id: 2, name: 'Human Resources', location: 'Karachi, Floor 2', numberofemployees: 1 },
    { id: 3, name: 'Finance', location: 'Lahore Office', numberofemployees: 1 },
    { id: 4, name: 'Marketing', location: 'Karachi, Floor 3', numberofemployees: 2 },
  ]
  const empposition = [
    { id: 1, postitle: 'Software Engineer', description: 'Builds and maintains product features', minsalary: 150000, maxsalary: 300000, requiredskills: 'JavaScript, React, SQL', department_id: 1 },
    { id: 2, postitle: 'Senior Software Engineer', description: 'Leads feature design and code reviews', minsalary: 280000, maxsalary: 450000, requiredskills: 'System design, Node.js, mentoring', department_id: 1 },
    { id: 3, postitle: 'HR Specialist', description: 'Runs hiring, onboarding and employee relations', minsalary: 120000, maxsalary: 220000, requiredskills: 'Recruiting, labour law, communication', department_id: 2 },
    { id: 4, postitle: 'Financial Analyst', description: 'Budgets, forecasts and payroll checks', minsalary: 140000, maxsalary: 260000, requiredskills: 'Excel, accounting, reporting', department_id: 3 },
    { id: 5, postitle: 'Marketing Executive', description: 'Campaigns, social media and events', minsalary: 110000, maxsalary: 200000, requiredskills: 'Content, analytics, design tools', department_id: 4 },
  ]
  const meetings = [
    { id: 1, title: 'Weekly engineering sync', description: 'Sprint progress and blockers', date: day(1), starttime: '10:00', duration: 45, location: 'Room 4A', agenda: 'Sprint board, releases, on-call' },
    { id: 2, title: 'Quarterly town hall', description: 'Company results and plans', date: day(6), starttime: '15:00', duration: 60, location: 'Main hall', agenda: 'Results, roadmap, Q&A' },
    { id: 3, title: 'Campaign review', description: 'Winter campaign performance', date: day(3), starttime: '12:30', duration: 30, location: 'Room 3B', agenda: 'Reach, leads, next steps' },
  ]
  const people = [
    ['Ayesha Khan', 'ayesha.khan', 240000, 'Clifton, Karachi', 1, 1, 1],
    ['Bilal Ahmed', 'bilal.ahmed', 380000, 'DHA Phase 6, Karachi', 1, 2, 1],
    ['Sara Malik', 'sara.malik', 175000, 'Gulshan-e-Iqbal, Karachi', 2, 3, 2],
    ['Omar Siddiqui', 'omar.siddiqui', 210000, 'Gulberg III, Lahore', 3, 4, 2],
    ['Hira Qureshi', 'hira.qureshi', 150000, 'PECHS, Karachi', 4, 5, 3],
    ['Zain Abbas', 'zain.abbas', 195000, 'North Nazimabad, Karachi', 1, 1, 1],
    ['Fatima Raza', 'fatima.raza', 160000, 'Bahadurabad, Karachi', 4, 5, 3],
    ['Usman Tariq', 'usman.tariq', 265000, 'Gulistan-e-Jauhar, Karachi', 1, 1, 1],
  ]
  const employee = people.map(([name, handle, salary, address, department_id, position_id, meeting_id], i) => ({
    id: i + 1, name, email: `${handle}@northwind.demo`, password: 'demo1234', salary, address,
    image: avatar(name, i), department_id, position_id, meeting_id,
  }))
  const payroll = employee.slice(0, 6).map((e, i) => {
    const bonus = [20000, 35000, 0, 15000, 10000, 0][i], deduction = [12000, 21000, 8000, 10500, 7500, 9500][i]
    return { id: i + 1, basicsalary: e.salary, bonus, deduction, netsalary: e.salary + bonus - deduction, paydate: day(-((new Date().getDate()) - 1)), payperiod: 30, emp_id: e.id }
  })
  const attendance = []
  let aid = 1
  for (let d = -4; d <= 0; d++) for (const e of employee.slice(0, 4)) {
    attendance.push({ id: aid++, date: day(d), timein: ['09:02', '08:55', '09:15', '09:30'][e.id - 1], duration: [8, 9, 8, 7][e.id - 1], emp_id: e.id })
  }
  return {
    version: 1,
    seq: {},
    admin: [{ id: 1, email: DEMO_ADMIN.email, password: DEMO_ADMIN.password }, { id: 2, email: 'hr.lead@northwind.demo', password: 'demo1234' }],
    department, empposition, meetings, employee, payroll, attendance,
    performance: [
      { id: 1, reviewdate: day(-20), ratings: 5, feedback: 'Shipped the billing rewrite ahead of schedule', goals: 'Lead the mobile release', emp_id: 2 },
      { id: 2, reviewdate: day(-18), ratings: 4, feedback: 'Strong code quality, good reviews', goals: 'Own the reporting module', emp_id: 1 },
      { id: 3, reviewdate: day(-15), ratings: 4, feedback: 'Hiring pipeline filled on time', goals: 'Launch the onboarding handbook', emp_id: 3 },
    ],
    leaves: [
      { id: 1, type: 'Annual leave', startdate: day(9), enddate: day(13), reason: 'Family wedding', emp_id: 1 },
      { id: 2, type: 'Sick leave', startdate: day(-6), enddate: day(-5), reason: 'Flu', emp_id: 5 },
      { id: 3, type: 'Casual leave', startdate: day(2), enddate: day(2), reason: 'Personal errand', emp_id: 4 },
    ],
    training: [
      { id: 1, name: 'Secure coding', description: 'OWASP top ten and code review checklist', startdate: day(5), duration: 3, emp_id: 1 },
      { id: 2, name: 'Leadership essentials', description: 'Feedback, delegation and 1:1s', startdate: day(12), duration: 2, emp_id: 2 },
    ],
    benefits: [
      { id: 1, type: 'Health insurance', startdate: day(-200), duration: 12, emp_id: 1 },
      { id: 2, type: 'Fuel allowance', startdate: day(-120), duration: 12, emp_id: 2 },
      { id: 3, type: 'Gym membership', startdate: day(-30), duration: 6, emp_id: 3 },
    ],
    disciplinaryaction: [
      { id: 1, type: 'Verbal warning', dateofaction: day(-40), reason: 'Repeated late arrival', emp_id: 6 },
    ],
    project: [
      { id: 1, p_name: 'Customer portal', description: 'Self-service portal for clients', startdate: day(-60), enddate: day(45) },
      { id: 2, p_name: 'Payroll automation', description: 'Monthly payroll runs without spreadsheets', startdate: day(-30), enddate: day(30) },
      { id: 3, p_name: 'Winter campaign', description: 'Seasonal marketing push', startdate: day(-10), enddate: day(20) },
    ],
    task: [
      { id: 1, name: 'Design login flow', description: 'Screens and API for sign-in', duedate: day(4), status: 'In progress', project_id: 1, employee_id: 1 },
      { id: 2, name: 'Payslip PDF export', description: 'Generate payslips from payroll runs', duedate: day(8), status: 'Pending', project_id: 2, employee_id: 2 },
      { id: 3, name: 'Tax rules review', description: 'Check deductions for the new fiscal year', duedate: day(6), status: 'Pending', project_id: 2, employee_id: 4 },
      { id: 4, name: 'Social media calendar', description: 'Plan posts for the campaign', duedate: day(-1), status: 'Completed', project_id: 3, employee_id: 5 },
    ],
  }
}
