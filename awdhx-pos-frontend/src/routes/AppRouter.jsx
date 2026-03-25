import { Routes, Route, Navigate } from 'react-router-dom';
import { USER_ROLES } from '@/constants/roles';
import { ROUTES } from '@/constants/routes';


// Guards
import ProtectedRoute from './ProtectedRoute';
import RoleRoute from './RoleRoute';
import RoleRedirect from './RoleRedirect';

// Auth
import LoginPage from '@/pages/auth/LoginPage';
import SignupPage from '@/pages/auth/SignupPage';

// Super Admin 
import SuperAdminDashboardLayout from '@/pages/superAdmin/layouts/SuperAdminDashboardLayout';
import AdminStoreManagement from '@/pages/superAdmin/AdminStoreManagement';
import AdminEmployeeManagement from '@/pages/superAdmin/AdminEmployeeManagement';

// Super Admin
// import SuperAdminDashboard from '@/pages/superAdmin/SuperAdminDashboard';
// import StoresPage from '@/pages/superAdmin/StoresPage';
// import EmployeesPage from '@/pages/superAdmin/EmployeesPage';

// Admin (Store Manager / Branch Manager)
import ProductsPage from '@/pages/storeAdmin/StoreProductsPage';
import InventoryPage from '@/pages/storeAdmin/StoreInventoryPage';
import OrdersPage from '@/pages/storeAdmin/StoreOrdersPage';
import RefundsPage from '@/pages/storeAdmin/StoreRefundsPage';
import ShiftReportsPage from '@/pages/storeAdmin/StoreShiftReportsPage';


// 404
import NotFoundPage from '@/pages/NotFoundPage';
import StoreAdminDashboardLayout from '@/pages/storeAdmin/layouts/StoreAdminDashboardLayout';
import StoreAdminDashboard from '@/pages/storeAdmin/StoreAdminDashboard';
import AdminDashboard from '@/pages/superAdmin/AdminDashboard';
import BranchManagement from '@/pages/storeAdmin/StoreBranchManagement';
import StoreEmployeeManagement from '@/pages/storeAdmin/StoreEmployeeManagement';

// Branch Manager
import BranchManagerDashboardLayout from '@/pages/branchManager/layouts/BranchManagerDashboardLayout';
import BranchManagerDashboard from '@/pages/branchManager/BranchManagerDashboard';
import BranchEmployeesPage from '@/pages/branchManager/BranchEmployeesPage';
import BranchInventoryPage from '@/pages/branchManager/BranchInventoryPage';
import BranchOrdersPage from '@/pages/branchManager/BranchOrdersPage';
import BranchRefundsPage from '@/pages/branchManager/BranchRefundsPage';
import BranchShiftReportsPage from '@/pages/branchManager/BranchShiftReportsPage';

// Cashier
import CashierDashboardLayout from '@/pages/cashier/layouts/CashierDashboardLayout';
import CashierPOSPage from '@/pages/cashier/CashierPOSPage';
import CashierOrdersPage from '@/pages/cashier/CashierOrdersPage';
import CashierRefundsPage from '@/pages/cashier/CashierRefundsPage';
import CashierShiftPage from '@/pages/cashier/CashierShiftPage';

// const ADMIN_ROLES = [USER_ROLES.STORE_MANAGER, USER_ROLES.BRANCH_MANAGER];

