
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import { UserRole } from '../types';

const DashboardRedirect: React.FC = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/giris" replace />;
    }

    switch (user.rol) {
        case UserRole.Admin:
            return <Navigate to="/admin" replace />;
        case UserRole.Artisan:
            return <Navigate to="/usta-panel" replace />;
        case UserRole.Customer:
            return <Navigate to="/musteri-panel" replace />;
        default:
            // Fallback for any other case or visitors
            return <Navigate to="/" replace />;
    }
};

export default DashboardRedirect;