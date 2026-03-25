import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
    LayoutDashboard, Users, Store, Settings,
    LogOut, Zap, ChevronLeft, ChevronRight,
    Package, Boxes, ShoppingCart, BarChart3, GitBranch
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { logout } from '@/features/auth/authSlice';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/constants/routes';
import { Button } from '@/components/ui/button';

// Navigation matching the "Store Captain" responsibilities
const storeAdminNav =[
    {
        label: 'Overview',
        links:[
            { to: ROUTES.STORE.ROOT, label: 'Dashboard', icon: LayoutDashboard, end: true },
        ],
    },
    {
        label: 'Administration',
        links:[
            { to: ROUTES.STORE.BRANCHES, label: 'Branch Control', icon: GitBranch },
            { to: ROUTES.STORE.EMPLOYEES, label: 'User Management', icon: Users },
        ],
    },
    {
        label: 'Catalog & Stock',
        links:[
            { to: ROUTES.STORE.CATEGORIES, label: 'Categories', icon: Settings },
            { to: ROUTES.STORE.PRODUCTS, label: 'Products', icon: Package },
            { to: ROUTES.STORE.INVENTORY, label: 'Inventory', icon: Boxes },
        ],
    },
    {
        label: 'Sales & Reports',
        links:[
            { to: ROUTES.STORE.ORDERS, label: 'Orders & Sales', icon: ShoppingCart },
            { to: ROUTES.STORE.SHIFTS, label: 'Shift Reports', icon: BarChart3 },
        ],
    },
];

const StoreAdminSideBar = ({ collapsed, onToggle }) => {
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
                <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/20">
                    <Store size={18} className="text-white" fill="currentColor" />
                </div>
                {!collapsed && (
                    <div className="flex flex-col leading-none">
                        <span className="font-bold text-white text-lg tracking-tight">
                            {user?.store?.brand || 'Store'}<span className="text-emerald-400">Hub</span>
                        </span>
                        <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Store Admin</span>
                    </div>
                )}
                <Button
                    variant="ghost" size="icon" onClick={onToggle}
                    className="ml-auto text-slate-400 hover:text-white hover:bg-slate-800 h-8 w-8"
                >
                    {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                </Button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-6">
                {storeAdminNav.map((group) => (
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
                                                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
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
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-600 flex items-center justify-center shrink-0 text-white font-bold text-xs border border-white/10">
                        {user?.fullName?.[0] ?? 'A'}
                    </div>
                    {!collapsed && (
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-white truncate">{user?.fullName}</p>
                            <p className="text-[10px] text-slate-500 truncate">Store Admin</p>
                        </div>
                    )}
                    <button onClick={handleLogout} className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors">
                        <LogOut size={16} />
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default StoreAdminSideBar;