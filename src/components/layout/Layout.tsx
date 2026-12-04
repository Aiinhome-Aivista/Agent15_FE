import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/auth'
import {
  LayoutDashboard, AlertTriangle, Users, BarChart3, Cloud, Upload,
  FileText, Bot, MessageSquare, FileBarChart, LogOut, Shield, Bell
} from 'lucide-react'

const nav = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/cases', icon: AlertTriangle, label: 'Exception Cases' },
  { to: '/vendors', icon: Users, label: 'Vendors' },
  { to: '/analytics', icon: BarChart3, label: 'Spend Analytics' },
  { to: '/connectors', icon: Cloud, label: 'Connectors' },
  // { to: '/upload', icon: Upload, label: 'CSV Upload' },
  { to: '/policy', icon: FileText, label: 'Policy Upload' },
  { to: '/agents', icon: Bot, label: 'Agent Monitor' },
  // { to: '/chat', icon: MessageSquare, label: 'AI Chat' },
  { to: '/reports', icon: FileBarChart, label: 'Reports' },
]

export default function Layout() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Sidebar */}
      <aside style={{
        width: 220, background: 'var(--surface)', borderRight: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column', flexShrink: 0
      }}>
        {/* Logo */}
        <div style={{ padding: '20px 16px 12px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, background: 'var(--brand)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Shield size={18} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>SpendGuard</div>
              <div style={{ fontSize: 10, color: 'var(--muted)' }}>AI Exception Agent</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '12px 8px', overflowY: 'auto' }}>
          {nav.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to} style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px',
              borderRadius: 8, textDecoration: 'none', fontSize: 13, fontWeight: 500,
              marginBottom: 2, transition: 'all .15s',
              color: isActive ? '#fff' : 'var(--muted)',
              background: isActive ? 'rgba(79,110,247,.2)' : 'transparent',
              borderLeft: isActive ? '2px solid var(--brand)' : '2px solid transparent',
            })}>
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* User */}
        <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)' }}>
          <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 4 }}>{user?.email}</div>
          <div style={{ fontSize: 11, color: 'var(--brand)', marginBottom: 8, textTransform: 'capitalize' }}>{user?.role}</div>
          <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', fontSize: 12 }} onClick={handleLogout}>
            <LogOut size={13} /> Sign out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, overflowY: 'auto', background: 'var(--bg)' }}>
        <Outlet />
      </main>
    </div>
  )
}
