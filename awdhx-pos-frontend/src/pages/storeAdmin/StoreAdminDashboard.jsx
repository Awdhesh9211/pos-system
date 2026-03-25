import { useAuth } from '@/hooks/useAuth';
import { useGetBranchesByStoreQuery } from '@/features/branches/branchApi';
import { useGetStoreEmployeesQuery } from '@/features/users/userApi';
import { useGetProductsByStoreQuery } from '@/features/products/productApi';
import { Store, GitBranch, Users, TrendingUp, ShoppingCart, DollarSign } from 'lucide-react';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const StoreAdminDashboard = () => {
  const { user } = useAuth();
  
  // The logged in Store Admin only sees data for THEIR store
  const storeId = user?.store?.id; 

  const { data: branches =[] } = useGetBranchesByStoreQuery(storeId, { skip: !storeId });
  const { data: employees =[] } = useGetStoreEmployeesQuery(storeId, { skip: !storeId });
  const { data: products =[] } = useGetProductsByStoreQuery(storeId, { skip: !storeId });

  // Separate employees by role
  const branchManagers = employees.filter(e => e.role === 'ROLE_BRANCH_MANAGER').length;
  const cashiers = employees.filter(e => e.role === 'ROLE_BRANCH_CASHIER').length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-2">
      <PageHeader 
        title={`Welcome back, ${user?.fullName}!`} 
        description={`Here is what's happening at ${user?.store?.brand || 'your store'} today.`} 
      />

      {/* KPI Stats Row 1: Operations */}
      <h2 className="text-lg font-bold text-slate-800 dark:text-white mt-6 mb-2">Operations Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Total Branches" 
          value={branches.length} 
          icon={GitBranch} 
          description="Active branches" 
        />
        <StatCard 
          title="Total Employees" 
          value={employees.length} 
          icon={Users} 
          description={`${branchManagers} Managers, ${cashiers} Cashiers`} 
        />
        <StatCard 
          title="Products in Catalog" 
          value={products.length} 
          icon={Store} 
          description="Total active SKUs" 
        />
      </div>

      {/* KPI Stats Row 2: Financials (Placeholder for Order API) */}
      <h2 className="text-lg font-bold text-slate-800 dark:text-white mt-8 mb-2">Financial Overview (Today)</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard 
          title="Today's Sales" 
          value="$---" 
          icon={DollarSign} 
          trend="up"
          trendValue="+12% vs yesterday"
        />
        <StatCard 
          title="Total Orders" 
          value="---" 
          icon={ShoppingCart} 
        />
        <StatCard 
          title="Net Profit" 
          value="$---" 
          icon={TrendingUp} 
          trend="up"
          trendValue="Healthy Margin"
        />
      </div>
      
      {/* Quick Access Area */}
      <div className="mt-8 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900 rounded-xl p-6">
         <h3 className="text-emerald-800 dark:text-emerald-400 font-bold mb-2">Corporate Notice</h3>
         <p className="text-sm text-emerald-600 dark:text-emerald-500">
           Remember to assign Branch Managers to any newly created branches. Sales data is aggregated across all your active branches in real-time.
         </p>
      </div>

    </div>
  );
};

export default StoreAdminDashboard;