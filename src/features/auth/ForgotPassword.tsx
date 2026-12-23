import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react'

export function ForgotPassword(){
 const [sent,setSent]=useState(false)
 // Avoid browser navigation and provide a frontend-only demo state.
 const handle=(event:FormEvent)=>{event.preventDefault();setSent(true)}
 return <main className="auth-page"><section className="auth-brand"><div className="auth-brand-inner"><div className="brand-mark auth-mark"><span>K</span></div><strong>KIT AMS</strong><p>Academic Management<br/>System</p></div></section><section className="auth-panel">{sent?<div className="auth-card auth-result"><div className="auth-result-icon"><CheckCircle2 size={28}/></div><p className="section-kicker">CHECK YOUR EMAIL</p><h1>Reset link sent</h1><p className="auth-subtitle">If an account exists for the entered email, a password reset link will be sent shortly.</p><Link className="auth-submit" to="/">Back to sign in</Link></div>:<form className="auth-card" onSubmit={handle}><Link className="back-link" to="/"><ArrowLeft size={15}/> Back to sign in</Link><p className="section-kicker">ACCOUNT RECOVERY</p><h1>Reset your password</h1><p className="auth-subtitle">Enter your institutional email and we’ll send reset instructions.</p><label className="field-label">Email address<div className="auth-input"><Mail size={17}/><input type="email" defaultValue="student@kit.edu.kh" required/></div></label><button className="auth-submit" type="submit">Send reset link</button></form>}</section></main>
}
