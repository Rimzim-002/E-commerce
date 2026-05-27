import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useStore } from '../store/useStore';

export default function AdminRoute() {
  const authUser = useStore((state) => state.authUser);
  const location = useLocation();
  if (!authUser) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  return authUser.role === 'admin' ? <Outlet /> : <Navigate to="/dashboard" replace />;
}
