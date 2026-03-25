import { useLocation } from 'react-router-dom';
import { Moon, Sun, Bell } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { Badge } from '@/components/ui/badge';
import { USER_ROLES } from '@/constants/roles';

const roleLabel = {
    [USER_ROLES.SUPER_ADMIN]: 'Super Admin',
    [USER_ROLES.STORE_MANAGER]: 'Store Admin',
};

const pathLabel = (pathname) => {
    const seg = pathname.split('/').filter(Boolean);
    return seg
        .map((s) => s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()))
        .join(' › ');
};

const StoreAdminTopBar = () => {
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
            <div>
                <p className="text-sm font-medium text-muted-foreground">
                    <span className="text-primary/60 font-bold">STA</span> › {pathLabel(location.pathname)}
                </p>
            </div>

            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={toggleDark}>
                    {dark ? <Sun size={18} /> : <Moon size={18} />}
                </Button>
                <Button variant="ghost" size="icon" className="relative">
                    <Bell size={18} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
                </Button>

                <div className="flex items-center gap-3 pl-2 border-l border-border ml-2">
                    <div className="flex flex-col items-end hidden sm:flex">
                        <p className="text-sm font-semibold leading-none">{user?.fullName}</p>
                        <Badge variant="outline" className="text-[10px] mt-1 h-4 bg-primary/5 text-primary border-primary/20">
                            {roleLabel[role] ?? 'Store Admin'}
                        </Badge>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm shadow-sm">
                        {user?.fullName?.[0] ?? 'A'}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default StoreAdminTopBar;