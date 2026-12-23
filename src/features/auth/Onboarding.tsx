import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, ChevronRight, KeyRound, MailCheck, UserRound } from 'lucide-react'

export function Onboarding(){
 const [step,setStep]=useState(0)
 const navigate=useNavigate()
 const steps=[{icon:UserRound,title:'Complete your profile',text:'Confirm your name and student record.'},{icon:KeyRound,title:'Secure your account',text:'Create a strong password for future sign-ins.'},{icon:MailCheck,title:'Confirm contact details',text:'Keep institutional email and phone information up to date.'}]
 const next=()=>{if(step===steps.length-1)navigate('/student/schedule');else setStep(value=>value+1)}
 return <main className="auth-page"><section className="auth-brand"><div className="auth-brand-inner"><div className="brand-mark auth-mark"><span>K</span></div><strong>KIT AMS</strong><p>First sign-in<br/>Setup</p></div></section><section className="auth-panel"><div className="onboarding-card"><p className="section-kicker">FIRST SIGN-IN</p><h1>Set up your account</h1><p className="auth-subtitle">Complete these steps before accessing AMS.</p><div className="onboarding-progress"><span style={{width:`${((step+1)/steps.length)*100}%`}}/></div>{steps.map((item,index)=>{const Icon=item.icon;return <button className={`onboarding-step ${index===step?'active':''} ${index<step?'done':''}`} onClick={()=>setStep(index)} key={item.title}><div className="onboarding-icon">{index<step?<Check size={18}/>:<Icon size={18}/>}</div><div><strong>{item.title}</strong><span>{item.text}</span></div><ChevronRight size={17}/></button>})}<button className="auth-submit" onClick={next}>{step===steps.length-1?'Go to AMS':'Continue'}<ChevronRight size={17}/></button></div></section></main>
}
