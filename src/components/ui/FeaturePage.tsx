import { BookOpen, ChevronRight, Download, Filter, Plus, Search } from 'lucide-react'

interface FeaturePageProps {
  title: string
  description: string
  stats?: { label: string; value: string; detail: string }[]
  columns?: string[]
  rows?: (string | number)[][]
  action?: string
}

export function FeaturePage({ title, description, stats, columns, rows, action = 'Add new' }: FeaturePageProps) {
  return (
    <section className="content">
      <div className="feature-heading">
        <div><p className="section-kicker">ACADEMIC MANAGEMENT</p><h2>{title}</h2><p className="feature-description">{description}</p></div>
        <button className="primary-button"><Plus size={16}/>{action}</button>
      </div>

      {stats && <div className="stat-grid">{stats.map(stat => <article className="stat-card" key={stat.label}><p>{stat.label}</p><strong>{stat.value}</strong><span>{stat.detail}</span></article>)}</div>}

      {columns && rows && (
        <article className="table-card">
          <div className="table-toolbar"><label><Search size={16}/><input placeholder={`Search ${title.toLowerCase()}`}/></label><button><Filter size={15}/> Filter</button><button><Download size={15}/> Export</button></div>
          <div className="data-table"><div className="table-row table-head">{columns.map(column => <strong key={column}>{column}</strong>)}</div>
            {rows.map((row, index) => <div className="table-row" key={index}>{row.map((cell, cellIndex) => <span key={cellIndex} className={cellIndex === 0 ? 'cell-primary' : ''}>{cell}</span>)}</div>)}
          </div>
          <div className="table-footer"><span>Showing {rows.length} entries</span><button>View all <ChevronRight size={14}/></button></div>
        </article>
      )}

      {!columns && <article className="recent-card"><div className="recent-head"><h3>Recent activity</h3><button>View all</button></div><div className="activity-row"><div className="activity-icon"><BookOpen size={18}/></div><div><strong>{title} information updated</strong><span>Today, 09:30 AM</span></div></div></article>}
    </section>
  )
}
