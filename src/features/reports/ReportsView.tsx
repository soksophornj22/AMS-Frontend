import { BarChart3, Download, TrendingUp, UsersRound } from 'lucide-react'

export function ReportsView(){
  const bars=[62,78,54,88,72,94,68,82]
  return <section className="content"><div className="feature-heading"><div><p className="section-kicker">ANALYTICS</p><h2>Reports</h2><p className="feature-description">Academic and institutional performance overview.</p></div><button className="primary-button"><Download size={16}/> Export report</button></div>
    <div className="report-metrics"><article><div className="metric-icon"><UsersRound size={18}/></div><div><p>Enrollment</p><strong>2,842</strong><span>+4.7% this year</span></div></article><article><div className="metric-icon"><TrendingUp size={18}/></div><div><p>Average GPA</p><strong>3.68</strong><span>+0.08 semester</span></div></article><article><div className="metric-icon"><BarChart3 size={18}/></div><div><p>Retention</p><strong>94.2%</strong><span>Institution target</span></div></article></div>
    <div className="report-grid"><article className="chart-card"><div className="dashboard-card-head"><div><p className="section-kicker">SEMESTER TREND</p><h3>Student enrollment</h3></div><button>2026–2027</button></div><div className="bar-chart">{bars.map((height,index)=><div className="bar-column" key={index}><span style={{height:`${height}%`}}/><small>{['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug'][index]}</small></div>)}</div></article>
    <article className="chart-card"><div className="dashboard-card-head"><div><p className="section-kicker">STATUS</p><h3>Academic distribution</h3></div><button>View</button></div><div className="donut"><div><strong>92%</strong><span>Active</span></div></div><div className="progress-details"><span><i className="dot teal"/> Good standing <b>72%</b></span><span><i className="dot blue"/> Watch <b>20%</b></span></div></article></div>
  </section>
}
