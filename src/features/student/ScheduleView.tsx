import { useState } from 'react'
import { ChevronLeft, ChevronRight, Clock3, UsersRound } from 'lucide-react'

const weekDays = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
const calendarDays = [28,29,30,31,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]

export function ScheduleView() {
  const [month, setMonth] = useState('January 2027')
  const changeMonth = (direction: number) => setMonth(direction > 0 ? 'February 2027' : 'December 2026')
  return (
    <section className="content">
      <div className="schedule-toolbar">
        <div><p className="section-kicker">ACADEMIC CALENDAR</p><h2>My Schedule</h2></div>
        <div className="toolbar-actions"><button className="filter-button"><Clock3 size={16}/> Today</button><button className="filter-button">Semester 1 <ChevronRight size={15}/></button></div>
      </div>
      <div className="schedule-layout">
        <div className="calendar-card">
          <div className="calendar-header">
            <button onClick={() => changeMonth(-1)} aria-label="Previous month"><ChevronLeft size={18}/></button><h3>{month}</h3><button onClick={() => changeMonth(1)} aria-label="Next month"><ChevronRight size={18}/></button>
          </div>
          <div className="calendar-grid weekdays">{weekDays.map(day => <div key={day}>{day}</div>)}</div>
          <div className="calendar-grid dates">
            {calendarDays.map((day,index) => (
              <button key={`${day}-${index}`} className={`${day === 12 && index > 3 ? 'selected' : ''} ${index < 4 ? 'muted' : ''}`}>
                <span>{day}</span>
                {day === 12 && <small className="event teal">SE-301</small>}
                {day === 19 && <small className="event teal">SE-301</small>}
                {day === 20 && <small className="event green">BI-102</small>}
              </button>
            ))}
          </div>
          <div className="legend"><span><i className="dot teal"/> Your class</span><span><i className="dot green"/> Holiday</span></div>
        </div>
        <aside className="day-panel">
          <div className="day-heading"><div><p>Tuesday</p><h3>12 January 2027</h3></div><button><ChevronRight size={18}/></button></div>
          <div className="event-list">
            <EventCard time="08:30" end="10:00" code="SE-301" title="Software Engineering" room="Room 304 · Dr. Sopheak" color="teal" />
            <EventCard time="13:30" end="15:00" code="MA-201" title="Discrete Mathematics" room="Room 204 · Dr. K. Dara" color="blue" />
          </div>
          <button className="view-schedule">View full schedule <ChevronRight size={16}/></button>
        </aside>
      </div>
    </section>
  )
}

function EventCard({time,end,code,title,room,color}:{time:string;end:string;code:string;title:string;room:string;color:string}) {
  return <article className="event-card"><div className={`event-accent ${color}`}/><div className="event-time"><strong>{time}</strong><small>{end}</small></div><div className="event-info"><strong>{code}</strong><span>{title}</span><small><UsersRound size={14}/> {room}</small></div></article>
}
