import { useState, type FormEvent } from 'react'
import { CheckCircle2, Download, Plus, Upload, X } from 'lucide-react'

interface WorkflowItem { name:string; meta:string; status:'Approved'|'Pending'|'Draft'|'Rejected'|'Completed' }

export function WorkflowPage({ title, subtitle, items, hasImport=false }: { title:string; subtitle:string; items:WorkflowItem[]; hasImport?:boolean }) {
  const [open,setOpen] = useState(false)
  const [submitted,setSubmitted] = useState(false)
  const submit = (event:FormEvent) => { event.preventDefault(); setOpen(false); setSubmitted(true) }
  return <section className="content"><div className="feature-heading"><div><p className="section-kicker">WORKFLOW</p><h2>{title}</h2><p className="feature-description">{subtitle}</p></div><div className="workflow-actions"><button className="filter-button">{hasImport ? <Upload size={16}/> : <Download size={16}/>} {hasImport ? 'Import' : 'Export'}</button><button className="primary-button" onClick={()=>setOpen(true)}><Plus size={16}/> Create</button></div></div>
    {submitted && <div className="success-banner"><CheckCircle2 size={18}/><span>Record created successfully.</span><button onClick={()=>setSubmitted(false)}><X size={15}/></button></div>}
    <div className="workflow-tabs"><button className="active">All</button><button>Pending</button><button>Approved</button><button>Completed</button></div>
    <article className="workflow-list">{items.map((item,index)=><button className="workflow-row" key={item.name+index}><div className={`workflow-index ${item.status.toLowerCase()}`}>{index+1}</div><div className="workflow-main"><strong>{item.name}</strong><span>{item.meta}</span></div><span className={`status-badge ${item.status.toLowerCase()}`}><i/>{item.status}</span><span className="workflow-arrow">›</span></button>)}</article>
    {open && <div className="modal-backdrop" onMouseDown={()=>setOpen(false)}><form className="modal-card" onSubmit={submit} onMouseDown={event=>event.stopPropagation()}><header><div><p className="section-kicker">NEW RECORD</p><h3>{title}</h3></div><button type="button" onClick={()=>setOpen(false)}><X size={18}/></button></header><div className="form-grid"><label>Title<input required placeholder="Enter title"/></label><label>Category<select><option>Academic</option><option>Administrative</option><option>Personal</option></select></label><label className="full-field">Description<textarea required placeholder="Enter details"/></label></div><footer><button type="button" className="secondary-button" onClick={()=>setOpen(false)}>Cancel</button><button type="submit" className="primary-button">Submit</button></footer></form></div>}
  </section>
}
