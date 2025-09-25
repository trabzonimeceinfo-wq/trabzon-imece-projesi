import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext';

const PublicOnlyRoute: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
        <div className="flex justify-center items-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
        </div>
    );
  }

  if (user) {
    // Logged-in user should not see login/register pages, redirect to their main panel
    return <Navigate to="/panel" replace />;
  }

  return <Outlet />;
};

export default PublicOnlyRoute;
