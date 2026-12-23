import { ArrowUpRight, CalendarDays, CheckCircle2, Clock3, GraduationCap, UsersRound } from 'lucide-react'
import type { Role } from '../../data/navigation'

interface DashboardViewProps { role: Role }

export function DashboardView({ role }: DashboardViewProps) {
  const metrics = role === 'Student'
    ? [{label:'GPA',value:'3.72',note:'+0.12 this semester',icon:GraduationCap},{label:'Attendance',value:'92%',note:'4 classes remaining',icon:Clock3},{label:'Credits',value:'48',note:'72 credits remaining',icon:CheckCircle2},{label:'Next class',value:'08:30',note:'SE-301 · Room 304',icon:CalendarDays}]
    : role === 'Teacher'
      ? [{label:'Classes',value:'6',note:'184 enrolled students',icon:UsersRound},{label:'Today',value:'3',note:'Next class 08:30',icon:CalendarDays},{label:'Pending grades',value:'12',note:'2 submissions overdue',icon:GraduationCap},{label:'Appeals',value:'4',note:'3 require review',icon:CheckCircle2}]
      : [{label:'Active users',value:'2,842',note:'+128 this month',icon:UsersRound},{label:'Pending actions',value:'24',note:'Across 6 modules',icon:Clock3},{label:'Academic status',value:'92%',note:'Records verified',icon:CheckCircle2},{label:'Upcoming',value:'8',note:'Scheduled events',icon:CalendarDays}]

  return (
    <section className="content dashboard-view">
      <div className="schedule-toolbar"><div><p className="section-kicker">{role.toUpperCase()} OVERVIEW</p><h2>Good morning, {role === 'Student' ? 'Sokha' : 'Ratha'}</h2></div><button className="filter-button"><CalendarDays size={16}/> Tuesday, 12 January</button></div>
      <div className="metric-grid">{metrics.map(({label,value,note,icon:Icon}) => <article className="metric-card" key={label}><div className="metric-icon"><Icon size={18}/></div><div><p>{label}</p><strong>{value}</strong><span>{note}</span></div><ArrowUpRight className="metric-arrow" size={16}/></article>)}</div>
      <div className="dashboard-grid">
        <article className="dashboard-card"><div className="dashboard-card-head"><div><p className="section-kicker">TODAY</p><h3>Upcoming activities</h3></div><button>View all</button></div>
          <div className="timeline"><TimelineItem time="08:30" title="Software Engineering" meta="SE-301 · Room 304" color="teal"/><TimelineItem time="13:30" title="Discrete Mathematics" meta="MA-201 · Room 204" color="blue"/><TimelineItem time="16:00" title="Grade submission deadline" meta="Database Systems" color="orange"/></div>
        </article>
        <article className="dashboard-card"><div className="dashboard-card-head"><div><p className="section-kicker">PERFORMANCE</p><h3>Semester progress</h3></div><button>Details</button></div>
          <div className="progress-ring"><div><strong>{role === 'Student' ? '72%' : '86%'}</strong><span>Completed</span></div></div>
          <div className="progress-details"><span><i className="dot teal"/> Completed <strong>{role === 'Student' ? '36' : '42'}</strong></span><span><i className="dot blue"/> In progress <strong>{role === 'Student' ? '8' : '7'}</strong></span></div>
        </article>
      </div>
    </section>
  )
}

function TimelineItem({time,title,meta,color}:{time:string;title:string;meta:string;color:string}) {
  return <div className="timeline-item"><div className={`timeline-dot ${color}`}/><time>{time}</time><div><strong>{title}</strong><span>{meta}</span></div></div>
}
