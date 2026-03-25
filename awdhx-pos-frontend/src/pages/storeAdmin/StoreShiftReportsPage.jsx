import { useAuth } from '@/hooks/useAuth';
import { useGetShiftsByBranchQuery } from '@/features/shifts/shiftApi';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/utils/formatDate';
import { formatCurrency } from '@/utils/formatCurrency';

const ShiftReportsPage = () => {
  const { user } = useAuth();
  const branchId = user?.branchId;
  const { data: shifts = [], isLoading } = useGetShiftsByBranchQuery(branchId, { skip: !branchId });

  const columns = [
    { key: 'id', label: 'Shift #', render: (r) => `#${r.id}` },
    { key: 'cashierId', label: 'Cashier', render: (r) => `#${r.cashierId ?? '-'}` },
    { key: 'startTime', label: 'Start', render: (r) => formatDate(r.startTime) },
    { key: 'endTime', label: 'End', render: (r) => r.endTime ? formatDate(r.endTime) : <Badge>Active</Badge> },
    { key: 'totalSales', label: 'Total Sales', render: (r) => formatCurrency(r.totalSales) },
    { key: 'totalOrders', label: 'Orders', render: (r) => r.totalOrders ?? 0 },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Shift Reports" description="View all cashier shift records for this branch" />
      <DataTable columns={columns} data={shifts} isLoading={isLoading} emptyMessage="No shift reports found." />
    </div>
  );
};

export default ShiftReportsPage;
