import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useGetOrdersByBranchQuery } from '@/features/orders/orderApi';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';
import { formatCurrency } from '@/utils/formatCurrency';

const BranchOrdersPage = () => {
    const { user } = useAuth();
    const branchId = user?.branch?.id;

    const { data: ordersData, isLoading } = useGetOrdersByBranchQuery({ branchId, page: 0, size: 50 }, { skip: !branchId });
    const orders = ordersData?.content || [];

    const columns = [
        { key: 'orderNumber', label: 'Order #' },
        { 
            key: 'totalAmount', 
            label: 'Amount', 
            render: (r) => formatCurrency(r.totalAmount) 
        },
        { key: 'status', label: 'Status' },
        { key: 'paymentMethod', label: 'Payment' }
    ];

    return (
        <div className="space-y-6 max-w-7xl mx-auto p-2">
            <PageHeader title="Branch Orders" description="Recent transactions." />
            <DataTable columns={columns} data={orders} isLoading={isLoading} emptyMessage="No orders processed." />
        </div>
    );
};

export default BranchOrdersPage;
