import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
    MonitorSmartphone, ShoppingCart, RotateCcw, Clock,
    LogOut, ChevronLeft, ChevronRight, Store
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { logout } from '@/features/auth/authSlice';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/constants/routes';
import { Button } from '@/components/ui/button';

const cashierNav = [
    {
        label: 'Terminal',
        links: [
            { to: ROUTES.CASHIER.POS, label: 'Point of Sale', icon: MonitorSmartphone },
            { to: ROUTES.CASHIER.SHIFT, label: 'Shift Control', icon: Clock },
        ],
    },
    {
        label: 'Transactions',
        links: [
            { to: ROUTES.CASHIER.ORDERS, label: 'Order History', icon: ShoppingCart },
            { to: ROUTES.CASHIER.REFUNDS, label: 'Process Refund', icon: RotateCcw },
        ],
    },
];

const CashierSideBar = ({ collapsed, onToggle }) => {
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
                <div className="w-8 h-8 rounded-xl bg-orange-500 flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/20 lg:w-9 lg:h-9">
                    <Store size={18} className="text-white" fill="currentColor" />
                </div>
                {!collapsed && (
                    <div className="flex flex-col leading-none">
                        <span className="font-bold text-white text-lg tracking-tight">
                            {user?.store?.brand || 'Terminal'}<span className="text-orange-400">POS</span>
                        </span>
                        <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">{user?.branch?.name || 'Branch'}</span>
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
                {cashierNav.map((group) => (
                    <div key={group.label}>
                        {!collapsed && (
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[2px] px-3 mb-3">
                                {group.label}
                            </p>
                        )}
                        <ul className="space-y-1">
                            {group.links.map(({ to, label, icon: Icon }) => (
                                <li key={to}>
                                    <NavLink
                                        to={to}
                                        className={({ isActive }) => cn(
                                            'flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all group relative overflow-hidden',
                                            isActive
                                                ? 'bg-orange-500/10 text-orange-500 shadow-sm ring-1 ring-orange-500/20'
                                                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
                                        )}
                                    >
                                        <Icon size={20} className={cn("shrink-0", !collapsed && "group-hover:scale-110 transition-transform")} />
                                        {!collapsed && <span className="truncate">{label}</span>}
                                        {/* <span className={cn("absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-orange-400 to-orange-600 shadow-sm transition-transform origin-bottom duration-300", isActive ? "scale-y-100" : "scale-y-0")} /> */}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </nav>

            {/* Profile Footer */}
            <div className="p-4 border-t border-slate-800 bg-slate-950/80">
                <Button 
                    variant="destructive" 
                    className={cn("w-full bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border border-red-500/20", collapsed && "p-2")}
                    onClick={handleLogout}
                >
                    <LogOut size={16} className={cn("shrink-0", !collapsed && "mr-2")} />
                    {!collapsed && "End Session"}
                </Button>
            </div>
        </aside>
    );
};

export default CashierSideBar;
