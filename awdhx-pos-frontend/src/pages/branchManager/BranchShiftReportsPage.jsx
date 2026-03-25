import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useGetShiftsByBranchQuery } from '@/features/shifts/shiftApi';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';
import { formatCurrency } from '@/utils/formatCurrency';

const BranchShiftReportsPage = () => {
    const { user } = useAuth();
    const branchId = user?.branch?.id;

    const { data: shifts = [], isLoading } = useGetShiftsByBranchQuery(branchId, { skip: !branchId });

    const columns = [
        { key: 'cashier', label: 'Cashier', render: (r) => r.cashier?.fullName },
        { key: 'startTime', label: 'Started', render: (r) => new Date(r.startTime).toLocaleString() },
        { key: 'endTime', label: 'Ended', render: (r) => r.endTime ? new Date(r.endTime).toLocaleString() : 'Active' },
        { key: 'openingBalance', label: 'Opening Total', render: (r) => formatCurrency(r.openingBalance) },
        { key: 'expectedClosingBalance', label: 'Expected Total', render: (r) => r.endTime ? formatCurrency(r.expectedClosingBalance) : '-' },
    ];

    return (
        <div className="space-y-6 max-w-7xl mx-auto p-2">
            <PageHeader title="Shift Reports" description="Cashier shift histories." />
            <DataTable columns={columns} data={shifts} isLoading={isLoading} emptyMessage="No shifts recorded." />
        </div>
    );
};

export default BranchShiftReportsPage;
