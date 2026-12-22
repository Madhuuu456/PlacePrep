import { NavLink, Outlet } from 'react-router'
import { LayoutDashboard, Brain, Timer, Code2, Briefcase, ClipboardList } from 'lucide-react'

const links = [
  ['/', 'Dashboard', LayoutDashboard], ['/aptitude', 'Aptitude', Brain],
  ['/tests', 'Mock tests', Timer], ['/coding', 'Coding', Code2],
  ['/jobs', 'Jobs', Briefcase], ['/applications', 'Applications', ClipboardList],
]

export default function AppLayout() {
  return (
    <div className="min-h-screen md:flex">
      <aside className="border-line bg-panel border-b p-4 md:w-60 md:border-r md:border-b-0">
        <p className="mb-4 text-2xl font-bold">Place<span className="text-accent">Prep</span></p>
        <nav aria-label="Main" className="flex gap-1 overflow-x-auto md:flex-col">
          {links.map(([to, label, Icon]) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 whitespace-nowrap ${
                isActive ? 'bg-accent text-(--color-base) font-bold' : 'text-muted hover:text-ink'}`}>
              <Icon size={18} aria-hidden="true" />{label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-6 md:p-10"><Outlet /></main>
    </div>
  )
}
