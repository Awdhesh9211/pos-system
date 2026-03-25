import { useAuth } from '@/hooks/useAuth';
import { useGetOrdersByCashierQuery } from '@/features/orders/orderApi';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';
import { formatCurrency } from '@/utils/formatCurrency';

const CashierOrdersPage = () => {
    const { user } = useAuth();
    const cashierId = user?.id;

    const { data: orders = [], isLoading } = useGetOrdersByCashierQuery(cashierId, { skip: !cashierId });

    const columns = [
        { key: 'id', label: 'Order ID' },
        { 
            key: 'orderDate', 
            label: 'Time', 
            render: (r) => new Date(r.orderDate).toLocaleString() 
        },
        { 
            key: 'totalAmount', 
            label: 'Amount', 
            render: (r) => <span className="font-bold text-slate-900 dark:text-slate-100">{formatCurrency(r.totalAmount)}</span>
        },
        { key: 'status', label: 'Status' },
        { key: 'paymentMethod', label: 'Payment' }
    ];

    return (
        <div className="space-y-6 max-w-7xl mx-auto p-2">
            <PageHeader title="Order History" description="Your processed transactions." />
            
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden p-1">
                <DataTable columns={columns} data={orders} isLoading={isLoading} emptyMessage="No orders found." />
            </div>
        </div>
    );
};

export default CashierOrdersPage;
