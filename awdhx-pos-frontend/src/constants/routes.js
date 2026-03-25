// export const ROUTES = {
//   LOGIN: '/login',
//   SIGNUP: '/signup',

//   // Super Admin
//   SUPER_ADMIN: '/super-admin',
//   SUPER_ADMIN_STORES: '/super-admin/stores',
//   SUPER_ADMIN_EMPLOYEES: '/super-admin/employees',

//   // Admin / Store Manager
//   ADMIN: '/admin',
//   ADMIN_BRANCHES: '/admin/branches',
//   ADMIN_PRODUCTS: '/admin/products',
//   ADMIN_INVENTORY: '/admin/inventory',
//   ADMIN_ORDERS: '/admin/orders',
//   ADMIN_REFUNDS: '/admin/refunds',
//   ADMIN_SHIFTS: '/admin/shifts',

//   // Cashier
//   CASHIER: '/cashier',
//   CASHIER_POS: '/cashier/pos',
//   CASHIER_ORDERS: '/cashier/orders',
//   CASHIER_REFUNDS: '/cashier/refunds',
//   CASHIER_SHIFT: '/cashier/shift',
// };

export const ROUTES = {
  // Public
  LOGIN: '/login',
  SIGNUP: '/signup',
  UNAUTHORIZED: '/unauthorized',

  // 1. SUPER ADMIN (Full Control)
  SUPER_ADMIN: {
    ROOT: '/super-admin',
    DASHBOARD: '/super-admin/dashboard',
    STORES: '/super-admin/stores',
    EMPLOYEES: '/super-admin/employees',
    REPORTS: '/super-admin/reports',
  },

  // 2. BRANCH MANAGER (Manages single branch)
  BRANCH: {
    ROOT: '/branch',
    DASHBOARD: '/branch/dashboard',
    INVENTORY: '/branch/inventory',
    ORDERS: '/branch/orders',
    REFUNDS: '/branch/refunds',
    SHIFTS: '/branch/shifts',
    EMPLOYEES: '/branch/employees',
  },

  // 3. STORE MANAGER (Manages a single specific store)
  STORE: {
    ROOT: '/store',
    DASHBOARD: '/store/dashboard',
    CATEGORIES: '/store/categories',
    PRODUCTS: '/store/products',
    INVENTORY: '/store/inventory',
    ORDERS: '/store/orders',
    REFUNDS: '/store/refunds',
    SHIFTS: '/store/shifts',
    BRANCHES: '/store/branches',
    EMPLOYEES: '/store/employees',
  },

  // 4. CASHIER (Point of Sale focus)
  CASHIER: {
    ROOT: '/cashier',
    POS: '/cashier/pos',
    ORDERS: '/cashier/orders',
    REFUNDS: '/cashier/refunds',
    SHIFT: '/cashier/shift',
  },
};
