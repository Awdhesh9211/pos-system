import { Store, GitBranch, TrendingUp, ShieldCheck } from 'lucide-react';
import StatCard from '@/components/common/StatCard';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';
import { useGetAllStoresQuery } from '@/features/store/storeApi';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';

const AdminDashboard = () => {
  const { data: stores = [], isLoading } = useGetAllStoresQuery();
  const navigate = useNavigate();

  const activeStores = stores.filter((s) => s.status === 'ACTIVE').length;

  console.log("stores", stores);

  const columns = [
    { key: 'brand', label: 'Store Brand', render: (r) => r.brand ?? '-' },
    { key: 'storeType', label: 'Type', render: (r) => r.storeType ?? '-' },
    { key: 'email', label: 'Email', render: (r) => r.contact?.email ?? '-' },
    { key: 'phone', label: 'Phone', render: (r) => r.contact?.phone ?? '-' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => (
        <Badge variant={row.status === 'ACTIVE' ? 'default' : 'destructive'}>
          {row.status}
        </Badge>
      ),
    },
    {
      key: 'actions',
      label: '',
      render: () => (
        <Button variant="ghost" size="sm" onClick={() => navigate(ROUTES.SUPER_ADMIN_STORES)}>
          Manage
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Super Admin Dashboard" description="Manage all stores and system-wide settings" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Stores" value={stores.length} icon={Store} />
        <StatCard title="Active Stores" value={activeStores} icon={ShieldCheck} trend="up" trendValue="+Active" />
        <StatCard title="Suspended Stores" value={stores.length - activeStores} icon={Store} />
        <StatCard title="Platform Health" value="Good" icon={TrendingUp} />
      </div>

      <div className="flex justify-end mb-4">
        <Button variant="default" onClick={() => navigate(ROUTES.SUPER_ADMIN_EMPLOYEES)}>
          Manage Employees
        </Button>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-3">All Stores</h2>
        <DataTable columns={columns} data={stores} isLoading={isLoading} emptyMessage="No stores registered." />
      </div>
    </div>
  );
};

export default AdminDashboard;
