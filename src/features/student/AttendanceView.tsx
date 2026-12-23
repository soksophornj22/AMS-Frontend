import { CalendarDays, CheckCircle2, Clock3, CircleAlert } from 'lucide-react'

const attendance = [
  {course:'Software Engineering',code:'SE-301',present:'14',absent:'1',late:'0',rate:'93%'},
  {course:'Discrete Mathematics',code:'MA-201',present:'13',absent:'2',late:'0',rate:'87%'},
  {course:'Database Systems',code:'DB-202',present:'15',absent:'0',late:'1',rate:'94%'},
]

export function AttendanceView() {
  return <section className="content"><div className="feature-heading"><div><p className="section-kicker">COURSE RECORD</p><h2>Attendance</h2><p className="feature-description">Semester 1 · 2026–2027</p></div><button className="filter-button"><CalendarDays size={16}/> January 2027</button></div>
    <div className="attendance-summary"><article><div className="metric-icon"><CheckCircle2 size={18}/></div><div><p>Present</p><strong>42</strong><span>Classes</span></div></article><article><div className="metric-icon warning"><CircleAlert size={18}/></div><div><p>Absent</p><strong>3</strong><span>Classes</span></div></article><article><div className="metric-icon"><Clock3 size={18}/></div><div><p>Late</p><strong>1</strong><span>Class</span></div></article><article><div className="metric-icon"><CalendarDays size={18}/></div><div><p>Attendance</p><strong>92%</strong><span>Overall rate</span></div></article></div>
    <article className="table-card"><div className="table-toolbar"><div className="attendance-title"><strong>Attendance by course</strong><span>Updated today at 09:30</span></div><button>Export</button></div><div className="data-table"><div className="table-row attendance-head"><strong>Course</strong><strong>Present</strong><strong>Absent</strong><strong>Late</strong><strong>Rate</strong></div>{attendance.map(row=><div className="table-row" key={row.code}><span><b className="cell-primary">{row.course}</b><small className="cell-code">{row.code}</small></span><span>{row.present}</span><span>{row.absent}</span><span>{row.late}</span><span><b className="rate-badge">{row.rate}</b></span></div>)}</div></article>
  </section>
}
