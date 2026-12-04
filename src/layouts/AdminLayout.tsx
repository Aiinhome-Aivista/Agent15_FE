import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Database,
  BellRing,
  Settings,
  LogOut,
  ShieldCheck,
  Menu,
  X,
  UploadCloud,
  TrendingUp,
  ShoppingCart,
  AlertOctagon,
  MessageSquare,
  BookOpen
} from 'lucide-react';
import toast from 'react-hot-toast';
import ChatWidget from '../components/ChatWidget';

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState({ username: 'Loading...', role: 'Visitor' });

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      navigate('/login');
      return;
    }
    
    fetch(`${import.meta.env.VITE_API_BASE_URL}/auth/me`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    .then(res => {
      if (!res.ok) throw new Error('Unauthenticated');
      return res.json();
    })
    .then(data => {
      setUser({ username: data.username, role: data.role });
    })
    .catch(err => {
      localStorage.removeItem('access_token');
      localStorage.removeItem('token');
      toast.error('Session expired, please login again.');
      navigate('/login');
    });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('access_token');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard className="w-6 h-6 shrink-0" /> },
    { name: 'Connectors', path: '/admin/connectors', icon: <UploadCloud className="w-6 h-6 shrink-0" /> },
    { name: 'Vendor Trends', path: '/admin/vendor-trends', icon: <TrendingUp className="w-6 h-6 shrink-0" /> },
    { name: 'Purchase Data Trends', path: '/admin/purchase-trends', icon: <ShoppingCart className="w-6 h-6 shrink-0" /> },
    { name: 'Rulebook', path: '/admin/rulebook', icon: <BookOpen className="w-6 h-6 shrink-0" /> },
    { name: 'Exception Cases', path: '/admin/exception-cases', icon: <AlertOctagon className="w-6 h-6 shrink-0" /> },
    { name: 'Escalation', path: '/admin/alerts', icon: <BellRing className="w-6 h-6 shrink-0" /> },
    // { name: 'Datasets', path: '/admin/datasets', icon: <Database className="w-6 h-6 shrink-0" /> },
    // { name: 'AI Chat Advisor', path: '/admin/chat', icon: <MessageSquare className="w-6 h-6 shrink-0" /> },
    // { name: 'Settings', path: '/admin/settings', icon: <Settings className="w-6 h-6 shrink-0" /> },
  ];

  return (
    <div className="h-screen w-full bg-slate-50 flex font-sans overflow-hidden">
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-10 md:hidden" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`bg-white border-r border-slate-200 transition-all duration-300 flex flex-col fixed md:relative z-20 h-full
          ${sidebarOpen ? 'w-64 translate-x-0' : 'w-20 -translate-x-full md:translate-x-0'}
        `}
      >
        <div className={`p-6 flex items-center border-b border-slate-100 min-h-[4rem] ${sidebarOpen ? 'justify-between' : 'justify-center'}`}>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-slate-500 hover:bg-slate-100 p-1 rounded transition-colors hidden md:block shrink-0"
            >
              <Menu className="w-6 h-6" />
            </button>
            <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0 hidden md:block" />
            <span className={`text-xl font-bold text-slate-800 tracking-tight whitespace-nowrap transition-all duration-300 ${sidebarOpen ? 'opacity-100 w-auto block' : 'opacity-0 w-0 hidden'}`}>
              SpendGuard
            </span>
          </div>
          {sidebarOpen && (
            <button className="md:hidden text-slate-500 hover:bg-slate-100 p-1 rounded" onClick={() => setSidebarOpen(false)}>
              <X className="w-6 h-6" />
            </button>
          )}
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto overflow-x-hidden">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              title={!sidebarOpen ? item.name : undefined}
              className={`flex items-center rounded-lg text-sm font-medium transition-colors 
                ${sidebarOpen ? 'gap-3 px-4 py-3' : 'justify-center p-3'} 
                ${location.pathname.startsWith(item.path)
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {item.icon}
              <span className={`transition-all duration-300 whitespace-nowrap ${sidebarOpen ? 'opacity-100 block' : 'opacity-0 hidden w-0'}`}>
                {item.name}
              </span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={handleLogout}
            title={!sidebarOpen ? 'Sign Out' : undefined}
            className={`flex items-center rounded-lg text-sm font-medium text-slate-600 hover:bg-rose-50 hover:text-rose-600 transition-colors w-full
              ${sidebarOpen ? 'gap-3 px-4 py-3' : 'justify-center p-3'}
            `}
          >
            <LogOut className="w-6 h-6 shrink-0" />
            <span className={`transition-all duration-300 whitespace-nowrap ${sidebarOpen ? 'opacity-100 block' : 'opacity-0 hidden w-0'}`}>
              Sign Out
            </span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden flex flex-col min-w-0 h-screen">
        {/* Top Navbar */}
        <header className="bg-white h-16 border-b border-slate-200 flex items-center justify-between px-4 md:px-8 shrink-0">
          <div className="flex items-center gap-4">
             {/* Mobile Hamburger */}
             <button 
                onClick={() => setSidebarOpen(true)}
                className="text-slate-500 hover:bg-slate-100 p-2 rounded-lg transition-colors md:hidden"
             >
               <Menu className="w-5 h-5" />
             </button>
          </div>
          <div className="flex-1"></div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="flex flex-col items-end">
                <span className="text-sm font-bold text-slate-800 capitalize">{user.username}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border tracking-wide uppercase ${
                  user.role.includes("Buyer") ? "bg-emerald-50 text-emerald-700 border-emerald-100" :
                  user.role.includes("Manager") ? "bg-blue-50 text-blue-700 border-blue-100" :
                  user.role.includes("Controller") || user.role.includes("CPO") ? "bg-purple-50 text-purple-700 border-purple-100" :
                  user.role.includes("Finance") || user.role.includes("Audit") ? "bg-amber-50 text-amber-700 border-amber-100" :
                  "bg-slate-50 text-slate-700 border-slate-100"
                }`}>
                  {user.role}
                </span>
              </div>
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm uppercase">
                {user.username[0] || 'A'}
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto bg-slate-50">
          <Outlet />
        </div>
      </main>
      
      {/* Global AI Chat Widget */}
    </div>
  );
}
