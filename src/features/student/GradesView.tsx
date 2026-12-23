import { Download, ExternalLink, Search } from 'lucide-react'

const grades = [
  { course:'Software Engineering', code:'SE-301', credit:'3', grade:'A', gpa:'4.00', status:'Passed' },
  { course:'Discrete Mathematics', code:'MA-201', credit:'3', grade:'A-', gpa:'3.67', status:'Passed' },
  { course:'Database Systems', code:'DB-202', credit:'3', grade:'B+', gpa:'3.33', status:'Passed' },
  { course:'English for IT', code:'EN-101', credit:'2', grade:'A', gpa:'4.00', status:'Passed' },
]

export function GradesView() {
  return <section className="content"><div className="feature-heading"><div><p className="section-kicker">ACADEMIC RECORD</p><h2>Grades</h2><p className="feature-description">Semester 1 · 2026–2027</p></div><button className="primary-button"><Download size={16}/> Transcript</button></div>
    <div className="grade-summary"><article><p>Current GPA</p><strong>3.72</strong><span>Out of 4.00</span></article><article><p>Credits earned</p><strong>48</strong><span>Out of 120</span></article><article><p>Class rank</p><strong>8</strong><span>Top 12%</span></article><article><p>Academic status</p><strong>Good</strong><span>In good standing</span></article></div>
    <article className="table-card"><div className="table-toolbar"><label><Search size={16}/><input placeholder="Search courses"/></label><button>Semester 1</button></div><div className="data-table grade-table"><div className="table-row table-head"><strong>Course</strong><strong>Code</strong><strong>Credit</strong><strong>Grade</strong><strong>GPA</strong><strong>Status</strong></div>{grades.map(row=><div className="table-row" key={row.code}><span className="cell-primary">{row.course}</span><span>{row.code}</span><span>{row.credit}</span><span><b className="grade-badge">{row.grade}</b></span><span>{row.gpa}</span><span className="status-text">{row.status}</span></div>)}</div><div className="table-footer"><span>Showing 4 of 4 courses</span><button>Open grade appeal <ExternalLink size={14}/></button></div></article>
  </section>
}
