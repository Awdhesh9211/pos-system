import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import BranchManagerSideBar from './BranchManagerSideBar';
import BranchManagerTopBar from './BranchManagerTopBar';

const BranchManagerDashboardLayout = () => {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <div className="flex h-screen overflow-hidden bg-background">
            <BranchManagerSideBar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />

            <div className="flex flex-col flex-1 overflow-hidden">
                <BranchManagerTopBar />
                <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-slate-50/50 dark:bg-slate-950/20">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default BranchManagerDashboardLayout;
