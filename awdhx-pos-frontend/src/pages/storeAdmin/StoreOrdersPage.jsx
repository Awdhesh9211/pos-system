import { useAuth } from '@/hooks/useAuth';
import { useGetOrdersByBranchQuery, useDeleteOrderMutation } from '@/features/orders/orderApi';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/utils/formatCurrency';
import { formatDate } from '@/utils/formatDate';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Trash2 } from 'lucide-react';

const OrdersPage = () => {
  const { user } = useAuth();
  const branchId = user?.branchId;
  const { data: orders = [], isLoading } = useGetOrdersByBranchQuery({ branchId }, { skip: !branchId });
  const [deleteOrder] = useDeleteOrderMutation();
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleDelete = async () => {
    try {
      await deleteOrder(deleteTarget.id).unwrap();
      toast.success('Order deleted');
    } catch { toast.error('Failed to delete'); } finally { setDeleteTarget(null); }
  };

  const columns = [
    { key: 'id', label: 'Order #', render: (r) => `#${r.id}` },
    { key: 'customer', label: 'Customer', render: (r) => r.customer?.name ?? 'Walk-in' },
    { key: 'cashier', label: 'Cashier', render: (r) => r.cashier?.fullName ?? '-' },
    { key: 'totalAmount', label: 'Total', render: (r) => formatCurrency(r.totalAmount) },
    { key: 'paymentType', label: 'Payment', render: (r) => <Badge variant="outline">{r.paymentType}</Badge> },
    { key: 'createdAt', label: 'Date', render: (r) => formatDate(r.createdAt) },
    {
      key: 'actions', label: '',
      render: (row) => (
        <Button size="sm" variant="ghost" className="text-destructive" onClick={() => setDeleteTarget(row)}><Trash2 size={13} /></Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Orders" description="View all branch orders" />
      <DataTable columns={columns} data={orders} isLoading={isLoading} emptyMessage="No orders found." />
      <ConfirmDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}
        title="Delete Order?" description={`Delete order #${deleteTarget?.id}?`} onConfirm={handleDelete} />
    </div>
  );
};

export default OrdersPage;
