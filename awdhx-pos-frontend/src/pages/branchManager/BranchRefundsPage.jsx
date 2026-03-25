import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useGetRefundsByBranchQuery } from '@/features/refunds/refundApi';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';
import { formatCurrency } from '@/utils/formatCurrency';

const BranchRefundsPage = () => {
    const { user } = useAuth();
    const branchId = user?.branch?.id;

    const { data: refunds = [], isLoading } = useGetRefundsByBranchQuery(branchId, { skip: !branchId });

    const columns = [
        { key: 'orderId', label: 'Order ID' },
        { key: 'reason', label: 'Reason' },
        { key: 'totalRefundAmount', label: 'Refund Amount', render: (r) => formatCurrency(r.totalRefundAmount) },
        { key: 'status', label: 'Status' },
        { key: 'cashier', label: 'Processed By', render: (r) => r.cashier?.fullName }
    ];

    return (
        <div className="space-y-6 max-w-7xl mx-auto p-2">
            <PageHeader title="Refunds" description="Processed returns." />
            <DataTable columns={columns} data={refunds} isLoading={isLoading} emptyMessage="No refunds." />
        </div>
    );
};

export default BranchRefundsPage;
