import { useState, type ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import {
  Bell, ChevronDown, LayoutDashboard, Menu, Search, Settings,
  GraduationCap, CalendarDays, ClipboardCheck, MessageSquareText,
  CreditCard, Megaphone, UsersRound, BookOpenCheck, UserCog, Building2,
  BarChart3, ClipboardList, ShieldCheck, LogOut, X,
} from 'lucide-react'
import { navigation, type Role } from '../../data/navigation'
import { AIAssistant } from '../ui/AIAssistant'

const icons = [LayoutDashboard, CalendarDays, ClipboardCheck, GraduationCap, ClipboardList, MessageSquareText, CreditCard, Megaphone, UsersRound, BookOpenCheck, UserCog, Building2, BarChart3, ShieldCheck]

interface AppShellProps { role: Role; title: string; children: ReactNode }

export function AppShell({ role, title, children }: AppShellProps) {
  const [mobileNav, setMobileNav] = useState(false)

  return (
    <div className="app-shell">
      {mobileNav && <button className="nav-backdrop" aria-label="Close navigation" onClick={() => setMobileNav(false)} />}
      <aside className={`sidebar ${mobileNav ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><span>K</span></div>
          <div><strong>KIT AMS</strong><small>Academic Management</small></div>
          <button className="close-nav" onClick={() => setMobileNav(false)}><X size={18}/></button>
        </div>

        <nav>
          <p className="nav-label">{role.toUpperCase()} PORTAL</p>
          {navigation[role].map(({ label, path }, index) => {
            const Icon = icons[index % icons.length]
            return (
              <NavLink key={path} to={path} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setMobileNav(false)}>
                <Icon size={19} strokeWidth={1.8}/><span>{label}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <NavLink to={`/${role.toLowerCase()}/settings`} className="nav-item" onClick={() => setMobileNav(false)}><Settings size={19}/><span>Settings</span></NavLink>
          <button className="profile-mini">
            <div className="avatar">SC</div>
            <div><strong>{role === 'Student' ? 'Sokha Chan' : 'N. Ratha'}</strong><small>{role}</small></div>
            <LogOut size={17}/>
          </button>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="menu-button" onClick={() => setMobileNav(true)}><Menu size={21}/></button>
          <div><p className="eyebrow">{role} portal</p><h1>{title}</h1></div>
          <div className="top-actions">
            <label className="search-box"><Search size={17}/><input placeholder="Search" /></label>
            <button className="icon-button"><Bell size={19}/><span className="notification-dot"/></button>
            <button className="header-avatar">SC</button>
            <ChevronDown className="profile-chevron" size={14}/>
          </div>
        </header>
        {children}
        <AIAssistant />
      </main>
    </div>
  )
}
