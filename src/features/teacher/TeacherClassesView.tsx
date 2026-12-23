import { CalendarDays, ChevronRight, UsersRound } from 'lucide-react'

const classes=[
 {code:'SE-301',name:'Software Engineering',section:'A',students:42,time:'Tue / Thu · 08:30'},
 {code:'SE-302',name:'Software Engineering Lab',section:'B',students:24,time:'Wed · 13:30'},
 {code:'DB-202',name:'Database Systems',section:'A',students:40,time:'Fri · 10:30'},
]

export function TeacherClassesView(){return <section className="content"><div className="feature-heading"><div><p className="section-kicker">TEACHING</p><h2>Classes</h2><p className="feature-description">Manage courses and class sections for Semester 1.</p></div><button className="primary-button"><CalendarDays size={16}/> Schedule</button></div><div className="teacher-class-grid">{classes.map(item=><article className="teacher-class-card" key={item.code}><header><span>{item.code}</span><button><ChevronRight size={17}/></button></header><h3>{item.name}</h3><p>Section {item.section}</p><div><span><UsersRound size={14}/>{item.students} students</span><span><CalendarDays size={14}/>{item.time}</span></div><footer><button>Attendance</button><button>Grades</button></footer></article>)}</div></section>}
