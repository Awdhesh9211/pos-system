import { Store, Activity, ShieldAlert, CheckCircle2 } from 'lucide-react';
import StatCard from '@/components/common/StatCard';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';
import { useGetAllStoresQuery } from '@/features/store/storeApi';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/utils/formatCurrency';
import { formatDate } from '@/utils/formatDate';

const SuperAdminDashboard = () => {
  const { data: stores = [], isLoading: storesLoading } = useGetAllStoresQuery();

  const totalStores = stores.length;
  const activeStores = stores.filter(s => s.status === 'ACTIVE').length;
  const blockedStores = stores.filter(s => s.status === 'BLOCKED').length;

  const columns = [
    { key: 'id', label: '#', render: (r) => `#${r.id}` },
    {
      key: 'brand',
      label: 'Store Brand',
      render: (r) => r.brand,
    },
    { key: 'storeType', label: 'Type', render: (r) => <Badge variant="secondary" className="uppercase text-[10px] bg-slate-100 text-slate-500">{r.storeType}</Badge> },
    { key: 'email', label: 'Contact Email', render: (r) => r.contact?.email || 'N/A' },
    { 
      key: 'status', 
      label: 'Status', 
      render: (r) => (
        <Badge className={
          r.status === 'ACTIVE' 
            ? "bg-emerald-50 text-emerald-600 border-emerald-200 px-2 py-0.5 rounded-full font-black text-[10px] border" 
            : "bg-red-50 text-red-600 border-red-200 px-2 py-0.5 rounded-full font-black text-[10px] border"
        }>
          {r.status}
        </Badge>
      )
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-2">
      <PageHeader
        title="Admin Control Center"
        description="Global overview of your multi-tenant POS system"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard title="Total Registrations" value={totalStores} icon={Store} trend="up" />
        <StatCard title="Active Operations" value={activeStores} icon={Activity} />
        <StatCard title="Blocked Accounts" value={blockedStores} icon={ShieldAlert} />
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-3">Recent Store Onboardings</h2>
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <DataTable columns={columns} data={stores.slice(0, 10)} isLoading={storesLoading} emptyMessage="No stores registered yet." />
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
