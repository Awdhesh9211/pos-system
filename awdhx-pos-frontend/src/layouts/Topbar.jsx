import { useLocation } from 'react-router-dom';
import { Moon, Sun, Bell } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { Badge } from '@/components/ui/badge';
import { USER_ROLES } from '@/constants/roles';

const roleLabel = {
  [USER_ROLES.SUPER_ADMIN]: 'Super Admin',
  [USER_ROLES.STORE_MANAGER]: 'Store Manager',
  [USER_ROLES.BRANCH_MANAGER]: 'Branch Manager',
  [USER_ROLES.CASHIER]: 'Cashier',
};

const pathLabel = (pathname) => {
  const seg = pathname.split('/').filter(Boolean);
  return seg
    .map((s) => s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()))
    .join(' › ');
};

const Topbar = () => {
  const { user, role } = useAuth();
  const location = useLocation();
  const [dark, setDark] = useState(
    () => document.documentElement.classList.contains('dark')
  );

  const toggleDark = () => {
    document.documentElement.classList.toggle('dark');
    setDark((d) => !d);
  };

  return (
    <header className="h-16 px-6 flex items-center justify-between bg-background border-b border-border shrink-0">
      {/* Breadcrumb */}
      <div>
        <p className="text-sm text-muted-foreground">{pathLabel(location.pathname)}</p>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={toggleDark}>
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </Button>
        <Button variant="ghost" size="icon">
          <Bell size={18} />
        </Button>
        <div className="flex items-center gap-2 pl-2 border-l border-border">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm uppercase">
            {user?.fullName?.[0] ?? 'U'}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium leading-none">{user?.fullName}</p>
            <Badge variant="secondary" className="text-[10px] mt-0.5 h-4">
              {roleLabel[role] ?? role}
            </Badge>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
