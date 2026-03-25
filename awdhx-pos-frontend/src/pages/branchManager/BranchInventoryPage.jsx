import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useGetAllInventoryByBranchQuery } from '@/features/inventory/inventoryApi';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';

const BranchInventoryPage = () => {
    const { user } = useAuth();
    const branchId = user?.branch?.id;

    const { data: inventory = [], isLoading } = useGetAllInventoryByBranchQuery(branchId, { skip: !branchId });

    const columns = [
        { key: 'productName', label: 'Product Name', render: (r) => r.product?.name || 'Unknown' },
        { key: 'sku', label: 'SKU', render: (r) => r.product?.sku || '-' },
        { key: 'quantity', label: 'Stock Level', render: (r) => <span className="font-bold">{r.quantity}</span> },
        { key: 'lowStockThreshold', label: 'Low Stock Limit', render: (r) => r.lowStockThreshold }
    ];

    return (
        <div className="space-y-6 max-w-7xl mx-auto p-2">
            <PageHeader title="Branch Inventory" description="Current stock levels." />
            <DataTable columns={columns} data={inventory} isLoading={isLoading} emptyMessage="No inventory." />
        </div>
    );
};

export default BranchInventoryPage;
