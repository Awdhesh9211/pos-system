import { useAuth } from '@/hooks/useAuth';
import { useGetRefundsByCashierQuery } from '@/features/refunds/refundApi';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';
import { formatCurrency } from '@/utils/formatCurrency';

const CashierRefundsPage = () => {
    const { user } = useAuth();
    const cashierId = user?.id;

    const { data: refunds = [], isLoading } = useGetRefundsByCashierQuery(cashierId, { skip: !cashierId });

    const columns = [
        { key: 'id', label: 'Refund ID' },
        { 
            key: 'refundDate', 
            label: 'Date', 
            render: (r) => new Date(r.refundDate).toLocaleString() 
        },
        { key: 'orderId', label: 'Original Order' },
        { 
            key: 'totalRefundAmount', 
            label: 'Refund Amount', 
            render: (r) => <span className="font-bold text-red-500">{formatCurrency(r.totalRefundAmount)}</span>
        },
        { key: 'reason', label: 'Reason' }
    ];

    return (
        <div className="space-y-6 max-w-7xl mx-auto p-2">
            <PageHeader title="Refunds History" description="Returns authorized by you." />
            
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden p-1">
                <DataTable columns={columns} data={refunds} isLoading={isLoading} emptyMessage="No refunds processed." />
            </div>
        </div>
    );
};

export default CashierRefundsPage;
