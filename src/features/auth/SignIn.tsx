import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'

export function SignIn() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [role, setRole] = useState('student')

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const firstPage = role === 'student' ? 'schedule' : role === 'teacher' ? 'dashboard' : role === 'management' ? 'overview' : role === 'staff' ? 'dashboard' : 'dashboard'
    navigate(`/${role}/${firstPage}`)
  }

  return (
    <main className="auth-page">
      <section className="auth-brand">
        <div className="auth-brand-inner"><div className="brand-mark auth-mark"><span>K</span></div><strong>KIT AMS</strong><p>Academic Management<br/>System</p></div>
      </section>
      <section className="auth-panel">
        <form className="auth-card" onSubmit={submit}>
          <p className="section-kicker">WELCOME BACK</p>
          <h1>Sign in to your account</h1>
          <p className="auth-subtitle">Enter your institutional credentials to continue.</p>
          <label className="field-label">Email address<div className="auth-input"><Mail size={17}/><input type="email" defaultValue="student@kit.edu.kh" required/></div></label>
          <label className="field-label">Password<div className="auth-input"><LockKeyhole size={17}/><input type={showPassword ? 'text' : 'password'} defaultValue="demopassword" required/><button type="button" onClick={() => setShowPassword(value => !value)} aria-label="Toggle password">{showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}</button></div></label>
          <div className="auth-options"><label><input type="checkbox" defaultChecked/> Remember me</label><Link to="/forgot-password" className="text-button">Forgot password?</Link></div>
          <label className="field-label">Preview as<div className="role-select"><select value={role} onChange={event => setRole(event.target.value)}><option value="student">Student</option><option value="teacher">Teacher</option><option value="management">Management</option><option value="staff">Staff</option><option value="admin">Administrator</option></select></div></label>
          <button className="auth-submit" type="submit">Sign in <ArrowRight size={17}/></button>
        </form>
      </section>
    </main>
  )
}
