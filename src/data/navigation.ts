export type Role = 'Student' | 'Teacher' | 'Management' | 'Staff' | 'Admin'

export interface NavItem {
  label: string
  path: string
}

export const navigation: Record<Role, NavItem[]> = {
  Student: [
    { label: 'Dashboard', path: '/student/dashboard' },
    { label: 'Schedule', path: '/student/schedule' },
    { label: 'Attendance', path: '/student/attendance' },
    { label: 'Grades', path: '/student/grades' },
    { label: 'Leave', path: '/student/leave' },
    { label: 'Feedback', path: '/student/feedback' },
    { label: 'Fees', path: '/student/fees' },
    { label: 'Announcements', path: '/student/announcements' },
  ],
  Teacher: [
    { label: 'Dashboard', path: '/teacher/dashboard' },
    { label: 'Classes', path: '/teacher/classes' },
    { label: 'Attendance', path: '/teacher/attendance' },
    { label: 'Grades', path: '/teacher/grades' },
    { label: 'Appeals', path: '/teacher/appeals' },
    { label: 'Feedback', path: '/teacher/feedback' },
    { label: 'Leave', path: '/teacher/leave' },
    { label: 'Announcements', path: '/teacher/announcements' },
  ],
  Management: [
    { label: 'Overview', path: '/management/overview' },
    { label: 'Grade Approval', path: '/management/grade-approval' },
    { label: 'Leave Decisions', path: '/management/leave-decisions' },
    { label: 'Reports', path: '/management/reports' },
    { label: 'Feedback', path: '/management/feedback' },
    { label: 'Announcements', path: '/management/announcements' },
    { label: 'Audit Log', path: '/management/audit-log' },
  ],
  Staff: [
    { label: 'Dashboard', path: '/staff/dashboard' },
    { label: 'People Records', path: '/staff/people' },
    { label: 'Classes & Batches', path: '/staff/classes' },
    { label: 'Import / Export', path: '/staff/import-export' },
    { label: 'Scheduling', path: '/staff/scheduling' },
    { label: 'Fees', path: '/staff/fees' },
    { label: 'Announcements', path: '/staff/announcements' },
  ],
  Admin: [
    { label: 'Dashboard', path: '/admin/dashboard' },
    { label: 'Users & Roles', path: '/admin/users' },
    { label: 'Roles & Permissions', path: '/admin/permissions' },
    { label: 'Academic Setup', path: '/admin/academic-setup' },
    { label: 'System', path: '/admin/system' },
    { label: 'Audit Log', path: '/admin/audit-log' },
  ],
}
