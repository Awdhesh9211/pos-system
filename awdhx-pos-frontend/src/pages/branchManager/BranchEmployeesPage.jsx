import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useGetBranchEmployeesQuery } from '@/features/users/userApi';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';
import { Mail, Phone } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const BranchEmployeesPage = () => {
    const { user } = useAuth();
    const branchId = user?.branch?.id;

    const { data: employees = [], isLoading } = useGetBranchEmployeesQuery(branchId, { skip: !branchId });

    const columns = [
        { 
            key: 'fullName', 
            label: 'Staff Member', 
            render: (r) => (
                <div className="flex items-center gap-3 py-1">
                    <div className="w-9 h-9 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center font-bold text-blue-600 border border-blue-100 dark:border-blue-800">
                        {r.fullName?.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex flex-col">
                        <p className="font-bold text-sm text-slate-900 dark:text-slate-100">{r.fullName}</p>
                        <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-0.5">
                            <span className="flex items-center gap-1"><Mail size={10}/> {r.email}</span>
                            {r.phone && <span className="flex items-center gap-1"><Phone size={10}/> {r.phone}</span>}
                        </div>
                    </div>
                </div>
            ) 
        },
        {
            key: 'role',
            label: 'Position',
            render: (r) => (
                <Badge variant="outline" className={`uppercase text-[10px] tracking-wider font-bold ${
                    r.role === 'ROLE_BRANCH_MANAGER' 
                        ? 'bg-blue-50 text-blue-700 border-blue-200' 
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                }`}>
                    {r.role?.replace('ROLE_', '')?.replace('BRANCH_', '')}
                </Badge>
            )
        }
    ];

    return (
        <div className="space-y-6 max-w-7xl mx-auto p-2">
            <PageHeader title="Staff & Personnel" description="View cashiers and staff assigned to this branch." />
            
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                <DataTable columns={columns} data={employees} isLoading={isLoading} emptyMessage="No staff hired yet." />
            </div>
        </div>
    );
};

export default BranchEmployeesPage;
