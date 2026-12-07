import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import RouteLoader from './RouteLoader';

/**
 * Protects private routes; redirects unauthenticated visitors to /login.
 */
function ProtectedRoute({ children }) {
  const { isAuthenticated, isInitializing } = useAuth();
  const location = useLocation();

  if (isInitializing) {
    return <RouteLoader />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}

export default ProtectedRoute;
