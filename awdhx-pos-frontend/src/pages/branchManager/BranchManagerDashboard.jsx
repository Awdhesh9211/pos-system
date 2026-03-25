import { useAuth } from '@/hooks/useAuth';
import { useGetBranchEmployeesQuery } from '@/features/users/userApi';
import { useGetOrdersByBranchQuery } from '@/features/orders/orderApi';
import { useGetAllInventoryByBranchQuery } from '@/features/inventory/inventoryApi';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';
import { Users, ShoppingCart, Boxes, DollarSign } from 'lucide-react';

const BranchManagerDashboard = () => {
    const { user } = useAuth();
    const branchId = user?.branch?.id;

    const { data: employees = [] } = useGetBranchEmployeesQuery(branchId, { skip: !branchId });
    const { data: inventory = [] } = useGetAllInventoryByBranchQuery(branchId, { skip: !branchId });

    // We only want today's orders actually, but let's just get all for now to count lengths.
    const { data: orders = [] } = useGetOrdersByBranchQuery({ branchId, page: 0, size: 50 }, { skip: !branchId });

    const totalSales = orders.content ? orders.content.reduce((sum, o) => sum + (o.totalAmount || 0), 0) : 0;

    return (
        <div className="space-y-6 max-w-7xl mx-auto p-2">
            <PageHeader
                title={`Branch Dashboard`}
                description={`Welcome back to ${user?.branch?.name || 'your branch'}.`}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                <StatCard
                    title="Active Cashiers"
                    value={employees.filter(e => e.role === 'ROLE_BRANCH_CASHIER').length}
                    icon={Users}
                />
                <StatCard
                    title="Orders (Recent)"
                    value={orders.content?.length || 0}
                    icon={ShoppingCart}
                />
                <StatCard
                    title="Total Sales"
                    value={`$${totalSales.toFixed(2)}`}
                    icon={DollarSign}
                />
                <StatCard
                    title="Inventory Items"
                    value={inventory.length}
                    icon={Boxes}
                />
            </div>

            <div className="mt-8 bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900 rounded-xl p-6">
                <h3 className="text-blue-800 dark:text-blue-400 font-bold mb-2">Shift Notice</h3>
                <p className="text-sm text-blue-600 dark:text-blue-500">
                    Ensure cashiers open their shifts before processing orders. You can monitor daily shift reports from the Shift Reports tab.
                </p>
            </div>
        </div>
    );
};

export default BranchManagerDashboard;
