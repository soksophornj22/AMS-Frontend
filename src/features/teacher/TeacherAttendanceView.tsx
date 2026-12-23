import { useState } from 'react'
import { Check, CalendarDays, Save, Search, X } from 'lucide-react'

const students=[['Sokha Chan','ST-2024-018'],['Malis Kim','ST-2024-022'],['Nara Lim','ST-2024-031'],['Dara Sovan','ST-2024-044']]

export function TeacherAttendanceView(){
 const [present,setPresent]=useState<boolean[]>([true,true,false,true])
 const toggle=(index:number)=>setPresent(value=>value.map((item,i)=>i===index?!item:item))
 return <section className="content"><div className="feature-heading"><div><p className="section-kicker">CLASS RECORD</p><h2>Attendance</h2><p className="feature-description">Software Engineering · SE-301 · Tuesday, 12 January</p></div><div className="workflow-actions"><button className="filter-button"><CalendarDays size={16}/> 12 Jan 2027</button><button className="primary-button"><Save size={16}/> Save attendance</button></div></div><article className="table-card"><div className="table-toolbar"><label><Search size={16}/><input placeholder="Search students"/></label><button>Section A</button></div><div className="data-table"><div className="table-row teacher-attendance-head"><strong>Student</strong><strong>Student ID</strong><strong>Status</strong><strong>Mark</strong></div>{students.map((student,index)=><div className="table-row" key={student[1]}><span className="cell-primary">{student[0]}</span><span>{student[1]}</span><span className={`status-badge ${present[index]?'completed':'rejected'}`}><i/>{present[index]?'Present':'Absent'}</span><span><button className={`attendance-toggle ${present[index]?'checked':''}`} onClick={()=>toggle(index)}>{present[index]?<Check size={15}/>:<X size={15}/>}</button></span></div>)}</div><div className="table-footer"><span>{present.filter(Boolean).length} of {students.length} present</span><button>View attendance history →</button></div></article></section>
}
