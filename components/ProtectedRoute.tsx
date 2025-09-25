import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { UserRole } from '../types';

interface ProtectedRouteProps {
  roles: UserRole[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ roles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
        <div className="flex justify-center items-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
        </div>
    );
  }

  if (!user) {
    // Not logged in, redirect to login page with state to return after login
    return <Navigate to="/giris" replace />;
  }

  if (!roles.includes(user.rol)) {
    // Logged in but doesn't have the required role, redirect to their default panel
    return <Navigate to="/panel" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
