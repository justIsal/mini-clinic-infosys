import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import { ROLES } from '../utils/constants';

const PublicRoute = () => {
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isAuthenticated) {
    switch (user.role) {
      case ROLES.ADMINISTRATOR:
        return <Navigate to="/admin/dashboard" replace />;

      case ROLES.PETUGAS:
        return <Navigate to="/petugas/dashboard" replace />;

      case ROLES.DOKTER:
        return <Navigate to="/dokter/dashboard" replace />;

      default:
        return <Navigate to="/login" replace />;
    }
  }

  return <Outlet />;
};

export default PublicRoute;
