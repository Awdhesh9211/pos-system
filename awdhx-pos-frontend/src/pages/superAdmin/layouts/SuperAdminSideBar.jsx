import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
  LayoutDashboard, Users, Store, Settings, 
  LogOut, Zap, ChevronLeft, ChevronRight, ShieldCheck, BarChart3
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { logout } from '@/features/auth/authSlice';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/constants/routes';
import { Button } from '@/components/ui/button';

const superAdminNav = [
  {
    label: 'Main',
    links: [
      { to: ROUTES.SUPER_ADMIN.ROOT, label: 'Dashboard', icon: LayoutDashboard, end: true },
      { to: ROUTES.SUPER_ADMIN.STORES, label: 'Store Management', icon: Store },
    ],
  },
  {
    label: 'Administration',
    links: [
      { to: ROUTES.SUPER_ADMIN.EMPLOYEES, label: 'All Employees', icon: Users },
      { to: '/super-admin/roles', label: 'Access Control', icon: ShieldCheck },
    ],
  },
  {
    label: 'System',
    links: [
      { to: '/super-admin/reports', label: 'Global Analytics', icon: BarChart3 },
      { to: '/super-admin/settings', label: 'System Settings', icon: Settings },
    ],
  },
];

const SuperAdminSideBar = ({ collapsed, onToggle }) => {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate(ROUTES.LOGIN, { replace: true });
  };

  return (
    <aside className={cn(
      'h-screen flex flex-col bg-slate-950 text-slate-200 border-r border-slate-800 transition-all duration-300 shrink-0',
      collapsed ? 'w-[70px]' : 'w-64'
    )}>
      {/* Brand Header */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-slate-800 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/20">
          <Zap size={18} className="text-white" fill="currentColor" />
        </div>
        {!collapsed && (
          <span className="font-bold text-white text-lg tracking-tight">Admin<span className="text-indigo-400">Hub</span></span>
        )}
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onToggle} 
          className="ml-auto text-slate-400 hover:text-white hover:bg-slate-800 h-8 w-8"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-6">
        {superAdminNav.map((group) => (
          <div key={group.label}>
            {!collapsed && (
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[2px] px-3 mb-3">
                {group.label}
              </p>
            )}
            <ul className="space-y-1">
              {group.links.map(({ to, label, icon: Icon, end }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    className={({ isActive }) => cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all group',
                      isActive 
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-900'
                    )}
                  >
                    <Icon size={20} className={cn("shrink-0", !collapsed && "group-hover:scale-110 transition-transform")} />
                    {!collapsed && <span className="truncate">{label}</span>}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Profile Footer */}
      <div className="p-3 border-t border-slate-800 bg-slate-950/50">
        <div className={cn("flex items-center gap-3 rounded-xl p-2 bg-slate-900/50 border border-slate-800/50", collapsed && "justify-center")}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shrink-0 text-white font-bold text-xs border border-white/10">
            {user?.fullName?.[0] ?? 'S'}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{user?.fullName}</p>
              <p className="text-[10px] text-slate-500 truncate">System Master</p>
            </div>
          )}
          <button 
            onClick={handleLogout}
            className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default SuperAdminSideBar;