import { useAuth } from '@/hooks/useAuth';
import { Navigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { USER_ROLES } from '@/constants/roles';

// Redirect from '/' to the right dashboard based on role
const RoleRedirect = () => {
  const { role } = useAuth();

  const redirects = {
    [USER_ROLES.SUPER_ADMIN]: ROUTES.SUPER_ADMIN.ROOT,
    [USER_ROLES.BRANCH_MANAGER]: ROUTES.BRANCH.ROOT,
    [USER_ROLES.STORE_MANAGER]: ROUTES.STORE.ROOT,
    [USER_ROLES.CASHIER]: ROUTES.CASHIER.POS,
  };

  const targetPath = redirects[role] || ROUTES.LOGIN;
  return <Navigate to={targetPath} replace />;
};

export default RoleRedirect;
