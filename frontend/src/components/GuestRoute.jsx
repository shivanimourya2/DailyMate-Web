import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import RouteLoader from './RouteLoader';

/**
 * Prevents authenticated users from accessing guest-only pages (/login, /register).
 */
function GuestRoute({ children }) {
  const { isAuthenticated, isInitializing } = useAuth();

  if (isInitializing) {
    return <RouteLoader />;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default GuestRoute;
