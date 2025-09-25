
import React, { useState, useEffect } from 'react';

const NotificationPermissionBanner: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [permission, setPermission] = useState<NotificationPermission>('default');

    useEffect(() => {
        if ('Notification' in window) {
            setPermission(Notification.permission);
            if (Notification.permission === 'default') {
                setIsVisible(true);
            }
        }
    }, []);

    const handleRequestPermission = () => {
        Notification.requestPermission().then(status => {
            setPermission(status);
            setIsVisible(false);
        });
    };

    const handleDismiss = () => {
        setIsVisible(false);
    };
    
    if (!isVisible || permission !== 'default') {
        return null;
    }

    return (
        <div className="bg-primary-light border-b-2 border-primary text-primary p-4 z-50 mb-6 rounded-lg">
            <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                    <p className="font-semibold text-sm">Yeni mesajlar ve önemli güncellemelerden anında haberdar olmak için bildirimlere izin verin.</p>
                </div>
                <div className="flex gap-4 flex-shrink-0">
                    <button onClick={handleRequestPermission} className="bg-primary text-white font-bold px-4 py-2 rounded-md hover:bg-blue-800 transition-colors text-sm">İzin Ver</button>
                    <button onClick={handleDismiss} className="font-semibold text-primary hover:underline text-sm">Daha Sonra</button>
                </div>
            </div>
        </div>
    );
};

export default NotificationPermissionBanner;
