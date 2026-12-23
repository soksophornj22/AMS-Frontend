import { useState } from 'react'
import { Check, Plus, Settings } from 'lucide-react'

export function ConfigurationView({title='System configuration'}:{title?:string}){
 const [saved,setSaved]=useState(false)
 const items=title==='Roles & Permissions'?[['Administrator','Full system access'],['Management','Academic approval and reports'],['Teacher','Classes, attendance, and grades'],['Staff','Records, fees, and scheduling']]:title==='Academic Setup'?[['Academic year','2026–2027'],['Semester','Semester 1'],['Grade scale','A–F'],['Registration','Open']]:[['Institution name','KIT Academic Institute'],['Time zone','Asia/Phnom_Penh'],['Language','English'],['Maintenance mode','Disabled']]
 return <section className="content"><div className="feature-heading"><div><p className="section-kicker">CONFIGURATION</p><h2>{title}</h2><p className="feature-description">Manage access and institutional settings.</p></div><button className="primary-button" onClick={()=>setSaved(true)}><Check size={16}/> Save changes</button></div>{saved&&<div className="success-banner"><Check size={18}/><span>Configuration saved successfully.</span></div>}<article className="config-card"><div className="config-head"><h3>{title}</h3><button><Plus size={15}/> Add item</button></div>{items.map(([name,value])=><label className="config-row" key={name}><div><strong>{name}</strong><span>Configuration value</span></div>{title==='Roles & Permissions'?<button className="permission-chip">{value}</button>:<input defaultValue={value}/>}<Settings size={16}/></label>)}</article></section>
}
