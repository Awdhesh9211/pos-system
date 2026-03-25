import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/constants/routes';

const RoleRoute = ({ allowedRoles }) => {
  const { isAuthenticated, role } = useAuth();

  if (!isAuthenticated) return <Navigate to={ROUTES.LOGIN} replace />;
  if (!allowedRoles.includes(role)) return <Navigate to={ROUTES.LOGIN} replace />;

  return <Outlet />;
};

export default RoleRoute;