const AppRouter = () => {
  return (
    <Routes>
      {/* 1. Public Routes */}
      <Route path={ROUTES.LOGIN} element={<LoginPage />} />
      <Route path={ROUTES.SIGNUP} element={<SignupPage />} />

      {/* 2. Role Redirect (Home) */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<RoleRedirect />} />
      </Route>

      {/* 3. SUPER ADMIN DASHBOARD (Complete Control) */}
      <Route element={<RoleRoute allowedRoles={[USER_ROLES.SUPER_ADMIN]} />}>
        <Route element={<SuperAdminDashboardLayout role={USER_ROLES.SUPER_ADMIN} />}>
          <Route path={ROUTES.SUPER_ADMIN.ROOT} element={<AdminDashboard />} />
          <Route path={ROUTES.SUPER_ADMIN.STORES} element={<AdminStoreManagement />} />
          <Route path={ROUTES.SUPER_ADMIN.EMPLOYEES} element={<AdminEmployeeManagement />} />
        </Route>
      </Route>

      {/* 4. STORE MANAGER DASHBOARD (Single Store Management) */}
      <Route element={<RoleRoute allowedRoles={[USER_ROLES.STORE_MANAGER]} />}>
        <Route element={<StoreAdminDashboardLayout role={USER_ROLES.STORE_MANAGER} />}>
          <Route path={ROUTES.STORE.ROOT} element={<StoreAdminDashboard />} />
          <Route path="/store/branches" element={<BranchManagement />} />
          <Route path="/store/employees" element={<StoreEmployeeManagement />} />
          <Route path={ROUTES.STORE.PRODUCTS} element={<ProductsPage />} />
          <Route path={ROUTES.STORE.INVENTORY} element={<InventoryPage />} />
          <Route path={ROUTES.STORE.ORDERS} element={<OrdersPage />} />
          <Route path={ROUTES.STORE.REFUNDS} element={<RefundsPage />} />
          <Route path={ROUTES.STORE.SHIFTS} element={<ShiftReportsPage />} />
        </Route>
      </Route>

      {/* 5. BRANCH MANAGER DASHBOARD (Single Branch Management) */}
      <Route element={<RoleRoute allowedRoles={[USER_ROLES.BRANCH_MANAGER]} />}>
        <Route element={<BranchManagerDashboardLayout role={USER_ROLES.BRANCH_MANAGER} />}>
          <Route path={ROUTES.BRANCH.ROOT} element={<BranchManagerDashboard />} />
          <Route path={ROUTES.BRANCH.EMPLOYEES} element={<BranchEmployeesPage />} />
          <Route path={ROUTES.BRANCH.INVENTORY} element={<BranchInventoryPage />} />
          <Route path={ROUTES.BRANCH.ORDERS} element={<BranchOrdersPage />} />
          <Route path={ROUTES.BRANCH.REFUNDS} element={<BranchRefundsPage />} />
          <Route path={ROUTES.BRANCH.SHIFTS} element={<BranchShiftReportsPage />} />
        </Route>
      </Route>



      {/* 6. CASHIER DASHBOARD (POS focus) */}
      <Route element={<RoleRoute allowedRoles={[USER_ROLES.CASHIER]} />}>
        <Route element={<CashierDashboardLayout role={USER_ROLES.CASHIER} />}>
          <Route path={ROUTES.CASHIER.POS} element={<CashierPOSPage />} />
          <Route path={ROUTES.CASHIER.ORDERS} element={<CashierOrdersPage />} />
          <Route path={ROUTES.CASHIER.REFUNDS} element={<CashierRefundsPage />} />
          <Route path={ROUTES.CASHIER.SHIFT} element={<CashierShiftPage />} />
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRouter;

// const AppRouter = () => {
//   return (
//     <Routes>
//       {/* Public */}
//       <Route path={ROUTES.LOGIN} element={<LoginPage />} />
//       <Route path={ROUTES.SIGNUP} element={<SignupPage />} />

//       {/* Role redirect from root */}
//       <Route element={<ProtectedRoute />}>
//         <Route path="/" element={<RoleRedirect />} />
//       </Route>

//       {/* Super Admin */}
//       <Route element={<RoleRoute allowedRoles={[USER_ROLES.SUPER_ADMIN]} />}>
//         <Route element={<DashboardLayout />}>
//           <Route path={ROUTES.SUPER_ADMIN} element={<SuperAdminDashboard />} />
//           <Route path={ROUTES.SUPER_ADMIN_STORES} element={<StoresPage />} />
//           <Route path={ROUTES.SUPER_ADMIN_EMPLOYEES} element={<EmployeesPage />} />
//         </Route>
//       </Route>

//       {/* Admin */}
//       <Route element={<RoleRoute allowedRoles={ADMIN_ROLES} />}>
//         <Route element={<DashboardLayout />}>
//           <Route path={ROUTES.ADMIN} element={<AdminDashboard />} />
//           <Route path={ROUTES.ADMIN_BRANCHES} element={<BranchesPage />} />
//           <Route path={ROUTES.ADMIN_PRODUCTS} element={<ProductsPage />} />
//           <Route path={ROUTES.ADMIN_INVENTORY} element={<InventoryPage />} />
//           <Route path={ROUTES.ADMIN_ORDERS} element={<OrdersPage />} />
//           <Route path={ROUTES.ADMIN_REFUNDS} element={<RefundsPage />} />
//           <Route path={ROUTES.ADMIN_SHIFTS} element={<ShiftReportsPage />} />
//         </Route>
//       </Route>

//       {/* Cashier */}
//       <Route element={<RoleRoute allowedRoles={[USER_ROLES.CASHIER]} />}>
//         <Route element={<DashboardLayout />}>
//           <Route path={ROUTES.CASHIER_POS} element={<POSPage />} />
//           <Route path={ROUTES.CASHIER_ORDERS} element={<OrderHistoryPage />} />
//           <Route path={ROUTES.CASHIER_REFUNDS} element={<CashierRefundsPage />} />
//           <Route path={ROUTES.CASHIER_SHIFT} element={<ShiftPage />} />
//         </Route>
//       </Route>

//       {/* 404 */}
//       <Route path="*" element={<NotFoundPage />} />
//     </Routes>
//   );
// };

// export default AppRouter;
