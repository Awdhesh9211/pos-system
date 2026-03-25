import { useLocation } from 'react-router-dom';
import { Moon, Sun, Bell } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { Badge } from '@/components/ui/badge';
import { USER_ROLES } from '@/constants/roles';

const roleLabel = {
    [USER_ROLES.CASHIER]: 'Cashier',
};

const pathLabel = (pathname) => {
    const seg = pathname.split('/').filter(Boolean);
    return seg
        .map((s) => s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()))
        .join(' › ');
};

const CashierTopBar = () => {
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
        <header className="h-16 px-6 flex items-center justify-between bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0 shadow-sm">
            <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    <span className="text-orange-500 font-bold">POS</span> › {pathLabel(location.pathname)}
                </p>
            </div>

            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={toggleDark}>
                    {dark ? <Sun size={18} /> : <Moon size={18} />}
                </Button>
                <div className="flex items-center gap-3 pl-2 border-l border-slate-200 dark:border-slate-800 ml-2">
                    <div className="flex flex-col items-end hidden sm:flex">
                        <p className="text-sm font-semibold leading-none text-slate-900 dark:text-white">{user?.fullName}</p>
                        <Badge variant="outline" className="text-[10px] mt-1 h-4 bg-orange-50 text-orange-600 border-orange-200 dark:bg-orange-950 dark:text-orange-400 dark:border-orange-900">
                            {roleLabel[role] ?? 'Cashier'}
                        </Badge>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-sm shadow-sm ring-2 ring-orange-500/20">
                        {user?.fullName?.[0] ?? 'C'}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default CashierTopBar;
