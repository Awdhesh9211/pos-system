import { useAuth } from '@/hooks/useAuth';
import { useGetRefundsByBranchQuery, useDeleteRefundMutation } from '@/features/refunds/refundApi';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/utils/formatCurrency';
import { formatDate } from '@/utils/formatDate';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Trash2 } from 'lucide-react';

const RefundsPage = () => {
  const { user } = useAuth();
  const branchId = user?.branchId;
  const { data: refunds = [], isLoading } = useGetRefundsByBranchQuery(branchId, { skip: !branchId });
  const [deleteRefund] = useDeleteRefundMutation();
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleDelete = async () => {
    try {
      await deleteRefund(deleteTarget.id).unwrap();
      toast.success('Refund deleted');
    } catch { toast.error('Failed to delete'); } finally { setDeleteTarget(null); }
  };

  const columns = [
    { key: 'id', label: 'Refund #', render: (r) => `#${r.id}` },
    { key: 'orderId', label: 'Order #', render: (r) => `#${r.orderId ?? '-'}` },
    { key: 'reason', label: 'Reason', render: (r) => r.reason ?? '-' },
    { key: 'amount', label: 'Amount', render: (r) => formatCurrency(r.amount) },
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
      <PageHeader title="Refunds" description="View all branch refund records" />
      <DataTable columns={columns} data={refunds} isLoading={isLoading} emptyMessage="No refunds found." />
      <ConfirmDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}
        title="Delete Refund?" description={`Delete refund #${deleteTarget?.id}?`} onConfirm={handleDelete} />
    </div>
  );
};

export default RefundsPage;
