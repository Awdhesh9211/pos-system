import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
  LayoutDashboard, ShoppingCart, Package, Boxes,
  Users,ClipboardList, RotateCcw, Clock, Store,
  GitBranch, ChevronLeft, ChevronRight, LogOut, Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { logout } from '@/features/auth/authSlice';
import { useAuth } from '@/hooks/useAuth';
import { USER_ROLES } from '@/constants/roles';
import { ROUTES } from '@/constants/routes';
import { Button } from '@/components/ui/button';

const navGroups = {
  [USER_ROLES.SUPER_ADMIN]: [
    {
      label: 'Management',
      links: [
        { to: ROUTES.SUPER_ADMIN, label: 'Dashboard', icon: LayoutDashboard, end: true },
        { to: ROUTES.SUPER_ADMIN_STORES, label: 'Stores', icon: Store },
      ],
    },
  ],
  [USER_ROLES.STORE_MANAGER]: [
    {
      label: 'Overview',
      links: [
        { to: ROUTES.ADMIN, label: 'Dashboard', icon: LayoutDashboard, end: true },
      ],
    },
    {
      label: 'Operations',
      links: [
        { to: ROUTES.ADMIN_BRANCHES, label: 'Branches', icon: GitBranch },
        { to: ROUTES.ADMIN_PRODUCTS, label: 'Products', icon: Package },
        { to: ROUTES.ADMIN_INVENTORY, label: 'Inventory', icon: Boxes },
        { to: ROUTES.ADMIN_ORDERS, label: 'Orders', icon: ClipboardList },
        { to: ROUTES.ADMIN_REFUNDS, label: 'Refunds', icon: RotateCcw },
        { to: ROUTES.ADMIN_SHIFTS, label: 'Shift Reports', icon: Clock },
      ],
    },
  ],
  [USER_ROLES.BRANCH_MANAGER]: [
    {
      label: 'Overview',
      links: [
        { to: ROUTES.ADMIN, label: 'Dashboard', icon: LayoutDashboard, end: true },
      ],
    },
    {
      label: 'Operations',
      links: [
        { to: ROUTES.ADMIN_PRODUCTS, label: 'Products', icon: Package },
        { to: ROUTES.ADMIN_INVENTORY, label: 'Inventory', icon: Boxes },
        { to: ROUTES.ADMIN_ORDERS, label: 'Orders', icon: ClipboardList },
        { to: ROUTES.ADMIN_REFUNDS, label: 'Refunds', icon: RotateCcw },
        { to: ROUTES.ADMIN_SHIFTS, label: 'Shift Reports', icon: Clock },
      ],
    },
  ],
  [USER_ROLES.CASHIER]: [
    {
      label: 'POS',
      links: [
        { to: ROUTES.CASHIER_POS, label: 'Point of Sale', icon: ShoppingCart },
        { to: ROUTES.CASHIER_ORDERS, label: 'Order History', icon: ClipboardList },
        { to: ROUTES.CASHIER_REFUNDS, label: 'Refunds', icon: RotateCcw },
        { to: ROUTES.CASHIER_SHIFT, label: 'My Shift', icon: Clock },
      ],
    },
  ],
};

const Sidebar = ({ collapsed, onToggle }) => {
  const { role, user } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const groups = navGroups[role] ?? [];

  const handleLogout = () => {
    dispatch(logout());
    navigate(ROUTES.LOGIN, { replace: true });
  };

  return (
    <aside
      className={cn(
        'h-screen flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300 shrink-0',
        collapsed ? 'w-[68px]' : 'w-64'
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-sidebar-border shrink-0">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
          <Zap size={16} className="text-primary-foreground" />
        </div>
        {!collapsed && (
          <span className="font-bold text-sidebar-foreground text-lg truncate">Awdhx POS</span>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="ml-auto shrink-0 w-7 h-7"
          onClick={onToggle}
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </Button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-4">
        {groups.map((group) => (
          <div key={group.label}>
            {!collapsed && (
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest px-2 mb-1">
                {group.label}
              </p>
            )}
            <ul className="space-y-0.5">
              {group.links.map(({ to, label, icon: Icon, end }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 px-2 py-2 rounded-lg text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                          : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                      )
                    }
                  >
                    <Icon size={18} className="shrink-0" />
                    {!collapsed && <span className="truncate">{label}</span>}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-2 border-t border-sidebar-border flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0 text-primary font-bold text-sm uppercase">
          {user?.fullName?.[0] ?? 'U'}
        </div>
        {!collapsed && (
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user?.fullName ?? 'User'}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
        )}
        <Button variant="ghost" size="icon" className="shrink-0 w-8 h-8 text-destructive" onClick={handleLogout}>
          <LogOut size={15} />
        </Button>
      </div>
    </aside>
  );
};

export default Sidebar;
