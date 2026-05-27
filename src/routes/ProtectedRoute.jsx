import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useStore } from '../store/useStore';

export default function ProtectedRoute({ allowedRoles }) {
  const authUser = useStore((state) => state.authUser);
  const location = useLocation();

  if (!authUser) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (allowedRoles?.length && !allowedRoles.includes(authUser.role)) {
    return <Navigate to={authUser.role === 'admin' ? '/admin' : '/dashboard'} replace />;
  }

  return <Outlet />;
}
