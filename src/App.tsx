import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { FeaturePage } from './components/ui/FeaturePage'
import { ScheduleView } from './features/student/ScheduleView'
import { SignIn } from './features/auth/SignIn'
import { DashboardView } from './components/ui/DashboardView'
import { WorkflowPage } from './components/ui/WorkflowPage'
import { GradesView } from './features/student/GradesView'
import { AttendanceView } from './features/student/AttendanceView'
import { AnnouncementsView } from './features/student/AnnouncementsView'
import { FeesView } from './features/student/FeesView'
import { ProfileView } from './features/account/ProfileView'
import { ReportsView } from './features/reports/ReportsView'
import { TeacherClassesView } from './features/teacher/TeacherClassesView'
import { TeacherGradeView } from './features/teacher/TeacherGradeView'
import { MobilePreview } from './features/mobile/MobilePreview'
import { ForgotPassword } from './features/auth/ForgotPassword'
import { TeacherAttendanceView } from './features/teacher/TeacherAttendanceView'
import { PeopleView } from './features/staff/PeopleView'
import { AdminUsersView } from './features/admin/AdminUsersView'
import { Onboarding } from './features/auth/Onboarding'
import { ConfigurationView } from './features/admin/ConfigurationView'

function PortalPage({ role }: { role: 'Student' | 'Teacher' | 'Management' | 'Staff' | 'Admin' }) {
  const { page } = useParams()
  const title = (page ?? 'Dashboard').replace(/-/g, ' ').replace(/\b\w/g, letter => letter.toUpperCase())

  const stats = role === 'Student'
    ? [{ label: 'Attendance', value: '92%', detail: '2 absences this semester' }, { label: 'GPA', value: '3.72', detail: 'Out of 4.00' }, { label: 'Credits', value: '48', detail: '72 remaining' }]
    : role === 'Teacher'
      ? [{ label: 'Classes', value: '6', detail: 'This semester' }, { label: 'Students', value: '184', detail: 'Across all classes' }, { label: 'Pending', value: '12', detail: 'Grades to review' }]
      : [{ label: 'Total users', value: '2,842', detail: 'Active accounts' }, { label: 'This month', value: '+128', detail: 'New registrations' }, { label: 'Pending', value: '24', detail: 'Tasks require action' }]

  const tableMap: Record<string, { columns: string[]; rows: (string | number)[][] }> = {
    grades: { columns: ['Course', 'Code', 'Credit', 'Grade', 'Status'], rows: [['Software Engineering','SE-301','3','A','Passed'],['Discrete Mathematics','MA-201','3','A-','Passed'],['Database Systems','DB-202','3','B+','Passed'],['English for IT','EN-101','2','A','Passed']] },
    attendance: { columns: ['Course', 'Present', 'Absent', 'Late', 'Rate'], rows: [['Software Engineering','14','1','0','93%'],['Discrete Mathematics','13','2','0','87%'],['Database Systems','15','0','1','94%']] },
    leave: { columns: ['Type', 'Date', 'Reason', 'Status'], rows: [['Sick Leave','18 Jan 2027','Medical appointment','Pending'],['Personal','03 Jan 2027','Family matter','Approved']] },
    feedback: { columns: ['Course', 'Lecturer', 'Rating', 'Status'], rows: [['Software Engineering','Dr. Sopheak','4.8','Submitted'],['Discrete Mathematics','Dr. K. Dara','4.6','Submitted']] },
    fees: { columns: ['Invoice', 'Description', 'Amount', 'Status'], rows: [['INV-2027-01','Semester 1 Tuition','$1,200','Paid'],['INV-2027-02','Library Fee','$40','Paid'],['INV-2027-03','Exam Fee','$25','Pending']] },
    announcements: { columns: ['Title', 'Category', 'Date', 'Audience'], rows: [['Midterm Examination Schedule','Academic','12 Jan 2027','All students'],['Campus Maintenance','Notice','09 Jan 2027','All staff']] },
    classes: { columns: ['Class', 'Code', 'Section', 'Students', 'Schedule'], rows: [['Software Engineering','SE-301','A','42','Tue / Thu'],['Discrete Mathematics','MA-201','B','38','Mon / Wed'],['Database Systems','DB-202','A','40','Fri']] },
    appeals: { columns: ['Student', 'Course', 'Current', 'Requested', 'Status'], rows: [['Sokha Chan','SE-301','A','A+','Pending'],['Malis Kim','MA-201','B+','A-','Under review']] },
    'grade-approval': { columns: ['Teacher', 'Course', 'Students', 'Submitted', 'Status'], rows: [['Dr. Sopheak','SE-301','42','12 Jan','Pending'],['Dr. K. Dara','MA-201','38','11 Jan','Approved']] },
    'leave-decisions': { columns: ['Applicant','Role','Type','Date','Decision'], rows: [['Sokha Chan','Student','Sick Leave','18 Jan','Pending'],['Mina Vorn','Teacher','Personal','20 Jan','Approved']] },
    reports: { columns: ['Report','Category','Period','Owner','Status'], rows: [['Enrollment Summary','Academic','Semester 1','Registrar','Ready'],['Attendance Analysis','Performance','December','Management','Ready']] },
    people: { columns: ['Name','ID','Role','Department','Status'], rows: [['Sokha Chan','ST-2024-018','Student','IT','Active'],['Dr. Sopheak','TC-2021-004','Teacher','Software Engineering','Active']] },
    'import-export': { columns: ['Job','Type','Records','Created','Status'], rows: [['Student enrollment','Import','240','12 Jan','Completed'],['Grade export','Export','184','11 Jan','Completed']] },
    scheduling: { columns: ['Schedule','Term','Courses','Rooms','Status'], rows: [['Semester 1 Timetable','2026-2027','32','18','Published'],['Final examination','Semester 1','28','12','Draft']] },
    users: { columns: ['Name','Email','Role','Department','Status'], rows: [['Sokha Chan','student@kit.edu.kh','Student','IT','Active'],['Dr. Sopheak','teacher@kit.edu.kh','Teacher','Software Engineering','Active']] },
    permissions: { columns: ['Role','Users','Permissions','Updated','Status'], rows: [['Administrator','4','All','12 Jan','Active'],['Management','18','Academic','10 Jan','Active'],['Teacher','42','Teaching','09 Jan','Active']] },
    'academic-setup': { columns: ['Configuration','Code','Items','Owner','Status'], rows: [['Faculty','FAC','8','Academic Affairs','Active'],['Program','PROG','12','Registrar','Active'],['Semester','SEM','4','Academic Affairs','Active']] },
    system: { columns: ['Setting','Value','Scope','Owner','Status'], rows: [['Academic year','2026-2027','Institution','Administrator','Active'],['Grade scale','A–F','Academic','Registrar','Active']] },
    'audit-log': { columns: ['User','Action','Module','Time','Status'], rows: [['N. Ratha','Updated grade','Grades','09:42','Success'],['Sokha Chan','Submitted leave','Leave','09:18','Success']] },
  }

  const table = tableMap[page ?? '']
  const workflowItems = page === 'leave' || page === 'leave-decisions'
    ? [{name:'Sick leave request',meta:'Submitted 18 January 2027',status:'Pending' as const},{name:'Personal leave',meta:'Submitted 03 January 2027',status:'Approved' as const},{name:'Family emergency',meta:'Submitted 27 December 2026',status:'Rejected' as const}]
    : page === 'appeals' || page === 'grade-approval'
      ? [{name:'SE-301 grade appeal',meta:'Sokha Chan · Software Engineering',status:'Pending' as const},{name:'MA-201 grade appeal',meta:'Malis Kim · Discrete Mathematics',status:'Approved' as const},{name:'DB-202 grade correction',meta:'Nara Lim · Database Systems',status:'Completed' as const}]
      : [{name:`${title} record 01`,meta:'Updated 12 January 2027',status:'Approved' as const},{name:`${title} record 02`,meta:'Updated 11 January 2027',status:'Pending' as const},{name:`${title} record 03`,meta:'Updated 09 January 2027',status:'Completed' as const}]

  return (
    <AppShell role={role} title={title}>
      {page === 'schedule' && role === 'Student'
        ? <ScheduleView />
        : page === 'grades' && role === 'Student'
          ? <GradesView />
        : page === 'grades' && role === 'Teacher'
          ? <TeacherGradeView />
        : page === 'classes' && role === 'Teacher'
          ? <TeacherClassesView />
        : page === 'attendance' && role === 'Student'
          ? <AttendanceView />
        : page === 'attendance' && role === 'Teacher'
          ? <TeacherAttendanceView />
        : page === 'announcements'
          ? <AnnouncementsView />
        : page === 'reports' && role === 'Management'
          ? <ReportsView />
        : page === 'fees' && role === 'Student'
          ? <FeesView />
        : page === 'settings' || page === 'profile'
          ? <ProfileView />
        : page === 'dashboard' || page === 'overview'
          ? <DashboardView role={role} />
        : ['leave','appeals','grade-approval','leave-decisions','feedback','import-export'].includes(page ?? '')
          ? <WorkflowPage title={title} subtitle={`Review and manage ${title.toLowerCase()} records.`} items={workflowItems} hasImport={page === 'import-export'} />
          : page === 'people' && role === 'Staff'
            ? <PeopleView />
            : page === 'users' && role === 'Admin'
              ? <AdminUsersView />
              : (page === 'permissions' || page === 'academic-setup' || page === 'system') && role === 'Admin'
                ? <ConfigurationView title={title} />
                : <FeaturePage title={title} description={`Manage ${title.toLowerCase()} records and review current activity for the ${role.toLowerCase()} portal.`} stats={stats} columns={table?.columns} rows={table?.rows} action={role === 'Admin' ? 'Create new' : 'Add new'} />}
    </AppShell>
  )
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<SignIn />} />
      {(['student','teacher','management','staff','admin'] as const).map(role => (
        <Route key={role} path={`/${role}/:page`} element={<PortalPage role={role[0].toUpperCase() + role.slice(1) as 'Student' | 'Teacher' | 'Management' | 'Staff' | 'Admin'} />} />
      ))}
      <Route path="/mobile" element={<MobilePreview />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="*" element={<Navigate to="/student/schedule" replace />} />
    </Routes>
  )
}

export default function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>
}
